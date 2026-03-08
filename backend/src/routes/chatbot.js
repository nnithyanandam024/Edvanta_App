const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');

// Helper to look up attendance if requested
const AttendanceModel = mongoose.model('AttendanceModel');

const processMessage = async (text, studentId) => {
    const query = text.toLowerCase();

    // Rule 1: Navigation intents
    if (query.match(/go to|open|show|navigate/i)) {
        if (query.includes('timetable') || query.includes('schedule')) {
            return { text: "Sure, let's look at your Timetable.", action: { type: 'NAVIGATE', payload: 'StudentTimetable' } };
        }
        if (query.includes('feed') || query.includes('articles')) {
            return { text: "Opening your Knowledge Feed...", action: { type: 'NAVIGATE', payload: 'KnowledgeFeed' } };
        }
        if (query.includes('routine') || query.includes('planner')) {
            return { text: "Taking you to your Daily Planner.", action: { type: 'NAVIGATE', payload: 'DailyPlanner' } };
        }
    }

    // Rule 2: Attendance Query
    if (query.match(/attendance|absent|present/i)) {
        try {
            if (!studentId) return { text: "I couldn't identify your student ID to fetch attendance." };
            const records = await AttendanceModel.find({ studentId });
            const present = records.filter(r => r.status === 'Present').length;
            const total = records.length;
            const pct = total === 0 ? 0 : Math.round((present / total) * 100);

            let msg = `Your current attendance is ${pct}%. `;
            if (pct < 75) msg += `You are below the 75% threshold. Please prioritize attending your next classes!`;
            else msg += "Great job keeping up!";

            return { text: msg };
        } catch (err) {
            console.error(err);
            return { text: "I'm having trouble fetching your attendance records right now." };
        }
    }

    // Rule 3: Small talk / Fallback
    const greetings = ['hello', 'hi', 'hey', 'greetings'];
    if (greetings.some(g => query.includes(g))) {
        return { text: "Hello! I'm your AI Academic Assistant. I can check your attendance, or navigate to your timetable, planner, or knowledge feed. What can I help you with?" };
    }

    return { text: "I'm a fairly simple assistant right now. You can ask me about your attendance, or tell me to go to your timetable or planner!" };
};

// POST /api/chatbot/message
router.post('/message', async (req, res) => {
    try {
        const { text, studentId } = req.body;

        if (!text) {
            return res.status(400).json({ success: false, message: 'Message text is required' });
        }

        const response = await processMessage(text, studentId);

        // Minor delay to simulate thinking
        setTimeout(() => {
            res.status(200).json({ success: true, response });
        }, 800);

    } catch (error) {
        console.error('Chatbot error:', error);
        res.status(500).json({ success: false, message: 'Server error processing message' });
    }
});

module.exports = router;
