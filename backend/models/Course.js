// models/Course.js
const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema(
  {
    courseId: { type: String, required: true, unique: true },
    courseName: { type: String, required: true },
    teacherId: { type: String, required: true },
    credits: {
      lecture: { type: String },
      practical: { type: String },
      tutorial: { type: String },
    },
    capturedFrames: [
      {
        timestamp: { type: Date, required: true },
        image: { type: String, required: true },
      }
    ]
  },
  { collection: "courses" }
);

module.exports = mongoose.model("Course", courseSchema);
