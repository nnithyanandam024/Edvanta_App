const express = require('express');
const router = express.Router();
const Routine = require('../models/Routine');

// Basic Heuristic Generator
const generateSchedule = (goal) => {
    const g = goal.toLowerCase();
    const schedule = [];
    let idCounter = 1;

    const pushTask = (time, title, type) => {
        schedule.push({ id: `T${idCounter++}-${Date.now()}`, timeBlock: time, title, type, completed: false });
    };

    pushTask("06:00 AM - 07:00 AM", "Morning Workout / Walk", "exercise");
    pushTask("07:00 AM - 08:30 AM", "Breakfast & Commute", "other");

    if (g.includes("exam") || g.includes("study")) {
        pushTask("08:30 AM - 01:00 PM", "Core Classes & Focused Lab Work", "class");
        pushTask("01:00 PM - 02:00 PM", "Lunch & Brain Break", "rest");
        pushTask("02:00 PM - 05:00 PM", "Afternoon Classes", "class");
        pushTask("06:00 PM - 08:00 PM", "Deep Study Session (Pomodoro)", "study");
        pushTask("08:00 PM - 09:00 PM", "Dinner & Relax", "rest");
        pushTask("09:00 PM - 10:30 PM", "Review Notes / Flashcards", "study");
    } else if (g.includes("hackathon") || g.includes("code") || g.includes("project")) {
        pushTask("08:30 AM - 01:00 PM", "Classes & Project Ideation", "class");
        pushTask("01:00 PM - 02:00 PM", "Lunch & Team Sync", "rest");
        pushTask("02:00 PM - 05:00 PM", "Afternoon Labs (Build time)", "class");
        pushTask("06:00 PM - 09:00 PM", "Sprint Coding Session", "code");
        pushTask("09:00 PM - 10:00 PM", "Dinner & Debug", "rest");
        pushTask("10:00 PM - 11:30 PM", "Documentation / Soft Prep", "study");
    } else {
        // Default Balanced
        pushTask("08:30 AM - 01:00 PM", "Morning Classes", "class");
        pushTask("01:00 PM - 02:00 PM", "Lunch & Recharge", "rest");
        pushTask("02:00 PM - 05:00 PM", "Afternoon Classes", "class");
        pushTask("06:00 PM - 07:30 PM", "Homework / Assignments", "study");
        pushTask("07:30 PM - 09:00 PM", "Dinner & Personal Time", "rest");
        pushTask("09:00 PM - 10:30 PM", "Light Review / Reading", "study");
    }

    return schedule;
};

// GET /api/routine/:studentId?date=YYYY-MM-DD
router.get('/:studentId', async (req, res) => {
    try {
        const { studentId } = req.params;
        const date = req.query.date || new Date().toISOString().split('T')[0];

        let routine = await Routine.findOne({ studentId, date });

        if (!routine) {
            // Return a 404 explicitly to tell frontend to prompt for goal setup
            return res.status(404).json({ success: false, message: 'No routine established for today.' });
        }

        res.status(200).json({ success: true, data: routine });
    } catch (error) {
        console.error('Fetch routine error:', error);
        res.status(500).json({ success: false, message: 'Server error fetching routine' });
    }
});

// POST /api/routine/generate
router.post('/generate', async (req, res) => {
    try {
        const { studentId, date, goal } = req.body;

        if (!studentId || !date || !goal) {
            return res.status(400).json({ success: false, message: 'Missing parameters' });
        }

        // Check if exists, overwrite if explicitly requesting new generation
        await Routine.deleteOne({ studentId, date });

        const generatedTasks = generateSchedule(goal);

        const newRoutine = new Routine({
            studentId,
            date,
            goal,
            tasks: generatedTasks
        });

        await newRoutine.save();

        res.status(201).json({ success: true, data: newRoutine });
    } catch (error) {
        console.error('Generate routine error:', error);
        res.status(500).json({ success: false, message: 'Server error generating routine' });
    }
});

// PATCH /api/routine/:routineId/task/:taskId
router.patch('/:routineId/task/:taskId', async (req, res) => {
    try {
        const { routineId, taskId } = req.params;
        const { completed } = req.body;

        const routine = await Routine.findOneAndUpdate(
            { _id: routineId, "tasks.id": taskId },
            { $set: { "tasks.$.completed": completed } },
            { new: true }
        );

        if (!routine) return res.status(404).json({ success: false, message: 'Routine or task not found' });

        res.status(200).json({ success: true, data: routine });
    } catch (error) {
        console.error('Update task error:', error);
        res.status(500).json({ success: false, message: 'Server error updating task' });
    }
});

module.exports = router;
