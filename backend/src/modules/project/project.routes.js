const express = require("express");
const {
  createProject,
  getAllProjects,
  getPublicProjects,
  getSingleProject,
  updateProject,
  updateProjectOrder,
  deleteProject,
} = require("./project.controller");

const router = express.Router();

router.post("/", createProject);

// PUBLIC PROJECTS
router.get("/public", getPublicProjects);

// ADMIN PROJECTS
router.get("/", getAllProjects);

// ORDER UPDATE
router.patch("/:id/order", updateProjectOrder);

router.get("/:id", getSingleProject);
router.patch("/:id", updateProject);
router.delete("/:id", deleteProject);

module.exports = router;