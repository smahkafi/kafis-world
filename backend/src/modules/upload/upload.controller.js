const cloudinary = require("../../config/cloudinary");

const uploadBufferToCloudinary = (fileBuffer, folder) => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: "image",
      },
      (error, result) => {
        if (error) {
          reject(error);
          return;
        }

        resolve(result);
      }
    );

    uploadStream.end(fileBuffer);
  });
};

const getPublicIdFromCloudinaryUrl = (url) => {
  if (!url || typeof url !== "string") return null;

  const uploadIndex = url.indexOf("/upload/");
  if (uploadIndex === -1) return null;

  const afterUpload = url.slice(uploadIndex + "/upload/".length);
  const withoutVersion = afterUpload.replace(/^v\d+\//, "");
  const withoutExtension = withoutVersion.replace(/\.[^/.]+$/, "");

  return withoutExtension || null;
};

const deleteCloudinaryFile = async (fileUrl) => {
  const publicId = getPublicIdFromCloudinaryUrl(fileUrl);

  if (!publicId) return;

  await cloudinary.uploader.destroy(publicId, {
    resource_type: "image",
  });
};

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

exports.uploadHeroImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No hero image uploaded",
      });
    }

    const oldPath = req.body.oldPath;

    if (oldPath && oldPath.startsWith("http")) {
      await deleteCloudinaryFile(oldPath);
    }

    const uploadedImage = await uploadBufferToCloudinary(
      req.file.buffer,
      "kafis-world/hero"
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
