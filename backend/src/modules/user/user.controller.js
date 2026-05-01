const bcrypt = require("bcryptjs");

const asyncHandler = require("../../utils/asyncHandler");
const sendResponse = require("../../utils/apiResponse");
const AppError = require("../../utils/AppError");
const sendEmail = require("../../utils/sendEmail");

const {
  findUserByEmail,
  createUser,
  countUsers,
  findUsers,
  findUserById,
  findActiveUserWithPassword,
  findEditableUserById,
  createPasswordResetToken,
  findUserByResetToken,
} = require("./user.service");

/* Create User by Admin */
exports.createUserByAdmin = asyncHandler(async (req, res) => {
  const { name, email, password, role } = req.body;

  if (!name || !email || !password) {
    throw new AppError("Name, email and password are required", 400);
  }

  if (password.length < 6) {
    throw new AppError("Password must be at least 6 characters long", 400);
  }

  if (role === "SUPER_ADMIN") {
    throw new AppError("You cannot create SUPER_ADMIN user", 403);
  }

  const existingUser = await findUserByEmail(email);

  if (existingUser) {
    throw new AppError("User already exists with this email", 400);
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await createUser({
    name,
    email,
    password: hashedPassword,
    role: role || "USER",
    createdBy: req.user._id,
  });

  return sendResponse(res, 201, "User created successfully", {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    isActive: user.isActive,
    isDeleted: user.isDeleted,
  });
});

/* Forgot Password */
exports.forgotPassword = asyncHandler(async (req, res) => {
  const { email } = req.body;

  if (!email) {
    throw new AppError("Email is required", 400);
  }

  const resetData = await createPasswordResetToken(email);

  if (!resetData) {
    return sendResponse(
      res,
      200,
      "If this email exists, a password reset link has been sent"
    );
  }

  const { user, resetToken } = resetData;

  const resetUrl = `${req.protocol}://${req.get(
    "host"
  )}/api/users/reset-password/${resetToken}`;

  await sendEmail({
    to: user.email,
    subject: "Password Reset Request - Kafi's World",
    text: `Hello ${user.name},\n\nYou requested to reset your password.\n\nReset Link:\n${resetUrl}\n\nThis link will expire in 10 minutes.\n\nIf you did not request this, please ignore this email.`,
  });

  return sendResponse(res, 200, "Password reset link sent successfully");
});

/* Reset Password */
exports.resetPassword = asyncHandler(async (req, res) => {
  const { token } = req.params;
  const { newPassword } = req.body;

  if (!newPassword) {
    throw new AppError("New password is required", 400);
  }

  if (newPassword.length < 6) {
    throw new AppError("Password must be at least 6 characters long", 400);
  }

  const user = await findUserByResetToken(token);

  if (!user) {
    throw new AppError("Invalid or expired reset token", 400);
  }

  user.password = await bcrypt.hash(newPassword, 10);
  user.passwordResetToken = null;
  user.passwordResetExpires = null;

  await user.save();

  return sendResponse(res, 200, "Password reset successful");
});

/* Get All Users */
exports.getAllUsers = asyncHandler(async (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  const { search, role } = req.query;

  const filter = {
    isDeleted: { $ne: true },
  };

  if (search) {
    filter.$or = [
      { name: { $regex: search, $options: "i" } },
      { email: { $regex: search, $options: "i" } },
    ];
  }

  if (role) {
    filter.role = role;
  }

  const totalUsers = await countUsers(filter);

  const users = await findUsers({ filter, skip, limit });

  return sendResponse(res, 200, "Users fetched successfully", users, {
    page,
    limit,
    totalUsers,
    totalPages: Math.ceil(totalUsers / limit),
    search: search || null,
    role: role || null,
  });
});

/* Get Single User */
exports.getSingleUserById = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const user = await findUserById(id);

  if (!user) {
    throw new AppError("User not found", 404);
  }

  if (req.user.role === "ADMIN" && user.role === "SUPER_ADMIN") {
    throw new AppError("Admin cannot access Super Admin details", 403);
  }

  return sendResponse(res, 200, "User details fetched successfully", user);
});

/* Update User by Admin */
exports.updateUserByAdmin = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { name, role } = req.body;

  const user = await findEditableUserById(id);

  if (!user) {
    throw new AppError("User not found or already deleted", 404);
  }

  if (user.role === "SUPER_ADMIN") {
    throw new AppError("Super Admin cannot be updated", 403);
  }

  if (role === "SUPER_ADMIN") {
    throw new AppError("You cannot assign SUPER_ADMIN role", 403);
  }

  if (role && !["USER", "ADMIN"].includes(role)) {
    throw new AppError("Invalid role selected", 400);
  }

  if (!name && !role) {
    throw new AppError("Name or role is required to update user", 400);
  }

  if (name) {
    user.name = name;
  }

  if (role) {
    user.role = role;
  }

  await user.save();

  return sendResponse(res, 200, "User updated successfully", {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    isActive: user.isActive,
    isDeleted: user.isDeleted,
    updatedAt: user.updatedAt,
  });
});

/* Update My Profile */
exports.updateMyProfile = asyncHandler(async (req, res) => {
  const { name } = req.body;

  const user = await findEditableUserById(req.user._id);

  if (!user) {
    throw new AppError("User not found", 404);
  }

  if (name) user.name = name;

  await user.save();

  return sendResponse(res, 200, "Profile updated successfully", {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    isActive: user.isActive,
    isDeleted: user.isDeleted,
  });
});

/* Soft Delete User */
exports.softDeleteUser = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const user = await findEditableUserById(id);

  if (!user) {
    throw new AppError("User not found or already deleted", 404);
  }

  if (user.role === "SUPER_ADMIN") {
    throw new AppError("Super Admin cannot be deleted", 403);
  }

  user.isDeleted = true;
  user.isActive = false;
  user.deletedAt = new Date();
  user.deletedBy = req.user._id;

  await user.save();

  return sendResponse(res, 200, "User deleted successfully", {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    isActive: user.isActive,
    isDeleted: user.isDeleted,
    deletedAt: user.deletedAt,
    deletedBy: user.deletedBy,
  });
});

/* Toggle Active Status */
exports.toggleUserActiveStatus = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const user = await findEditableUserById(id);

  if (!user) {
    throw new AppError("User not found", 404);
  }

  if (user.role === "SUPER_ADMIN") {
    throw new AppError("Super Admin status cannot be changed", 403);
  }

  user.isActive = !user.isActive;
  await user.save();

  return sendResponse(
    res,
    200,
    user.isActive
      ? "User activated successfully"
      : "User deactivated successfully",
    {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      isActive: user.isActive,
      isDeleted: user.isDeleted,
    }
  );
});

/* Change Password */
exports.changeMyPassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;

  if (!currentPassword || !newPassword) {
    throw new AppError("Current password and new password are required", 400);
  }

  if (newPassword.length < 6) {
    throw new AppError("New password must be at least 6 characters long", 400);
  }

  if (currentPassword === newPassword) {
    throw new AppError(
      "New password must be different from current password",
      400
    );
  }

  const user = await findActiveUserWithPassword(req.user._id);

  if (!user) {
    throw new AppError("User not found or inactive", 404);
  }

  const isPasswordMatched = await bcrypt.compare(
    currentPassword,
    user.password
  );

  if (!isPasswordMatched) {
    throw new AppError("Current password is incorrect", 400);
  }

  user.password = await bcrypt.hash(newPassword, 10);
  user.passwordResetToken = null;
  user.passwordResetExpires = null;

  await user.save();

  return sendResponse(res, 200, "Password changed successfully");
});