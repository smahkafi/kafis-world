const express = require("express");
const multer = require("multer");

const {
  uploadProjectImage,
  uploadLogoImage,
  uploadHeroImage,
  deleteHeroImage,
} = require("./upload.controller");

const router = express.Router();

/* File Filter */
const fileFilter = (req, file, cb) => {
  const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Only JPG, PNG, WEBP images are allowed"), false);
  }
};

/* Memory Storage for Cloudinary */
const storage = multer.memoryStorage();

/* Project Image */
const uploadProject = multer({
  storage,
  fileFilter,
  limits: { fileSize: 2 * 1024 * 1024 },
});

/* Logo */
const uploadLogo = multer({
  storage,
  fileFilter,
  limits: { fileSize: 150 * 1024 },
});

/* Hero */
const uploadHero = multer({
  storage,
  fileFilter,
  limits: { fileSize: 500 * 1024 },
});

/* Routes */
router.post("/project-image", uploadProject.single("image"), uploadProjectImage);
router.post("/logo-image", uploadLogo.single("image"), uploadLogoImage);
router.post("/hero-image", uploadHero.single("image"), uploadHeroImage);
router.post("/hero-image/delete", deleteHeroImage);

module.exports = router;