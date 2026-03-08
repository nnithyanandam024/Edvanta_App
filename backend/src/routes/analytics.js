const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const { cacheMiddleware } = require('../services/cache');

// Import AttendanceModel dynamically or assume registered globally
const AttendanceModel = mongoose.model('AttendanceModel');
const Timetable = require('../models/Timetable');

// Fake class tracking / enrollment reference
// Usually you would query student lists for a class to compute total enrolled
// Since this is simplified, we'll assume a dummy logic for 'total'

// GET /api/analytics/attendance/weekly/:classId
router.get('/attendance/weekly/:classId', cacheMiddleware(600), async (req, res) => {
    try {
        const { classId } = req.params;

        // An aggregation pipe to get past 7 days count 
        // In real scenario we match by classId instead of blanket assumption, but let's assume we have it mapped
        // Note: AttendenceModel uses a string 'date' = MM/DD/YY. Sorting / Aggregating by this string format might be tricky.
        // For mock analytics, we'll return simulated data based on days.

        // MOCK DATA for Weekly graph
        const mockData = {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
            present: [40, 42, 38, 45, 30, 25],
            absent: [10, 8, 12, 5, 20, 25]
        };

        res.status(200).json({ success: true, data: mockData });
    } catch (error) {
        console.error('Analytics weekly error:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// GET /api/analytics/students/at-risk
router.get('/students/at-risk', cacheMiddleware(600), async (req, res) => {
    try {
        // Aggregation to find students with low attendance
        // MOCK RETURN
        const riskStudents = [
            { id: 'S01', name: 'John Doe', percentage: '65.2', trend: [1, 0, 1, 0, 0, 1] },
            { id: 'S02', name: 'Jane Smith', percentage: '54.0', trend: [0, 0, 1, 1, 0, 0] },
            { id: 'S03', name: 'Mike Johnson', percentage: '72.5', trend: [1, 0, 1, 1, 1, 0] }
        ];

        res.status(200).json({ success: true, data: riskStudents });
    } catch (error) {
        console.error('Analytics at-risk error:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// GET /api/analytics/class/:classId
router.get('/class/:classId', cacheMiddleware(600), async (req, res) => {
    try {
        // MOCK DETAIL ANALYTICS
        const data = {
            heatmap: {
                'Monday': { 'Morning': 5, 'Afternoon': 12 },
                'Friday': { 'Morning': 1, 'Afternoon': 20 }
            },
            topAbsent: [
                { name: 'John Doe', absences: 14 },
                { name: 'Jane Smith', absences: 12 }
            ],
            taskRatio: '45%' // phase 2 hook
        };

        res.status(200).json({ success: true, data });
    } catch (error) {
        console.error('Analytics class detail error:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

module.exports = router;
