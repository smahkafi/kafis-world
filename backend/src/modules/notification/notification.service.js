const Notification = require("./notification.model");
const sendEmail = require("../../utils/sendEmail");

const createNotification = async (payload) => {
  const notification = await Notification.create({
    receiver: payload.receiver,
    title: payload.title,
    message: payload.message,
    type: payload.type || "INFO",
  });

  return notification;
};

const createEmailNotification = async (payload) => {
  const emailResult = await sendEmail({
    to: payload.to,
    subject: payload.subject,
    html: payload.html,
  });

  return emailResult;
};

const getMyNotifications = async (userId) => {
  const notifications = await Notification.find({ receiver: userId })
    .sort({ createdAt: -1 })
    .limit(50);

  return notifications;
};

const markNotificationAsRead = async (notificationId, userId) => {
  const notification = await Notification.findOneAndUpdate(
    {
      _id: notificationId,
      receiver: userId,
    },
    {
      isRead: true,
    },
    {
      new: true,
    }
  );

  return notification;
};

module.exports = {
  createNotification,
  createEmailNotification,
  getMyNotifications,
  markNotificationAsRead,
};