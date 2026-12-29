const express = require("express");
const router = express.Router();

const {
  createEducation,
  getAllEducations,
  getPublicEducations,
  getSingleEducation,
  updateEducation,
  deleteEducation,
  updateEducationOrder,
} = require("./education.controller");

const {
  protect,
  authorizeRoles,
} = require("../../middlewares/auth.middleware");

// Public Routes
router.get("/public", getPublicEducations);

// Protected Admin Routes
router.use(protect, authorizeRoles("ADMIN", "SUPER_ADMIN"));

router.post("/", createEducation);
router.get("/", getAllEducations);
router.get("/:id", getSingleEducation);
router.patch("/:id/order", updateEducationOrder);
router.patch("/:id", updateEducation);
router.delete("/:id", deleteEducation);

module.exports = router;