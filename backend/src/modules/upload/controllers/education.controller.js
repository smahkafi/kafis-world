const {
  uploadBufferToCloudinary,
} = require("../utils/cloudinaryUpload");

// Upload Education Institution Logo
exports.uploadEducationLogo = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No education logo uploaded",
      });
    }

    const uploadedImage = await uploadBufferToCloudinary(
      req.file.buffer,
      "kafis-world/education"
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

// Upload Academic Project Image
exports.uploadAcademicProjectImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No academic project image uploaded",
      });
    }

    const uploadedImage = await uploadBufferToCloudinary(
      req.file.buffer,
      "kafis-world/education/projects"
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

// Upload Certificate Image
exports.uploadCertificateImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No certificate image uploaded",
      });
    }

    const uploadedImage = await uploadBufferToCloudinary(
      req.file.buffer,
      "kafis-world/certifications"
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