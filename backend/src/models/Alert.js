const mongoose = require('mongoose');

const AlertSchema = new mongoose.Schema({
    parentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'StudentModel', required: true },
    type: { type: String, enum: ['absent', 'late', 'risk'], required: true },
    message: { type: String, required: true },
    periodName: { type: String },
    timestamp: { type: Date, default: Date.now },
    read: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Alert', AlertSchema);
