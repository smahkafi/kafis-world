const nodemailer = require("nodemailer");
const AppError = require("./appError");

const sendEmail = async ({ to, subject, text, html }) => {
  if (!to) {
    throw new AppError("Email recipient is required", 400);
  }

  const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: Number(process.env.EMAIL_PORT),
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  await transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to,
    subject,
    text,
    html,
  });
};

module.exports = sendEmail;