const express = require("express");
const router = express.Router();

const notificationController = require("./notification.controller");
const { protect, authorizeRoles } = require("../../middlewares/auth.middleware");

// Create Notification (Admin/Super Admin)
router.post(
  "/",
  protect,
  authorizeRoles("ADMIN", "SUPER_ADMIN"),
  notificationController.createNotification
);

// Get My Notifications
router.get(
  "/my-notifications",
  protect,
  notificationController.getMyNotifications
);

// Mark as Read
router.patch(
  "/:id/read",
  protect,
  notificationController.markAsRead
);

module.exports = router;