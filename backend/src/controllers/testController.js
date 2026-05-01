const sendEmail = require("../utils/sendEmail");

const sendTestEmail = async (req, res, next) => {
  await sendEmail({
    to: process.env.EMAIL_USER, // নিজের email এ যাবে
    subject: "Test Email from Kafi's World",
    text: "This is a test email",
  });

  res.status(200).json({
    success: true,
    message: "Test email sent successfully",
  });
};

module.exports = {
  sendTestEmail,
};