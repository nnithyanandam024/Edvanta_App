const mongoose = require('mongoose');

const TimetableSchema = new mongoose.Schema({
  classId: { type: mongoose.Schema.Types.ObjectId, ref: 'Class', required: true },
  section: { type: String, required: true },
  dayOfWeek: { type: Number, required: true, min: 0, max: 5 }, // 0 = Mon, 5 = Sat
  slotIndex: { type: Number, required: true, min: 0, max: 11 }, // 7 AM to 6 PM 1-hour blocks
  subjectName: { type: String, required: true },
  staffId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  roomNumber: { type: String, required: true }
}, { timestamps: true });

// Avoid duplicate slots for a given class section or staff member
TimetableSchema.index({ classId: 1, section: 1, dayOfWeek: 1, slotIndex: 1 }, { unique: true });

module.exports = mongoose.model('Timetable', TimetableSchema);
