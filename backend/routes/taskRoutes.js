//schedule-dashboard\backend\routes\taskRoutes.js
const express = require("express");
const { exec } = require("child_process");
const util = require('util');
const execAsync = util.promisify(require("child_process").exec);
const router = express.Router();
const AttendanceSchedule = require("../models/AttendanceSchedule");
const OverriddenSchedule = require("../models/OverriddenSchedule");

router.post("/check-task", async (req, res) => {
	const { taskTime, taskDate } = req.body;

	if (!taskTime || !taskDate) {
		return res
			.status(400)
			.json({ message: "Task time and date are required." });
	}

	try {
		const existingTask = await AttendanceSchedule.findOne({
			taskTime,
			taskDate,
		});

		if (existingTask) {
			return res.json({
				taskExists: true,
				existingTaskName: existingTask.taskName,
			});
		} else {
			return res.json({ taskExists: false });
		}
	} catch (error) {
		console.error("Error checking task existence:", error);
		return res.status(500).json({ message: "Error checking task existence." });
	}
});

router.post("/delete-task", async (req, res) => {
	const { taskName } = req.body;

	if (!taskName) {
		return res.status(400).json({ message: "Task name is required." });
	}

	try {
		const taskToArchive = await AttendanceSchedule.findOne({
			taskName: taskName,
		});

		if (taskToArchive) {
			const archivedTask = new OverriddenSchedule({
				taskName: taskToArchive.taskName,
				taskTime: taskToArchive.taskTime,
				taskDate: taskToArchive.taskDate,
				archivedAt: new Date(),
			});

			await archivedTask.save();

			await AttendanceSchedule.deleteOne({ taskName: taskName });
			console.log(
				`Task "${taskName}" archived and removed from AttendanceSchedule.`
			);
		} else {
			console.log(`No task found with name "${taskName}" to archive.`);
		}

		const command = `schtasks /delete /tn "SmartAttendance\\${taskName}" /f`;

		exec(command, (error) => {
			if (error) {
				console.error("Error deleting task:", error);
				return res
					.status(500)
					.json({ message: `Failed to delete task: ${error.message}` });
			}

			console.log(`Task "${taskName}" deleted from Task Scheduler.`);
			res.json({
				success: true,
				message: `Task "${taskName}" deleted and archived successfully.`,
			});
		});
	} catch (error) {
		console.error("Error during deletion:", error);
		res.status(500).json({ message: "Error during deletion process." });
	}
});

router.post("/schedule-task", async (req, res) => {
	const { taskName, taskTime, taskDate, courseId, teacherId } = req.body;

	if (!taskName || !taskTime || !taskDate) {
		return res
			.status(400)
			.json({ message: "Task name, time, and date are required." });
	}

	// Parse time (12-hour format to 24-hour)
	const [time, period] = taskTime.split(" ");
	let [hour, minute] = time.split(":").map(Number);
	if (period === "PM" && hour !== 12) hour += 12;
	if (period === "AM" && hour === 12) hour = 0;

	// Convert taskDate (DD/MM/YYYY or MM/DD/YYYY depending on locale) to day of week
	const [day, month, year] = taskDate.split("/");
	const dateObj = new Date(`${year}-${month}-${day}`);
	const days = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
	const dayOfWeek = days[dateObj.getDay()];

	const pythonPath =
		"C:\\Users\\anant\\AppData\\Local\\Programs\\Python\\Python310\\python.exe";
	const scriptPath = "C:\\MINE\\MP\\src\\face_recognitionPro.py";

	// Construct schtasks command for weekly execution
	const command = `schtasks /create /tn "SmartAttendance\\${taskName}" /tr "${pythonPath} ${scriptPath} ${courseId} ${teacherId}" /sc weekly /d ${dayOfWeek} /st ${String(
		hour
	).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;

	try {
		await execAsync(command);

		const attendanceSchedule = new AttendanceSchedule({
			taskName,
			taskTime,
			taskDate,
		});

		await attendanceSchedule.save();

		console.log(
			`Task "${taskName}" scheduled for ${taskTime} on ${taskDate} (weekly on ${dayOfWeek}).`
		);
		res.json({
			message: `Task "${taskName}" scheduled for ${taskTime} on ${taskDate} (weekly on ${dayOfWeek}).`,
		});
	} catch (error) {
		console.error("Error scheduling task or saving to DB:", error);
		res
			.status(500)
			.json({ message: "Failed to schedule task or save to database." });
	}
});

// Get all tasks scheduled for today
router.get("/today-schedule", async (req, res) => {
	try {
		const today = new Date();
		const day = String(today.getDate()).padStart(2, "0");
		const month = String(today.getMonth() + 1).padStart(2, "0");
		const year = today.getFullYear();
		const formattedDate = `${day}/${month}/${year}`;

		const tasks = await AttendanceSchedule.find({ taskDate: formattedDate });

		res.json(tasks);
	} catch (error) {
		console.error("Error fetching today's schedule:", error);
		res.status(500).json({ message: "Error fetching today's schedule." });
	}
});

module.exports = router;
