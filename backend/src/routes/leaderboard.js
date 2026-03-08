const express = require('express');
const router = express.Router();
const Gamification = require('../models/Gamification');
const mongoose = require('mongoose');
const StudentModel = mongoose.model('StudentModel');

// GET /api/leaderboard?limit=10
router.get('/', async (req, res) => {
    try {
        const limit = parseInt(req.query.limit) || 20;

        // Fetch top gamification records sorted by coins descending
        const topRecords = await Gamification.find({})
            .sort({ coins: -1 })
            .limit(limit)
            .lean();

        // The current mock db uses strings for student ID or _id string format. 
        // Mongoose ObjectId mapping might be loose in this template. 
        // We will attempt to fetch student names to merge into the response.
        const studentIds = topRecords.map(r => r.studentId);

        // Fetch students
        const students = await StudentModel.find({ _id: { $in: studentIds } }).lean();

        // Create a map for quick lookup
        const studentMap = {};
        students.forEach(s => {
            studentMap[s._id.toString()] = { name: s.name, avatar: s.avatarUri, degree: s.degree };
        });

        // Merge data
        const leaderboard = topRecords.map((record, index) => {
            const sId = record.studentId.toString();
            const sData = studentMap[sId] || { name: 'Unknown Student', avatar: null, degree: 'N/A' };

            return {
                rank: index + 1,
                studentId: sId,
                name: sData.name,
                avatar: sData.avatar,
                context: sData.degree,
                coins: record.coins,
                streak: record.currentStreak
            };
        });

        res.status(200).json({ success: true, data: leaderboard });
    } catch (error) {
        console.error('Leaderboard fetch error:', error);
        res.status(500).json({ success: false, message: 'Server error fetching leaderboard' });
    }
});

module.exports = router;
