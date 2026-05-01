const express = require("express");
const multer = require("multer");
const path = require("path");

const {
  uploadProjectImage,
  uploadLogoImage,
  uploadHeroImage,
  deleteHeroImage,
} = require("./upload.controller");

const router = express.Router();

/* ============================= */
/* File Filter */
/* ============================= */

const fileFilter = (req, file, cb) => {
  const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Only JPG, PNG, WEBP images are allowed"), false);
  }
};

/* ============================= */
/* Project Image Upload Config */
/* ============================= */

const projectStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/projects");
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, uniqueName + ext);
  },
});

const uploadProject = multer({
  storage: projectStorage,
  fileFilter,
  limits: {
    fileSize: 2 * 1024 * 1024,
  },
});

/* ============================= */
/* Logo Image Upload Config */
/* ============================= */

const logoStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/logos");
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, uniqueName + ext);
  },
});

const uploadLogo = multer({
  storage: logoStorage,
  fileFilter,
  limits: {
    fileSize: 150 * 1024,
  },
});

/* ============================= */
/* Hero Image Upload Config */
/* ============================= */

const heroStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/hero");
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, uniqueName + ext);
  },
});

const uploadHero = multer({
  storage: heroStorage,
  fileFilter,
  limits: {
    fileSize: 500 * 1024,
  },
});

/* ============================= */
/* Routes */
/* ============================= */

router.post(
  "/project-image",
  uploadProject.single("image"),
  uploadProjectImage
);

router.post(
  "/logo-image",
  uploadLogo.single("image"),
  uploadLogoImage
);

router.post(
  "/hero-image",
  uploadHero.single("image"),
  uploadHeroImage
);

router.post("/hero-image/delete", deleteHeroImage);

module.exports = router;