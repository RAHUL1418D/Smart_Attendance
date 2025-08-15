// backend/models/User.js
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
	teacherId: { type: String, required: true, unique: true },
	course: { type: String, required: true },
	password: { type: String, required: true },
	Phone: String
});

module.exports = mongoose.model("User", userSchema);
