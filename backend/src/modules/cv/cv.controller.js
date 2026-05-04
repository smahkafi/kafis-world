const fs = require("fs");
const path = require("path");
const CV = require("./cv.model");
const cloudinary = require("../../config/cloudinary");

exports.uploadCV = async (req, res) => {
  try {
    const { type } = req.body;

    const allowedTypes = [
      "TECH_SUPPORT",
      "BUSINESS_ANALYST",
      "PRODUCT_MANAGER",
      "WEB_DEVELOPER",
    ];

    if (!type || !allowedTypes.includes(type)) {
      return res.status(400).json({
        success: false,
        message: "Valid CV type is required",
      });
    }

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "PDF file is required",
      });
    }

    const existingCV = await CV.findOne({ type });

    // 🔥 Upload to Cloudinary (PDF = raw)
    const result = await cloudinary.uploader.upload(req.file.path, {
      resource_type: "raw",
      folder: "kafis-world/cv",
    });

    // 🔥 Delete local temp file
    if (fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }

    // 🔥 Delete old local file (if exists)
    if (existingCV && existingCV.fileUrl?.startsWith("/uploads")) {
      const oldFilePath = path.join(
        __dirname,
        "../../../uploads/cv",
        path.basename(existingCV.fileUrl)
      );

      if (fs.existsSync(oldFilePath)) {
        fs.unlinkSync(oldFilePath);
      }
    }

    const updatedCV = await CV.findOneAndUpdate(
      { type },
      {
        type,
        fileUrl: result.secure_url, // ✅ Cloudinary URL
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
      }
    );

    return res.status(200).json({
      success: true,
      message: "CV uploaded successfully",
      data: updatedCV,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Something went wrong while uploading CV",
    });
  }
};

exports.getAllCV = async (req, res) => {
  try {
    const data = await CV.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Something went wrong while fetching CVs",
    });
  }
};

exports.setFeaturedCV = async (req, res) => {
  try {
    const { id } = req.params;

    const selectedCV = await CV.findById(id);

    if (!selectedCV) {
      return res.status(404).json({
        success: false,
        message: "CV not found",
      });
    }

    await CV.updateMany({}, { isFeatured: false });

    selectedCV.isFeatured = true;
    await selectedCV.save();

    return res.status(200).json({
      success: true,
      message: "Featured CV updated successfully",
      data: selectedCV,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Something went wrong while featuring CV",
    });
  }
};

exports.getFeaturedCV = async (req, res) => {
  try {
    const cv = await CV.findOne({ isFeatured: true });

    return res.status(200).json({
      success: true,
      data: cv,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message:
        error.message || "Something went wrong while fetching featured CV",
    });
  }
};