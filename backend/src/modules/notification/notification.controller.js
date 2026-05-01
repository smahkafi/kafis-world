const notificationService = require("./notification.service");
const asyncHandler = require("../../utils/asyncHandler");
const sendResponse = require("../../utils/apiResponse");

// Create Notification (Admin/System)
const createNotification = asyncHandler(async (req, res) => {
  const result = await notificationService.createNotification(req.body);

  sendResponse(res, 201, "Notification created successfully", result);
});

// Get My Notifications
const getMyNotifications = asyncHandler(async (req, res) => {
  const userId = req.user.id;

  const result = await notificationService.getMyNotifications(userId);

  sendResponse(res, 200, "Notifications fetched successfully", result);
});

// Mark as Read
const markAsRead = asyncHandler(async (req, res) => {
  const userId = req.user.id;
  const { id } = req.params;

  const result = await notificationService.markNotificationAsRead(id, userId);

  sendResponse(res, 200, "Notification marked as read", result);
});

module.exports = {
  createNotification,
  getMyNotifications,
  markAsRead,
};