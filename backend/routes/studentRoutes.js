//schedule-dashboard\backend\routes\studentRoutes.js
const express = require('express');
const router = express.Router();
const Student = require('../models/Student');

router.get('/:usn', async (req, res) => {
    try {
        const student = await Student.findOne({ 
            usn: req.params.usn 
        });
        
        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }
        res.json(student);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;