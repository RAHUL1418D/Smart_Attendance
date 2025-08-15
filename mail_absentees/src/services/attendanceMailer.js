const { getCoursesWithTodayAttendance } = require('./attendanceService');
const { getAllStudents } = require('./studentService');
const { sendAbsenceEmail } = require('./mailService');
const { MailLog } = require('../db/models');
const { getTodayDateKey } = require('../utils/dateUtils');

async function processAttendanceEmails() {
  const todayKey = getTodayDateKey();

  console.log('Starting absentee email process for:', todayKey);

  // 1. Get courses with today's attendance
  const coursesToday = await getCoursesWithTodayAttendance();

  // 2. Get all students
  const allStudents = await getAllStudents();

  for (const course of coursesToday) {
    console.log(`Processing course: ${course.courseName} (${course.courseId})`);

    const presentSet = new Set(course.presentUSNs);

    // 3. Identify absentees
    const absentees = allStudents.filter(student => !presentSet.has(student.usn));

    console.log(`Found ${absentees.length} absentees for course ${course.courseName}`);

    // 4. Send emails & log results
    for (const student of absentees) {
      try {
        await sendAbsenceEmail({
          to: student.email,
          name: student.name,
          usn: student.usn,
          courseName: course.courseName,
          date: todayKey,
        });

        console.log(`Email sent to ${student.usn} - ${student.name}`);

        // Log success
        await MailLog.create({
          usn: student.usn,
          studentName: student.name,
          email: student.email,
          courseId: course.courseId,
          courseName: course.courseName,
          date: todayKey,
          status: 'Email Sent',
        });
      } catch (error) {
        console.error(`Failed to send email to ${student.usn} - ${student.name}:`, error.message);

        // Log failure
        await MailLog.create({
          usn: student.usn,
          studentName: student.name,
          email: student.email,
          courseId: course.courseId,
          courseName: course.courseName,
          date: todayKey,
          status: 'Failed',
          error: error.message,
        });
      }
    }
  }

  console.log('Absentee email process completed.');
}

module.exports = {
  processAttendanceEmails,
};
