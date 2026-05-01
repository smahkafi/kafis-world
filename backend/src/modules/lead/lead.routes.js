const express = require("express");

const {
  createLead,
  getAllLeads,
  deleteLead,
} = require("./lead.controller");

const { protect, authorizeRoles } = require("../../middlewares/auth.middleware");

const router = express.Router();

// Public contact form submit
router.post("/", createLead);

// Admin lead list
router.get("/", protect, authorizeRoles("ADMIN", "SUPER_ADMIN"), getAllLeads);

// Admin delete lead
router.delete("/:id", protect, authorizeRoles("ADMIN", "SUPER_ADMIN"), deleteLead);

module.exports = router;