const { Student } = require('../db/models');

async function getAllStudents() {
  return await Student.find({}).lean();
}

module.exports = { getAllStudents };
