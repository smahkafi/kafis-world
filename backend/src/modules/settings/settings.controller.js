const settingsService = require("./settings.service");
const asyncHandler = require("../../utils/asyncHandler");
const sendResponse = require("../../utils/apiResponse");

// Get setting by key
const getSetting = asyncHandler(async (req, res) => {
  const { key } = req.params;

  const result = await settingsService.getSetting(key);

  sendResponse(res, 200, "Setting fetched successfully", result);
});

// ✅ NEW — Get all settings
const getAllSettings = asyncHandler(async (req, res) => {
  const result = await settingsService.getAllSettings();

  sendResponse(res, 200, "Settings fetched successfully", result);
});

// Create or update setting
const upsertSetting = asyncHandler(async (req, res) => {
  const { key, value, description } = req.body;

  const result = await settingsService.upsertSetting(
    key,
    value,
    description
  );

  sendResponse(res, 200, "Setting saved successfully", result);
});

module.exports = {
  getSetting,
  getAllSettings,
  upsertSetting,
};