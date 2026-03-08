const express = require('express');
const router = express.Router();
const Timetable = require('../models/Timetable');

// GET /api/timetable/:classId
router.get('/:classId', async (req, res) => {
    try {
        const { classId } = req.params;
        const timetable = await Timetable.find({ classId }).populate('staffId', 'name email').sort({ dayOfWeek: 1, slotIndex: 1 });
        res.status(200).json({ success: true, data: timetable });
    } catch (error) {
        console.error('Error fetching timetable:', error);
        res.status(500).json({ success: false, message: 'Server error fetching timetable' });
    }
});

// POST /api/timetable
router.post('/', async (req, res) => {
    try {
        const { classId, section, dayOfWeek, slotIndex, subjectName, staffId, roomNumber } = req.body;

        // Check for existing slot
        let slot = await Timetable.findOne({ classId, section, dayOfWeek, slotIndex });

        if (slot) {
            slot.subjectName = subjectName;
            slot.staffId = staffId;
            slot.roomNumber = roomNumber;
            await slot.save();
        } else {
            slot = new Timetable({
                classId, section, dayOfWeek, slotIndex, subjectName, staffId, roomNumber
            });
            await slot.save();
        }

        res.status(200).json({ success: true, data: slot });
    } catch (error) {
        console.error('Error saving timetable slot:', error);
        res.status(500).json({ success: false, message: 'Server error saving timetable slot' });
    }
});

// PUT /api/timetable/:id
router.put('/:id', async (req, res) => {
    try {
        const updated = await Timetable.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.status(200).json({ success: true, data: updated });
    } catch (error) {
        console.error('Error updating timetable slot:', error);
        res.status(500).json({ success: false, message: 'Server error updating timetable slot' });
    }
});

// DELETE /api/timetable/:id
router.delete('/:id', async (req, res) => {
    try {
        await Timetable.findByIdAndDelete(req.params.id);
        res.status(200).json({ success: true, message: 'Slot deleted successfully' });
    } catch (error) {
        console.error('Error deleting timetable slot:', error);
        res.status(500).json({ success: false, message: 'Server error deleting timetable slot' });
    }
});

module.exports = router;
