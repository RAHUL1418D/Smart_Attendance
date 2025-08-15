//schedule-dashboard\backend\models\Attendance.js
const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema(
	{
		courseId: {
			type: String,
			required: true,
			index: true,
		},
		teacherId: {
			type: String,
			required: true,
			index: true,
		},
	},
	{
		strict: false,
		collection: "attendance",
	}
);

module.exports = mongoose.model("Attendance", attendanceSchema);
