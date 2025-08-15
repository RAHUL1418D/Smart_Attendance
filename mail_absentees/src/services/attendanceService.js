const { Attendance, Course } = require('../db/models');
const { getTodayDateKey } = require('../utils/dateUtils');

async function getCoursesWithTodayAttendance() {
  const todayKey = getTodayDateKey();

  const attendanceDocs = await Attendance.find({}).lean();

  console.log('Attendance documents keys per doc:');
  attendanceDocs.forEach(doc => {
    console.log(`courseId: ${doc.courseId}, keys:`, Object.keys(doc));
  });
  console.log('Looking for date key:', todayKey);

  const filtered = attendanceDocs.filter(doc => doc[todayKey] && Array.isArray(doc[todayKey]));

  const results = await Promise.all(filtered.map(async (doc) => {
    const course = await Course.findOne({ courseId: doc.courseId }).lean();
    return {
      courseId: doc.courseId,
      courseName: course ? course.courseName : 'Unknown Course',
      teacherId: doc.teacherId,
      presentUSNs: doc[todayKey]
    };
  }));

  return results;
}

module.exports = {
  getCoursesWithTodayAttendance
};
