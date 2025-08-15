//daily-attendance-mailer\src\index.js
const connectToDB = require('./db/mongoose');
const { processAttendanceEmails } = require('./services/attendanceMailer');

(async () => {
  try {
    await connectToDB();
    await processAttendanceEmails();
  } catch (err) {
    console.error('Fatal error:', err);
  } finally {
    process.exit(0);
  }
})();

