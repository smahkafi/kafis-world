const express = require("express");
const router = express.Router();

const {
  createExperience,
  getAllExperiences,
  getPublicExperiences,
  getSingleExperience,
  updateExperience,
  deleteExperience,
  updateExperienceOrder,
} = require("./experience.controller");

const {
  protect,
  authorizeRoles,
} = require("../../middlewares/auth.middleware");

// Public Routes
router.get("/public", getPublicExperiences);

// Protected Admin Routes
router.use(protect, authorizeRoles("ADMIN", "SUPER_ADMIN"));

router.post("/", createExperience);
router.get("/", getAllExperiences);
router.get("/:id", getSingleExperience);
router.patch("/:id/order", updateExperienceOrder);
router.patch("/:id", updateExperience);
router.delete("/:id", deleteExperience);

module.exports = router;
