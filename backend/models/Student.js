//schedule-dashboard\backend\models\Student.js
const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
	{
		name: {
			type: String,
			required: true,
		},
		email: {
			type: String,
			required: true,
		},
		dob: {
			type: String,
			required: true,
		},
		phone: {
			type: String,
			required: true,
		},
		usn: {
			type: String,
			required: true,
			unique: true,
		},
	},
	{
		collection: "students",
	}
);

module.exports = mongoose.model("Student", studentSchema);
