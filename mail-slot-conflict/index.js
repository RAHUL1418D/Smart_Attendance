// const connectDB = require("./db");
// const { MongoClient } = require("mongodb");
// const nodemailer = require("nodemailer");
// require("dotenv").config();

// (async () => {
// 	try {
// 		await connectDB();

// 		const client = new MongoClient(process.env.MONGODB_URI);
// 		await client.connect();

// 		const db = client.db("college");
// 		const overriddenCollection = db.collection("overriddenSchedules");
// 		const attendanceCollection = db.collection("attendanceSchedules");
// 		const coursesCollection = db.collection("courses");
// 		const usersCollection = db.collection("users");

// 		console.log("📡 Listening for overridden schedule inserts...");

// 		const changeStream = overriddenCollection.watch();

// 		const normalizeDate = (dateStr) => dateStr.trim().replace(/[-.]/g, "/");

// 		const getCourseId = (taskName) => {
// 			const segments = taskName.split("-");
// 			return segments[0] + "-" + segments[1];
// 		};

// 		const transporter = nodemailer.createTransport({
// 			service: "gmail",
// 			auth: {
// 				user: process.env.MAIL_USER,
// 				pass: process.env.MAIL_PASS,
// 			},
// 		});

// 		changeStream.on("change", async (change) => {
// 			if (change.operationType === "insert") {
// 				const overriddenTask = change.fullDocument; // 🟥 this is the old course
// 				console.log("📥 Overridden task inserted (old course):", overriddenTask);

// 				// Find the new task from attendanceSchedules for the same time/date
// 				setTimeout(async () => {
// 				const allAttendance = await attendanceCollection.find({}).toArray();

// 				const newTask = allAttendance.find(
// 					(att) =>
// 						att.taskTime === overriddenTask.taskTime &&
// 						normalizeDate(att.taskDate) === normalizeDate(overriddenTask.taskDate)
// 				);
// 				}, 3000); // Wait for 1 second to ensure the new task is available
// 				console.log("⏳ Waiting for new task to be available...");
// 				if (!newTask) {
// 					console.warn("❌ No new attendance task found for this time/date");
// 				} else {
// 					console.log("✅ Found new task:", newTask.taskName);
// 				}

// 				const oldCourseId = getCourseId(overriddenTask.taskName);
// 				const newCourseId = newTask ? getCourseId(newTask.taskName) : null;

// 				const oldCourse = await coursesCollection.findOne({ courseId: oldCourseId });
// 				const newCourse = newCourseId
// 					? await coursesCollection.findOne({ courseId: newCourseId })
// 					: null;

// 				if (!newCourse) {
// 					console.error("❌ New course not found for ID:", newCourseId);
// 					return;
// 				}

// 				const user = await usersCollection.findOne({
// 					TeacherId: oldCourse.teacherId,
// 				});

// 				if (!user) {
// 					console.error("❌ User not found for teacherId:", newCourse.teacherId);
// 					return;
// 				}

// 				const oldCourseName =
// 					oldCourse?.courseName || oldCourseId || "Previous Course";
// 				const newCourseName =
// 					newCourse?.courseName || newCourseId || "New Course";

// 				const mailOptions = {
// 					from: process.env.MAIL_USER,
// 					to: user.mail,
// 					subject: "Class Override Notification",
// 					text: `
// Hi,

// Your scheduled class "${oldCourseName}" at ${newTask.taskTime} has been overridden by "${newCourseName}".

// Regards,
// Scheduler Bot
// 					`.trim(),
// 				};

// 				transporter.sendMail(mailOptions, (error, info) => {
// 					if (error) {
// 						console.error("❌ Error sending email:", error);
// 					} else {
// 						console.log("📧 Email sent:", info.response);
// 					}
// 				});
// 			}
// 		});
// 	} catch (error) {
// 		console.error("❌ Unexpected Error:", error);
// 	}
// })();
const connectDB = require("./db");
const { MongoClient } = require("mongodb");
const nodemailer = require("nodemailer");
require("dotenv").config();

(async () => {
	try {
		await connectDB();

		const client = new MongoClient(process.env.MONGODB_URI);
		await client.connect();

		const db = client.db("college");
		const overriddenCollection = db.collection("overriddenSchedules");
		const attendanceCollection = db.collection("attendanceSchedules");
		const coursesCollection = db.collection("courses");
		const usersCollection = db.collection("users");

		console.log("📡 Listening for overridden schedule inserts...");

		const changeStream = overriddenCollection.watch();

		const normalizeDate = (dateStr) => dateStr.trim().replace(/[-.]/g, "/");

		const getCourseId = (taskName) => {
			const segments = taskName.split("-");
			return segments[0] + "-" + segments[1];
		};

		const transporter = nodemailer.createTransport({
			service: "gmail",
			auth: {
				user: process.env.MAIL_USER,
				pass: process.env.MAIL_PASS,
			},
		});

		changeStream.on("change", async (change) => {
			if (change.operationType === "insert") {
				const overriddenTask = change.fullDocument;
				console.log("📥 Overridden task inserted (old course):", overriddenTask);

				console.log("⏳ Waiting 2 seconds for new task to be available...");

				setTimeout(async () => {
					const allAttendance = await attendanceCollection.find({}).toArray();

					const newTask = allAttendance.find(
						(att) =>
							att.taskTime === overriddenTask.taskTime &&
							normalizeDate(att.taskDate) === normalizeDate(overriddenTask.taskDate)
					);

					if (!newTask) {
						console.warn("❌ No new attendance task found for this time/date");
						return;
					} else {
						console.log("✅ Found new task:", newTask.taskName);
					}

					const oldCourseId = getCourseId(overriddenTask.taskName);
					const newCourseId = getCourseId(newTask.taskName);

					const oldCourse = await coursesCollection.findOne({ courseId: oldCourseId });
					const newCourse = await coursesCollection.findOne({ courseId: newCourseId });

					if (!newCourse) {
						console.error("❌ New course not found for ID:", newCourseId);
						return;
					}

					if (!oldCourse) {
						console.error("❌ Old course not found for ID:", oldCourseId);
						return;
					}

					const user = await usersCollection.findOne({
						TeacherId: oldCourse.teacherId,
					});

					if (!user) {
						console.error("❌ User not found for teacherId:", oldCourse.teacherId);
						return;
					}

					const oldCourseName = oldCourse.courseName || oldCourseId || "Previous Course";
					const newCourseName = newCourse.courseName || newCourseId || "New Course";

					const mailOptions = {
						from: process.env.MAIL_USER,
						to: user.mail,
						subject: "Class Override Notification",
						text: `
Hi,

Your scheduled class "${oldCourseName}" at ${newTask.taskTime} has been overridden by "${newCourseName}".

Regards,
Scheduler Bot
						`.trim(),
					};

					transporter.sendMail(mailOptions, (error, info) => {
						if (error) {
							console.error("❌ Error sending email:", error);
						} else {
							console.log("📧 Email sent:", info.response);
						}
					});
				}, 2000); // ✅ wait 2 seconds before running logic
			}
		});
	} catch (error) {
		console.error("❌ Unexpected Error:", error);
	}
})();
