const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const path = require("path");

// ✅ FIXED IMPORT (IMPORTANTs)
const User = require(path.join(__dirname, "../user/user.model"));

const generateResetToken = require("../../utils/generateResetToken");
const sendResponse = require("../../utils/apiResponse");
const asyncHandler = require("../../utils/asyncHandler");
const sendResetEmail = require("../../utils/sendResetEmail");

const generateToken = (user) => {
  return jwt.sign(
    {
      id: user._id,
      role: user.role,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRES_IN || "7d",
    }
  );
};

const formatUserResponse = (user, token) => {
  return {
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      isActive: user.isActive,
    },
    token,
    tokenType: "Bearer",
    role: user.role,
    permissions: [],
  };
};

exports.register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return sendResponse(res, 400, "Name, email and password are required");
  }

  if (password.length < 6) {
    return sendResponse(res, 400, "Password must be at least 6 characters long");
  }

  const existingUser = await User.findOne({ email });

  if (existingUser) {
    return sendResponse(res, 400, "User already exists with this email");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    role: "USER",
  });

  const token = generateToken(user);

  return sendResponse(
    res,
    201,
    "Registration successful",
    formatUserResponse(user, token)
  );
});

exports.login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return sendResponse(res, 400, "Email and password are required");
  }

  const user = await User.findOne({
    email,
    isDeleted: { $ne: true },
  }).select("+password");

  if (!user) {
    return sendResponse(res, 401, "Invalid email or password");
  }

  if (!user.isActive) {
    return sendResponse(res, 403, "Account is inactive");
  }

  const isPasswordMatched = await bcrypt.compare(password, user.password);

  if (!isPasswordMatched) {
    return sendResponse(res, 401, "Invalid email or password");
  }

  const token = generateToken(user);

  return sendResponse(
    res,
    200,
    "Login successful",
    formatUserResponse(user, token)
  );
});

exports.forgotPassword = asyncHandler(async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return sendResponse(res, 400, "Email is required");
  }

  const user = await User.findOne({
    email,
    isDeleted: { $ne: true },
    isActive: true,
  });

  const successMessage =
    "If an account exists with this email, a reset link has been sent.";

  if (!user) {
    return sendResponse(res, 200, successMessage);
  }

  const { resetToken, hashedResetToken } = generateResetToken();

  user.passwordResetToken = hashedResetToken;
  user.passwordResetExpires = Date.now() + 10 * 60 * 1000;

  await user.save();

  await sendResetEmail(user.email, resetToken);

  return sendResponse(res, 200, successMessage);
});

exports.resetPassword = asyncHandler(async (req, res) => {
  const { resetToken } = req.params;
  const { newPassword } = req.body;

  if (!resetToken) {
    return sendResponse(res, 400, "Reset token is required");
  }

  if (!newPassword) {
    return sendResponse(res, 400, "New password is required");
  }

  if (newPassword.length < 6) {
    return sendResponse(
      res,
      400,
      "New password must be at least 6 characters long"
    );
  }

  const hashedResetToken = crypto
    .createHash("sha256")
    .update(resetToken)
    .digest("hex");

  const user = await User.findOne({
    passwordResetToken: hashedResetToken,
    passwordResetExpires: { $gt: Date.now() },
    isDeleted: { $ne: true },
    isActive: true,
  }).select("+passwordResetToken +passwordResetExpires");

  if (!user) {
    return sendResponse(res, 400, "Invalid or expired reset token");
  }

  user.password = await bcrypt.hash(newPassword, 10);
  user.passwordResetToken = null;
  user.passwordResetExpires = null;

  await user.save();

  return sendResponse(res, 200, "Password reset successful");
});