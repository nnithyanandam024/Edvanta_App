const express = require('express');
const router = express.Router();
const Routine = require('../models/Routine');
// Add Timetable import if needed, but for now we'll sync the daily AI planner routine

// GET /api/calendar/sync/:studentId.ics
// Returns a valid iCalendar .ics file representation
router.get('/sync/:studentId.ics', async (req, res) => {
    try {
        const { studentId } = req.params;

        // Fetch next 7 days of routines (Mocked by just fetching all for student)
        const routines = await Routine.find({ studentId }).lean();

        let icsContent = [
            'BEGIN:VCALENDAR',
            'VERSION:2.0',
            'PRODID:-//Smart Attendance App//Calendar Sync//EN',
            'CALSCALE:GREGORIAN',
            'METHOD:PUBLISH'
        ];

        routines.forEach(routine => {
            const dateStr = routine.date.replace(/-/g, ''); // 20241012

            routine.tasks.forEach((task, idx) => {
                // Parse "08:30 AM - 01:00 PM"
                // This is a naive parsing for demonstration
                try {
                    const [startStr, endStr] = task.timeBlock.split(' - ');

                    const parseTime = (timeStr) => {
                        let [time, modifier] = timeStr.split(' ');
                        let [hours, minutes] = time.split(':');
                        if (hours === '12') hours = '00';
                        if (modifier === 'PM') hours = parseInt(hours, 10) + 12;
                        hours = hours.toString().padStart(2, '0');
                        return `${hours}${minutes}00`;
                    };

                    const dtStart = `${dateStr}T${parseTime(startStr)}`;
                    const dtEnd = `${dateStr}T${parseTime(endStr)}`;

                    icsContent.push('BEGIN:VEVENT');
                    icsContent.push(`UID:${task.id}@attendanceapp.local`);
                    icsContent.push(`DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z`);
                    icsContent.push(`DTSTART:${dtStart}`);
                    icsContent.push(`DTEND:${dtEnd}`);
                    icsContent.push(`SUMMARY:${task.title}`);
                    icsContent.push(`DESCRIPTION:AI Routine type: ${task.type}`);
                    icsContent.push('END:VEVENT');
                } catch (e) {
                    // Ignore parsing errors for mock data
                }
            });
        });

        icsContent.push('END:VCALENDAR');

        const finalIcs = icsContent.join('\r\n');

        res.setHeader('Content-Type', 'text/calendar; charset=utf-8');
        res.setHeader('Content-Disposition', `attachment; filename="smart_routine_${studentId}.ics"`);
        res.send(finalIcs);

    } catch (error) {
        console.error('Calendar sync error:', error);
        res.status(500).json({ success: false, message: 'Server error generating ICS' });
    }
});

module.exports = router;
