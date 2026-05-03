const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const {
  uploadProjectImage,
  uploadLogoImage,
  uploadHeroImage,
  deleteHeroImage,
} = require("./upload.controller");

const router = express.Router();

/* Ensure directory exists */
const ensureDir = (dirPath) => {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
};

/* File Filter */
const fileFilter = (req, file, cb) => {
  const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Only JPG, PNG, WEBP images are allowed"), false);
  }
};

/* Project Image */
const projectStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = path.join(process.cwd(), "uploads/projects");
    ensureDir(dir);
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    const name = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, name + path.extname(file.originalname));
  },
});

const uploadProject = multer({
  storage: projectStorage,
  fileFilter,
  limits: { fileSize: 2 * 1024 * 1024 },
});

/* Logo */
const logoStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = path.join(process.cwd(), "uploads/logos");
    ensureDir(dir);
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    const name = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, name + path.extname(file.originalname));
  },
});

const uploadLogo = multer({
  storage: logoStorage,
  fileFilter,
  limits: { fileSize: 150 * 1024 },
});

/* Hero */
const heroStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = path.join(process.cwd(), "uploads/hero");
    ensureDir(dir);
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    const name = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, name + path.extname(file.originalname));
  },
});

const uploadHero = multer({
  storage: heroStorage,
  fileFilter,
  limits: { fileSize: 500 * 1024 },
});

/* Routes */
router.post("/project-image", uploadProject.single("image"), uploadProjectImage);
router.post("/logo-image", uploadLogo.single("image"), uploadLogoImage);
router.post("/hero-image", uploadHero.single("image"), uploadHeroImage);
router.post("/hero-image/delete", deleteHeroImage);

module.exports = router;