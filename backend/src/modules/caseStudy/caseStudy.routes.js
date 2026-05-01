const express = require("express");
const {
  createCaseStudy,
  getAllCaseStudies,
  getPublicCaseStudies,
  getSingleCaseStudy,
  getPublicCaseStudyBySlug,
  updateCaseStudy,
  updateCaseStudyOrder,
  deleteCaseStudy,
} = require("./caseStudy.controller");

const router = express.Router();

router.post("/", createCaseStudy);

// PUBLIC CASE STUDIES
router.get("/public", getPublicCaseStudies);
router.get("/public/:slug", getPublicCaseStudyBySlug);

// ADMIN CASE STUDIES
router.get("/", getAllCaseStudies);

// ORDER UPDATE
router.patch("/:id/order", updateCaseStudyOrder);

router.get("/:id", getSingleCaseStudy);
router.patch("/:id", updateCaseStudy);
router.delete("/:id", deleteCaseStudy);

module.exports = router;