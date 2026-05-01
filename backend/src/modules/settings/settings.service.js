const Settings = require("./settings.model");

// Get setting by key
const getSetting = async (key) => {
  const setting = await Settings.findOne({ key });
  return setting;
};

// ✅ NEW — Get all settings
const getAllSettings = async () => {
  const settings = await Settings.find();

  // Convert to key-value object
  const formatted = {};

  settings.forEach((item) => {
    formatted[item.key] = item.value;
  });

  return formatted;
};

// Create or Update setting
const upsertSetting = async (key, value, description = "") => {
  const setting = await Settings.findOneAndUpdate(
    { key },
    { value, description },
    { new: true, upsert: true }
  );

  return setting;
};

module.exports = {
  getSetting,
  getAllSettings, // ✅ NEW
  upsertSetting,
};