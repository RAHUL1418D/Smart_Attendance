//schedule-dashboard\backend\routes\attendanceRoutes.js
const express = require("express");
const router = express.Router();
const Attendance = require("../models/Attendance");
const Student = require("../models/Student");

router.get("/today", async (req, res) => {
	const { courseId, teacherId } = req.query;

	// Validate that both courseId and teacherId are provided
	if (!courseId || !teacherId) {
		return res.status(400).json({
			message: "Both courseId and teacherId are required",
		});
	}

	// Compute today's date in DD-MM-YYYY format
	const today = new Date();
	const dd = String(today.getDate()).padStart(2, "0");
	const mm = String(today.getMonth() + 1).padStart(2, "0");
	const yyyy = today.getFullYear();
	const formattedToday = `${dd}-${mm}-${yyyy}`;

	try {
		// Find the Attendance document with today's attendance key
		const attendance = await Attendance.findOne({
			courseId,
			teacherId,
			[formattedToday]: { $exists: true },
		});

		if (!attendance) {
			return res.status(404).json({
				message: "No attendance record found for today",
			});
		}

		// Return today's attendance array
		res.json({
			date: formattedToday,
			usns: attendance[formattedToday] || [],
		});
	} catch (error) {
		console.error("Error fetching today's attendance:", error);
		res.status(500).json({
			message: "Server error",
			error: error.message,
		});
	}
});

// Update the GET date endpoint
router.get("/:courseId/:teacherId/:date", async (req, res) => {
	try {
		const { courseId, teacherId, date } = req.params;

		const attendance = await Attendance.findOne({
			courseId,
			teacherId,
			[date]: { $exists: true },
		});

		if (!attendance) {
			return res.status(404).json({
				message: "Date not found in attendance records",
				exists: false,
			});
		}

		// Ensure we always return an array even if no entries exist
		res.json({
			exists: true,
			usns: attendance[date] || [], // Explicit array return
		});
	} catch (error) {
		console.error("Error:", error);
		res.status(500).json({
			message: "Server error",
			error: error.message,
		});
	}
});

// Update existing date endpoint
router.put("/:courseId/:teacherId/:date", async (req, res) => {
	try {
		const { courseId, teacherId, date } = req.params;
		const { usns } = req.body;

		const updatedAttendance = await Attendance.findOneAndUpdate(
			{ courseId, teacherId },
			{ $set: { [date]: usns } },
			{ new: true }
		);

		if (!updatedAttendance) {
			return res.status(404).json({
				message: "Attendance record not found",
			});
		}

		res.json({
			message: "Attendance updated successfully",
			updatedAttendance,
		});
	} catch (error) {
		console.error("Error:", error);
		res.status(500).json({
			message: "Server error",
			error: error.message,
		});
	}
});

// Create new date endpoint
router.post("/:courseId/:teacherId/:date", async (req, res) => {
	try {
		const { courseId, teacherId, date } = req.params;
		const { usns } = req.body;

		const newAttendance = await Attendance.findOneAndUpdate(
			{ courseId, teacherId },
			{ $set: { [date]: usns } },
			{ new: true, upsert: true }
		);

		res.status(201).json({
			message: "Attendance entry created successfully",
			newAttendance,
		});
	} catch (error) {
		console.error("Error:", error);
		res.status(500).json({
			message: "Server error",
			error: error.message,
		});
	}
});

// Get attendance by course and teacher
router.get("/", async (req, res) => {
	try {
		const { courseId, teacherId } = req.query;

		// Validate if courseId and teacherId are provided
		if (!courseId || !teacherId) {
			return res.status(400).json({
				message: "Both courseId and teacherId are required",
			});
		}

		// Fetch attendance records for the given courseId and teacherId
		const records = await Attendance.find({ courseId, teacherId }).lean();

		// If no records found for the given course and teacher
		if (!records.length) {
			return res.status(404).json({
				message: "No attendance records found",
				courseId,
				teacherId,
			});
		}

		// Fetch all students from the database
		const students = await Student.find({}).lean();

		// Create a map of attendance for each date
		const attendanceMap = records.reduce((acc, record) => {
			Object.entries(record).forEach(([date, usns]) => {
				if (date !== "courseId" && date !== "teacherId" && date !== "_id") {
					if (!acc[date]) acc[date] = [];
					acc[date] = acc[date].concat(usns); // Aggregate attendance for each date
				}
			});
			return acc;
		}, {});

		// Now map the attendance data to each student
		const transformedData = students.map((student) => {
			const studentAttendance = Object.entries(attendanceMap).map(
				([date, usns]) => ({
					date,
					isPresent: usns.includes(student.usn), // Check if the student is present on this date
				})
			);

			return {
				usn: student.usn,
				studentName: student.name,
				attendanceDates: studentAttendance,
			};
		});

		// Return the transformed data as a response
		res.json(transformedData);
	} catch (error) {
		console.error("Error:", error);
		res.status(500).json({
			message: "Server error",
			error: error.message,
		});
	}
});

module.exports = router;
