const fs = require("fs");
const path = require("path");

const ensureDir = (dirPath) => {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
};

const deleteLocalFile = (filePath) => {
  if (!filePath || !filePath.startsWith("/uploads/")) return;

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
    const dir = path.join(process.cwd(), "uploads/projects");
    ensureDir(dir);

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No file uploaded",
      });
    }

    const filePath = `/uploads/projects/${req.file.filename}`;

    res.json({
      success: true,
      data: {
        path: filePath,
        fullUrl: getFullUrl(req, filePath),
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.uploadLogoImage = (req, res) => {
  try {
    const dir = path.join(process.cwd(), "uploads/logos");
    ensureDir(dir);

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No logo uploaded",
      });
    }

    const filePath = `/uploads/logos/${req.file.filename}`;

    res.json({
      success: true,
      data: {
        path: filePath,
        fullUrl: getFullUrl(req, filePath),
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.uploadHeroImage = (req, res) => {
  try {
    const dir = path.join(process.cwd(), "uploads/hero");
    ensureDir(dir);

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
      data: {
        path: filePath,
        fullUrl: getFullUrl(req, filePath),
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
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
      message: "Deleted",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};