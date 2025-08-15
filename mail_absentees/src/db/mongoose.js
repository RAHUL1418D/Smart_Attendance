//daily-attendance-mailer\src\db\mongoose.js
const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const connectToDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');
  } catch (err) {
    console.error('❌ MongoDB connection failed:', err.message);
    process.exit(1);
  }
};

module.exports = connectToDB;
