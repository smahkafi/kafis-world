const express = require("express");
const router = express.Router();

const {
  createCertification,
  getAllCertifications,
  getPublicCertifications,
  getSingleCertification,
  updateCertification,
  deleteCertification,
  updateCertificationOrder,
} = require("./certification.controller");

const {
  protect,
  authorizeRoles,
} = require("../../middlewares/auth.middleware");

// Public Routes
router.get("/public", getPublicCertifications);

// Protected Admin Routes
router.use(protect, authorizeRoles("ADMIN", "SUPER_ADMIN"));

router.post("/", createCertification);
router.get("/", getAllCertifications);
router.get("/:id", getSingleCertification);
router.patch("/:id/order", updateCertificationOrder);
router.patch("/:id", updateCertification);
router.delete("/:id", deleteCertification);

module.exports = router;