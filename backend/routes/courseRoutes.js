//backend\routes\courseRoutes.js
const express = require('express');
const router = express.Router();
const Course = require('../models/Course');

router.get('/:courseId', async (req, res) => {
    // console.log("Fetching course for:", req.params.courseId);
  try {
    const course = await Course.findOne({ courseId: req.params.courseId });
    if (!course) return res.status(404).json({ message: 'Course not found' });
    res.json(course);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// GET all courses with their photos
router.get('/', async (req, res) => {
  try {
    const courses = await Course.find({});
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
