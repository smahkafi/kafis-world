const {
  uploadBufferToCloudinary,
} = require("../utils/cloudinaryUpload");

// Upload Experience Company Logo
exports.uploadExperienceLogo = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No experience logo uploaded",
      });
    }

    const uploadedImage = await uploadBufferToCloudinary(
      req.file.buffer,
      "kafis-world/experience"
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