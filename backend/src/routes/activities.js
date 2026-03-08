const express = require('express');
const router = express.Router();
const axios = require('axios');
const mongoose = require('mongoose');
const ActivityLog = require('../models/ActivityLog');
const StudentModel = mongoose.model('StudentModel');

// GET request mapped to Python POST req for suggestions
router.get('/suggest/:studentId', async (req, res) => {
    try {
        const { studentId } = req.params;
        let department = 'CSE';
        let interests = 'Web,AI';

        // Attempt lookup (assuming ObjectId or string match)
        const studentInfo = await StudentModel.findOne({ _id: studentId }).catch(() => null) || await StudentModel.findOne({ mobileNumber: studentId }).catch(() => null);
        if (studentInfo) {
            department = studentInfo.degree || 'CSE';
            interests = studentInfo.specification || 'General tech';
        }

        const payload = {
            studentId,
            department,
            interests,
            performanceScore: 80, // placeholder
            availableMinutes: req.query.duration || 45
        };

        const pythonUrl = 'http://127.0.0.1:5002/api/activities/suggest';
        const pyRes = await axios.post(pythonUrl, payload);

        if (pyRes.data && pyRes.data.success) {
            res.status(200).json(pyRes.data);
        } else {
            res.status(500).json({ success: false, message: 'Invalid response from AI engine' });
        }
    } catch (error) {
        console.error('Activity proxy error:', error.message);
        res.status(503).json({ success: false, message: 'AI Engine unavailable at this time.' });
    }
});

// POST mark log
router.post('/log', async (req, res) => {
    try {
        const { studentId, activityId, durationMinutes, title } = req.body;

        const log = new ActivityLog({ studentId, activityId, durationMinutes, title });
        await log.save();

        res.status(201).json({ success: true, data: log });
    } catch (error) {
        console.error('Activity log error:', error.message);
        res.status(500).json({ success: false, message: 'Failed to save log.' });
    }
});

module.exports = router;
