const crypto = require("crypto");
const User = require("./user.model");

const findUserByEmail = async (email) => {
  return await User.findOne({ email });
};

const createUser = async (userData) => {
  return await User.create(userData);
};

const countUsers = async (filter) => {
  return await User.countDocuments(filter);
};

const findUsers = async ({ filter, skip, limit }) => {
  return await User.find(filter)
    .select("-password -passwordResetToken -passwordResetExpires")
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);
};

const findUserById = async (id) => {
  return await User.findOne({
    _id: id,
    isDeleted: { $ne: true },
  }).select("-password -passwordResetToken -passwordResetExpires");
};

const findActiveUserWithPassword = async (id) => {
  return await User.findOne({
    _id: id,
    isDeleted: { $ne: true },
    isActive: true,
  }).select("+password");
};

const findEditableUserById = async (id) => {
  return await User.findOne({
    _id: id,
    isDeleted: { $ne: true },
  });
};

const createPasswordResetToken = async (email) => {
  const user = await User.findOne({
    email,
    isDeleted: { $ne: true },
    isActive: true,
  });

  if (!user) {
    return null;
  }

  const resetToken = crypto.randomBytes(32).toString("hex");

  user.passwordResetToken = crypto
    .createHash("sha256")
    .update(resetToken)
    .digest("hex");

  user.passwordResetExpires = Date.now() + 10 * 60 * 1000;

  await user.save({ validateBeforeSave: false });

  return {
    user,
    resetToken,
  };
};

const findUserByResetToken = async (token) => {
  const hashedToken = crypto
    .createHash("sha256")
    .update(token)
    .digest("hex");

  return await User.findOne({
    passwordResetToken: hashedToken,
    passwordResetExpires: { $gt: Date.now() },
    isDeleted: { $ne: true },
    isActive: true,
  });
};

module.exports = {
  findUserByEmail,
  createUser,
  countUsers,
  findUsers,
  findUserById,
  findActiveUserWithPassword,
  findEditableUserById,
  createPasswordResetToken,
  findUserByResetToken,
};