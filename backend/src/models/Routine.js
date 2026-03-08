const mongoose = require('mongoose');

const TaskSchema = new mongoose.Schema({
    id: { type: String, required: true },
    title: { type: String, required: true },
    timeBlock: { type: String, required: true }, // e.g. "06:00 AM - 07:00 AM"
    type: { type: String, enum: ['study', 'rest', 'class', 'exercise', 'other'], default: 'other' },
    completed: { type: Boolean, default: false }
});

const RoutineSchema = new mongoose.Schema({
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'StudentModel', required: true },
    date: { type: String, required: true }, // "YYYY-MM-DD"
    goal: { type: String, required: true },
    tasks: [TaskSchema]
}, { timestamps: true });

// Ensure one routine per day per student
RoutineSchema.index({ studentId: 1, date: 1 }, { unique: true });

module.exports = mongoose.model('Routine', RoutineSchema);
