const express = require("express");
const multer = require("multer");

const {
  uploadProjectImage,
  uploadLogoImage,
  uploadHeroImage,
  uploadFaviconImage,
  uploadOgImage,
  deleteHeroImage,
  uploadExperienceLogo,
} = require("./upload.controller");

const router = express.Router();

const { protect, authorizeRoles } = require("../../middlewares/auth.middleware");

/* File Filter */
const fileFilter = (req, file, cb) => {
  const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/x-icon", "image/vnd.microsoft.icon"];

  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Only JPG, PNG, WEBP, ICO images are allowed"), false);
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

/* Favicon */
const uploadFavicon = multer({
  storage,
  fileFilter,
  limits: { fileSize: 100 * 1024 },
});

/* Default OG Image */
const uploadOg = multer({
  storage,
  fileFilter,
  limits: { fileSize: 1 * 1024 * 1024 },
});

/* Routes */
router.post("/project-image", uploadProject.single("image"), uploadProjectImage);
router.post("/experience-logo", protect, authorizeRoles("ADMIN", "SUPER_ADMIN"), uploadLogo.single("image"), uploadExperienceLogo);
router.post("/logo-image", uploadLogo.single("image"), uploadLogoImage);
router.post("/hero-image", uploadHero.single("image"), uploadHeroImage);
router.post("/favicon-image", uploadFavicon.single("image"), uploadFaviconImage);
router.post("/og-image", uploadOg.single("image"), uploadOgImage);
router.post("/hero-image/delete", deleteHeroImage);

module.exports = router;