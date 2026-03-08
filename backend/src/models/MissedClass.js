const mongoose = require('mongoose');

const MissedClassSchema = new mongoose.Schema({
    timetableId: { type: mongoose.Schema.Types.ObjectId, ref: 'Timetable', required: true },
    classId: { type: mongoose.Schema.Types.ObjectId, ref: 'Class', required: true },
    section: { type: String, required: true },
    date: { type: Date, required: true }, // The specific date this class was missed
    slotIndex: { type: Number, required: true },
    staffId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    subjectName: { type: String, required: true },
    roomNumber: { type: String, required: true },
}, { timestamps: true });

module.exports = mongoose.model('MissedClass', MissedClassSchema);
