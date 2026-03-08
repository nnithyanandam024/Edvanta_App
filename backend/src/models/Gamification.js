const mongoose = require('mongoose');

const BadgeSchema = new mongoose.Schema({
    id: { type: String, required: true },
    name: { type: String, required: true },
    icon: { type: String, required: true },
    description: { type: String },
    earnedAt: { type: Date, default: Date.now }
});

const GamificationSchema = new mongoose.Schema({
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'StudentModel', required: true, unique: true },
    coins: { type: Number, default: 0 },
    currentStreak: { type: Number, default: 0 },
    longestStreak: { type: Number, default: 0 },
    lastAttendanceDate: { type: String }, // YYYY-MM-DD
    badges: [BadgeSchema]
}, { timestamps: true });

module.exports = mongoose.model('Gamification', GamificationSchema);
