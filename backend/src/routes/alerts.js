const express = require('express');
const router = express.Router();
const Alert = require('../models/Alert');
const { sendPushNotification } = require('../services/notifications');
const User = require('../../server'); // assuming existing User model can be fetched or we just recreate the reference

// Helper reference if server.js export is tricky
const mongoose = require('mongoose');
const UserModel = mongoose.model('User');

// GET /api/alerts/:parentId
router.get('/:parentId', async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = 20;
        const { parentId } = req.params;

        const alerts = await Alert.find({ parentId })
            .sort({ timestamp: -1 })
            .skip((page - 1) * limit)
            .limit(limit);

        res.status(200).json({ success: true, data: alerts });
    } catch (error) {
        console.error('Fetch alerts error:', error);
        res.status(500).json({ success: false, message: 'Server error parsing alerts' });
    }
});

// PATCH /api/alerts/:id/read
router.patch('/:id/read', async (req, res) => {
    try {
        const { id } = req.params;
        const alert = await Alert.findByIdAndUpdate(id, { read: true }, { new: true });

        if (!alert) {
            return res.status(404).json({ success: false, message: 'Alert not found' });
        }

        res.status(200).json({ success: true, data: alert });
    } catch (error) {
        console.error('Update alert error:', error);
        res.status(500).json({ success: false, message: 'Server error updating alert' });
    }
});

// Function to emit new push notification
router.post('/notify', async (req, res) => {
    try {
        const { parentId, studentId, type, message, periodName } = req.body;

        const alert = new Alert({ parentId, studentId, type, message, periodName });
        await alert.save();

        // Fetch parent fcmToken
        const parent = await UserModel.findById(parentId);
        if (parent && parent.fcmToken) {
            await sendPushNotification(parent.fcmToken, `New Alert: ${type}`, message, { alertId: alert._id.toString() });
        }

        res.status(201).json({ success: true, data: alert });
    } catch (error) {
        console.error('Trigger alert error:', error);
        res.status(500).json({ success: false, message: 'Server error triggering alert' });
    }
});

module.exports = router;
