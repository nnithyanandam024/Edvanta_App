const express = require('express');
const router = express.Router();
const Gamification = require('../models/Gamification');

// Helper to handle streak logic daily (could be called via socket hook or explicit app refresh)
// Simplified logic: called when the student views their profile to ensure sync
const checkAndSyncStreak = (record, todayStr) => {
    if (!record.lastAttendanceDate) return record;

    const lastDate = new Date(record.lastAttendanceDate);
    const todayDate = new Date(todayStr);

    // Calculate difference in days
    const diffTime = Math.abs(todayDate - lastDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays > 1) {
        record.currentStreak = 0; // Streak broken
    }

    return record;
};

// GET /api/gamification/:studentId
router.get('/:studentId', async (req, res) => {
    try {
        const { studentId } = req.params;
        let record = await Gamification.findOne({ studentId });

        if (!record) {
            record = new Gamification({ studentId });
            await record.save();
        } else {
            const today = new Date().toISOString().split('T')[0];
            const updatedRecord = checkAndSyncStreak(record, today);
            if (updatedRecord.currentStreak !== record.currentStreak) {
                await updatedRecord.save();
            }
        }

        res.status(200).json({ success: true, data: record });
    } catch (error) {
        console.error('Gamification fetch error:', error);
        res.status(500).json({ success: false, message: 'Server error fetching gamification data' });
    }
});

// POST /api/gamification/attendance-hook (Simulating a webhook triggered when attendance is marked)
router.post('/attendance-hook', async (req, res) => {
    try {
        const { studentId } = req.body;
        const today = new Date().toISOString().split('T')[0];

        let record = await Gamification.findOne({ studentId });
        if (!record) {
            record = new Gamification({ studentId, currentStreak: 1, longestStreak: 1, lastAttendanceDate: today, coins: 5 });
        } else {
            if (record.lastAttendanceDate !== today) {
                // Check if yesterday
                const lastDate = new Date(record.lastAttendanceDate);
                const todayDate = new Date(today);
                const diffDays = Math.ceil(Math.abs(todayDate - lastDate) / (1000 * 60 * 60 * 24));

                if (diffDays === 1) {
                    record.currentStreak += 1;
                } else {
                    record.currentStreak = 1;
                }

                record.lastAttendanceDate = today;
                record.coins += 5; // Reward 5 coins for showing up

                if (record.currentStreak > record.longestStreak) {
                    record.longestStreak = record.currentStreak;
                }

                // Badge logic
                if (record.currentStreak === 7 && !record.badges.find(b => b.id === 'week_warrior')) {
                    record.badges.push({ id: 'week_warrior', name: '7-Day Warrior', icon: '🔥', description: 'Attended 7 days straight!' });
                    record.coins += 20; // Bonus
                }
            }
        }

        await record.save();
        res.status(200).json({ success: true, data: record });

    } catch (error) {
        console.error('Attendance gamification hook error', error);
        res.status(500).json({ success: false, message: 'Server error updating gamification data' });
    }
});

module.exports = router;
