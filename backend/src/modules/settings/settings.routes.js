const express = require("express");
const router = express.Router();

const settingsController = require("./settings.controller");
const { protect, authorizeRoles } = require("../../middlewares/auth.middleware");

// ✅ Public get all settings
router.get("/public", settingsController.getAllSettings);

// Public get setting by key
router.get("/public/:key", settingsController.getSetting);

// ✅ Protected get all settings
router.get("/", protect, settingsController.getAllSettings);

// Protected get setting by key
router.get("/:key", protect, settingsController.getSetting);

// Create/Update setting (Admin/Super Admin)
router.post(
  "/",
  protect,
  authorizeRoles("ADMIN", "SUPER_ADMIN"),
  settingsController.upsertSetting
);

module.exports = router;