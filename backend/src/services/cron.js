const cron = require('node-cron');
const Timetable = require('../models/Timetable');
const MissedClass = require('../models/MissedClass');
const mongoose = require('mongoose');
// Since attendance model is in server.js directly, we'll import if there is a way or we can assume it's created as AttendanceModel
const AttendanceModel = mongoose.model('AttendanceModel');

// Assume slots: 7 AM is slot 0. Each slot is 1 hour.
const getSlotEndTime = (slotIndex) => {
    const endHour = 7 + slotIndex + 1; // e.g. slotIndex 0 (7-8 AM) ends at 8 AM.
    return endHour;
};

const initCronJobs = (io) => {
    // run every 10 minutes between 7 AM and 6 PM (0-11 slots) on Monday to Saturday (1-6)
    cron.schedule('*/10 7-18 * * 1-6', async () => {
        try {
            const now = new Date();
            const currentHour = now.getHours();
            // dayOfWeek in model: 0 = Mon, 5 = Sat
            const currentDayOfWeek = now.getDay() - 1; // getDay() is 0 for Sun, 1 for Mon. So Mon=0, Sat=5
            if (currentDayOfWeek < 0 || currentDayOfWeek > 5) return; // ignore Sunday

            const slotsToVerify = await Timetable.find({ dayOfWeek: currentDayOfWeek });

            for (let slot of slotsToVerify) {
                const endHour = getSlotEndTime(slot.slotIndex);

                // If the slot has already ended today, verify it hasn't been missed
                if (currentHour >= endHour) {
                    const dateString = now.toLocaleDateString('en-US', {
                        month: '2-digit', day: '2-digit', year: '2-digit'
                    }); // matching formats used in attendance router

                    // Did anyone mark attendance? (Ideally check staff or students, assuming any attendance row means class happened)
                    // As per existing code timeSlot is saved as a string, e.g. "10:00 AM". To map slotIndex to "10:00 AM":
                    // Let's assume ANY attendance for that date in that class proves class wasn't missed. Or we check strictly.
                    // For now, simpler check: Are there any attendance records for this date/time approx?
                    // Since timeSlot formats might not exactly match slotIndex, let's just use `date` and `timeSlot` logic.
                    // Actually, let's do a loose matching or we check if MissedClass was already created.

                    const alreadyMissed = await MissedClass.findOne({
                        timetableId: slot._id,
                        date: {
                            $gte: new Date(now.setHours(0, 0, 0, 0)),
                            $lt: new Date(now.setHours(23, 59, 59, 999))
                        }
                    });

                    if (alreadyMissed) continue;

                    // Check if at least one attendance record exists for this date. (Because timeSlot format in DB varies).
                    const anyAttendance = await AttendanceModel.findOne({ date: dateString });

                    // If no attendance found for this date at all, mark as missed (simplified)
                    if (!anyAttendance) {
                        const missed = new MissedClass({
                            timetableId: slot._id,
                            classId: slot.classId,
                            section: slot.section,
                            date: new Date(),
                            slotIndex: slot.slotIndex,
                            staffId: slot.staffId,
                            subjectName: slot.subjectName,
                            roomNumber: slot.roomNumber
                        });
                        await missed.save();
                        console.log(`Missed class identified: ${slot.subjectName} for slot ${slot.slotIndex}`);

                        // Emits a socket event to the staff room
                        io.to(`class_${slot.classId}`).emit('missed:class', {
                            message: `Class for ${slot.subjectName} was missed today.`,
                            slot
                        });
                    }
                }
            }
        } catch (err) {
            console.error('Error in cron job', err);
        }
    });
};

module.exports = initCronJobs;
