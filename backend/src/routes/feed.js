const express = require('express');
const router = express.Router();
const axios = require('axios');
const mongoose = require('mongoose');

// Helper to fetch user data for personalized proxy
const UserModel = mongoose.model('User');
const StudentModel = mongoose.model('StudentModel');

// GET /api/feed
router.get('/', async (req, res) => {
    try {
        // Determine student ID if passed
        const studentId = req.query.studentId;
        let department = 'CSE';
        let interests = 'Web,AI'; // defaults

        if (studentId) {
            // Logic expects either a standard Object ID or string depending on StudentModel vs UserModel usage
            // We will try fetching from StudentModel (which uses specification/degree as dept)
            const studentInfo = await StudentModel.findOne({ _id: studentId }).catch(() => null) || await StudentModel.findOne({ mobileNumber: studentId }).catch(() => null);
            if (studentInfo) {
                department = studentInfo.degree || 'CSE';
                interests = studentInfo.specification || 'General tech';
            }
        }

        // Call Python feed service
        const pythonUrl = `http://127.0.0.1:5001/api/feed?department=${encodeURIComponent(department)}&interests=${encodeURIComponent(interests)}`;

        const feedResponse = await axios.get(pythonUrl);

        if (feedResponse.data && feedResponse.data.success) {
            res.status(200).json(feedResponse.data);
        } else {
            res.status(500).json({ success: false, message: 'Invalid response from AI service' });
        }
    } catch (error) {
        console.error('Feed proxy error:', error.message);
        res.status(503).json({ success: false, message: 'AI Feed Service unavailable at this time.' });
    }
});

module.exports = router;
