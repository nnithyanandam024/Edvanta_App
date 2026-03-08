const express = require('express');
const router = express.Router();
const { Thread } = require('../models/Forum');
const mongoose = require('mongoose');
const Gamification = require('../models/Gamification'); // Reward coins for helpful forum behavior!

// GET /api/forum/threads
router.get('/threads', async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = 20;

        const threads = await Thread.find({})
            .select('-replies') // don't fetch heavy replies array for list view
            .sort({ createdAt: -1 })
            .skip((page - 1) * limit)
            .limit(limit);

        res.status(200).json({ success: true, data: threads });
    } catch (error) {
        console.error('Forum fetch error:', error);
        res.status(500).json({ success: false, message: 'Server error fetching threads' });
    }
});

// POST /api/forum/threads
router.post('/threads', async (req, res) => {
    try {
        const { title, content, authorId, authorName, tags } = req.body;

        if (!title || !content || !authorId) {
            return res.status(400).json({ success: false, message: 'Missing required fields' });
        }

        const thread = new Thread({ title, content, authorId, authorName, tags: tags || [] });
        await thread.save();

        // Reward for posting
        await Gamification.updateOne({ studentId: authorId }, { $inc: { coins: 2 } }, { upsert: true });

        res.status(201).json({ success: true, data: thread });
    } catch (error) {
        console.error('Thread create error:', error);
        res.status(500).json({ success: false, message: 'Server error creating thread' });
    }
});

// GET /api/forum/threads/:id
router.get('/threads/:id', async (req, res) => {
    try {
        const thread = await Thread.findByIdAndUpdate(
            req.params.id,
            { $inc: { views: 1 } },
            { new: true }
        );
        if (!thread) return res.status(404).json({ success: false, message: 'Thread not found' });

        res.status(200).json({ success: true, data: thread });
    } catch (error) {
        console.error('Thread detail logic error:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// POST /api/forum/threads/:id/reply
router.post('/threads/:id/reply', async (req, res) => {
    try {
        const { authorId, authorName, content } = req.body;

        const thread = await Thread.findById(req.params.id);
        if (!thread) return res.status(404).json({ success: false, message: 'Thread not found' });

        thread.replies.push({ authorId, authorName, content, upvotes: 0 });
        await thread.save();

        // Reward for replying
        await Gamification.updateOne({ studentId: authorId }, { $inc: { coins: 1 } }, { upsert: true });

        res.status(201).json({ success: true, data: thread });
    } catch (error) {
        console.error('Thread reply error:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

module.exports = router;
