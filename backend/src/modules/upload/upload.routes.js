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
  uploadEducationLogo,
  uploadAcademicProjectImage,
  uploadCertificateImage,
} = require("./upload.controller");

const router = express.Router();

const {
  protect,
  authorizeRoles,
} = require("../../middlewares/auth.middleware");

/* File Filter */
const fileFilter = (req, file, cb) => {
  const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/webp",
    "image/x-icon",
    "image/vnd.microsoft.icon",
  ];

  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(
      new Error("Only JPG, PNG, WEBP, ICO images are allowed"),
      false
    );
  }
};

/* Memory Storage */
const storage = multer.memoryStorage();

/* Upload Configurations */
const uploadProject = multer({
  storage,
  fileFilter,
  limits: { fileSize: 2 * 1024 * 1024 },
});

const uploadLogo = multer({
  storage,
  fileFilter,
  limits: { fileSize: 150 * 1024 },
});

const uploadHero = multer({
  storage,
  fileFilter,
  limits: { fileSize: 500 * 1024 },
});

const uploadFavicon = multer({
  storage,
  fileFilter,
  limits: { fileSize: 100 * 1024 },
});

const uploadOg = multer({
  storage,
  fileFilter,
  limits: { fileSize: 1 * 1024 * 1024 },
});

/* Existing Routes */
router.post(
  "/project-image",
  uploadProject.single("image"),
  uploadProjectImage
);

router.post(
  "/experience-logo",
  protect,
  authorizeRoles("ADMIN", "SUPER_ADMIN"),
  uploadLogo.single("image"),
  uploadExperienceLogo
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

router.post(
  "/favicon-image",
  uploadFavicon.single("image"),
  uploadFaviconImage
);

router.post(
  "/og-image",
  uploadOg.single("image"),
  uploadOgImage
);

router.post(
  "/hero-image/delete",
  deleteHeroImage
);

/* Education Upload Routes */
router.post(
  "/education-logo",
  protect,
  authorizeRoles("ADMIN", "SUPER_ADMIN"),
  uploadLogo.single("image"),
  uploadEducationLogo
);

router.post(
  "/academic-project-image",
  protect,
  authorizeRoles("ADMIN", "SUPER_ADMIN"),
  uploadProject.single("image"),
  uploadAcademicProjectImage
);

/* Certification Upload Route */
router.post(
  "/certificate-image",
  protect,
  authorizeRoles("ADMIN", "SUPER_ADMIN"),
  uploadProject.single("image"),
  uploadCertificateImage
);

module.exports = router;