const {
  uploadBufferToCloudinary,
} = require("../utils/cloudinaryUpload");

// Upload Project Image
exports.uploadProjectImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No file uploaded",
      });
    }

    const uploadedImage = await uploadBufferToCloudinary(
      req.file.buffer,
      "kafis-world/projects"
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

// Upload General Logo
exports.uploadLogoImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No logo uploaded",
      });
    }

    const uploadedImage = await uploadBufferToCloudinary(
      req.file.buffer,
      "kafis-world/logos"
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