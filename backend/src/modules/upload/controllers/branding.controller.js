const {
  uploadBufferToCloudinary,
  deleteCloudinaryFile,
} = require("../utils/cloudinaryUpload");

// Upload Hero Image
exports.uploadHeroImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No hero image uploaded",
      });
    }

    const uploadedImage = await uploadBufferToCloudinary(
      req.file.buffer,
      "kafis-world/hero"
    );

    const oldPath = req.body.oldPath;

    if (oldPath && oldPath.startsWith("http")) {
      await deleteCloudinaryFile(oldPath);
    }

    res.json({
      success: true,
      data: {
        path: uploadedImage.secure_url,
        fullUrl: uploadedImage.secure_url,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Upload Favicon Image
exports.uploadFaviconImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No favicon uploaded",
      });
    }

    const uploadedImage = await uploadBufferToCloudinary(
      req.file.buffer,
      "kafis-world/branding/favicon"
    );

    res.json({
      success: true,
      data: {
        path: uploadedImage.secure_url,
        fullUrl: uploadedImage.secure_url,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Upload OG Image
exports.uploadOgImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No OG image uploaded",
      });
    }

    const uploadedImage = await uploadBufferToCloudinary(
      req.file.buffer,
      "kafis-world/branding/og"
    );

    res.json({
      success: true,
      data: {
        path: uploadedImage.secure_url,
        fullUrl: uploadedImage.secure_url,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete Hero Image
exports.deleteHeroImage = async (req, res) => {
  try {
    const { oldPath } = req.body;

    if (oldPath && oldPath.startsWith("http")) {
      await deleteCloudinaryFile(oldPath);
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