const mongoose = require('mongoose');

const ActivityLogSchema = new mongoose.Schema({
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'StudentModel', required: true },
    activityId: { type: String, required: true },
    title: { type: String }, // optional denorm
    durationMinutes: { type: Number, required: true },
    completedAt: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('ActivityLog', ActivityLogSchema);
