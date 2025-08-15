const mongoose = require('mongoose');

const mailLogSchema = new mongoose.Schema({
  taskName: String,
  courseId: String,
  teacherId: String,
  email: String,
  status: {
    type: String,
    enum: ['sent', 'failed'],
    default: 'sent',
  },
  error: String,
  timestamp: {
    type: Date,
    default: Date.now,
  },
});

const MailLog = mongoose.model('MailLog', mailLogSchema);

const logMailStatus = async ({
  taskName,
  courseId,
  teacherId,
  email,
  status,
  error = null,
}) => {
  try {
    await MailLog.create({
      taskName,
      courseId,
      teacherId,
      email,
      status,
      error,
    });
    console.log(`📝 Logged mail status: ${status}`);
  } catch (err) {
    console.error('❌ Failed to log email status:', err.message);
  }
};

module.exports = logMailStatus;
