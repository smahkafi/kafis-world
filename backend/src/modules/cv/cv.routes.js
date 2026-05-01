const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const {
  uploadCV,
  getAllCV,
  setFeaturedCV,
  getFeaturedCV,
} = require("./cv.controller");

const router = express.Router();

const cvUploadDir = path.join(__dirname, "../../../uploads/cv");

if (!fs.existsSync(cvUploadDir)) {
  fs.mkdirSync(cvUploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, cvUploadDir);
  },
  filename: (req, file, cb) => {
    const safeFileName = file.originalname.replace(/\s+/g, "-").toLowerCase();
    cb(null, `${Date.now()}-${safeFileName}`);
  },
});

const fileFilter = (req, file, cb) => {
  if (file.mimetype === "application/pdf") {
    cb(null, true);
  } else {
    cb(new Error("Only PDF files are allowed"), false);
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 2 * 1024 * 1024,
  },
});

router.get("/", getAllCV);
router.get("/featured", getFeaturedCV);
router.post("/upload", upload.single("file"), uploadCV);
router.patch("/feature/:id", setFeaturedCV);

module.exports = router;