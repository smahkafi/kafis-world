const express = require("express");
const {
  createUserByAdmin,
  getAllUsers,
  getSingleUserById,
  updateUserByAdmin,
  updateMyProfile,
  softDeleteUser,
  toggleUserActiveStatus,
  changeMyPassword,
} = require("./user.controller");

const { protect, authorizeRoles } = require("../../middlewares/auth.middleware");

const router = express.Router();

router.post(
  "/create",
  protect,
  authorizeRoles("ADMIN", "SUPER_ADMIN"),
  createUserByAdmin
);

router.get(
  "/",
  protect,
  authorizeRoles("ADMIN", "SUPER_ADMIN"),
  getAllUsers
);

router.patch("/update-profile", protect, updateMyProfile);

router.patch("/change-password", protect, changeMyPassword);

router.get(
  "/:id",
  protect,
  authorizeRoles("ADMIN", "SUPER_ADMIN"),
  getSingleUserById
);

router.patch(
  "/:id",
  protect,
  authorizeRoles("ADMIN", "SUPER_ADMIN"),
  updateUserByAdmin
);

router.delete(
  "/:id",
  protect,
  authorizeRoles("ADMIN", "SUPER_ADMIN"),
  softDeleteUser
);

router.patch(
  "/:id/toggle-status",
  protect,
  authorizeRoles("ADMIN", "SUPER_ADMIN"),
  toggleUserActiveStatus
);

module.exports = router;