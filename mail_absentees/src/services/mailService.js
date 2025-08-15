const nodemailer = require('nodemailer');
const dotenv = require('dotenv');
dotenv.config();

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: process.env.SMTP_PORT ? Number(process.env.SMTP_PORT) : 587,
  secure: false,
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS,
  },
});

async function sendAbsenceEmail({ to, name, usn, courseName, date }) {
  const mailOptions = {
    from: `"${process.env.EMAIL_FROM_NAME}" <${process.env.EMAIL_FROM_ADDRESS}>`,
    to,
    subject: `Attendance Notification for ${courseName}`,
    text: `
Dear ${name},

Our records indicate that you were absent for the course "${courseName}" on ${date}.

USN: ${usn}

If you believe this is a mistake and you were present, please contact the course instructor for clarification.

Best regards,
Academic Monitoring System
    `,
  };

  return transporter.sendMail(mailOptions);
}

module.exports = {
  sendAbsenceEmail,
};
