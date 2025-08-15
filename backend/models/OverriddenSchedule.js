// models/OverriddenSchedule.js
const mongoose = require('mongoose');

const overriddenScheduleSchema = new mongoose.Schema({
    taskName: String,
    taskTime: String,
    taskDate: String,
    archivedAt: { type: Date, default: Date.now },
},
{
    collection: "overriddenSchedules",
}
);

const OverriddenSchedule = mongoose.model('OverriddenSchedule', overriddenScheduleSchema);

module.exports = OverriddenSchedule;
