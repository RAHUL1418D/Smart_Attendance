const mongoose = require('mongoose');

// Attendance Schema
const attendanceSchema = new mongoose.Schema({
  courseId: String,
  teacherId: String,
}, { strict: false, collection: 'attendance' });  // <== specify collection name here // Allows dynamic dates as keys

// Student Schema
const studentSchema = new mongoose.Schema({
  name: String,
  email: String,
  dob: String,
  phone: String,
  usn: String
});

// Course Schema
const courseSchema = new mongoose.Schema({
  courseId: String,
  courseName: String,
  teacherId: String,
  credits: Object,
  capturedFrames: Array
});

const mailLogSchema = new mongoose.Schema({
  usn: String,
  studentName: String,
  email: String,
  courseId: String,
  courseName: String,
  date: String,
  status: String,
  timestamp: { type: Date, default: Date.now },
  error: String,
}, { collection: 'mailLogs' });

// Export models
const Attendance = mongoose.model('Attendance', attendanceSchema);
const Student = mongoose.model('Student', studentSchema);
const Course = mongoose.model('Course', courseSchema);
const MailLog = mongoose.model('MailLog', mailLogSchema);

module.exports = {
  Attendance,
  Student,
  Course,
  MailLog
};
