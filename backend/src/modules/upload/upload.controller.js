const fs = require("fs");
const path = require("path");

const deleteLocalFile = (filePath) => {
  if (!filePath) return;

  if (!filePath.startsWith("/uploads/")) return;

  const fullPath = path.join(process.cwd(), filePath);

  if (fs.existsSync(fullPath)) {
    fs.unlinkSync(fullPath);
  }
};

const getFullUrl = (req, filePath) => {
  return `${req.protocol}://${req.get("host")}${filePath}`;
};

exports.uploadProjectImage = (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No file uploaded",
      });
    }

    const filePath = `/uploads/projects/${req.file.filename}`;

    res.json({
      success: true,
      message: "Image uploaded successfully",
      data: {
        path: filePath,
        fullUrl: getFullUrl(req, filePath),
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Image upload failed",
      error: error.message,
    });
  }
};

exports.uploadLogoImage = (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No logo uploaded",
      });
    }

    const filePath = `/uploads/logos/${req.file.filename}`;

    res.json({
      success: true,
      message: "Logo uploaded successfully",
      data: {
        path: filePath,
        fullUrl: getFullUrl(req, filePath),
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Logo upload failed",
      error: error.message,
    });
  }
};

exports.uploadHeroImage = (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No hero image uploaded",
      });
    }

    const oldPath = req.body.oldPath;

    if (oldPath && oldPath.startsWith("/uploads/hero/")) {
      deleteLocalFile(oldPath);
    }

    const filePath = `/uploads/hero/${req.file.filename}`;

    res.json({
      success: true,
      message: "Hero image uploaded successfully",
      data: {
        path: filePath,
        fullUrl: getFullUrl(req, filePath),
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Hero image upload failed",
      error: error.message,
    });
  }
};

exports.deleteHeroImage = (req, res) => {
  try {
    const { oldPath } = req.body;

    if (oldPath && oldPath.startsWith("/uploads/hero/")) {
      deleteLocalFile(oldPath);
    }

    res.json({
      success: true,
      message: "Old hero image deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Hero image delete failed",
      error: error.message,
    });
  }
};