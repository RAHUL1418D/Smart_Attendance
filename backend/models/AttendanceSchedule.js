const mongoose = require('mongoose');

const attendanceScheduleSchema = new mongoose.Schema({
    taskName: { type: String, required: true },
    taskTime: { type: String, required: true },
    taskDate: { type: String, required: true },
},
{
    collection: "attendanceSchedules",
}
);

const AttendanceSchedule = mongoose.model('AttendanceSchedule', attendanceScheduleSchema);

module.exports = AttendanceSchedule;