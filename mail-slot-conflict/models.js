const mongoose = require('mongoose');

const overriddenScheduleSchema = new mongoose.Schema({
  taskName: String,
  taskTime: String,
  taskDate: String,
  archivedAt: Date,
});

const courseSchema = new mongoose.Schema({
  courseId: String,
  courseName: String,
  teacherId: String,
});

const userSchema = new mongoose.Schema({
  TeacherId: String,
  mail: String,
  Phone: String,
  Course: String,
});

const mailLogSchema = new mongoose.Schema({
  to: String,
  subject: String,
  status: String,
  timestamp: { type: Date, default: Date.now },
});

const OverriddenSchedule = mongoose.model('OverriddenSchedule', overriddenScheduleSchema);
const Course = mongoose.model('Course', courseSchema);
const User = mongoose.model('User', userSchema);
const MailLog = mongoose.model('MailLog', mailLogSchema);

module.exports = {
  OverriddenSchedule,
  Course,
  User,
  MailLog,
};
