const Certification = require("./certification.model");

// Create Certification
exports.createCertification = async (req, res, next) => {
  try {
    const certifications = await Certification.find().select("_id order");

    const certification = await Certification.create({
      ...req.body,
      order: certifications.length + 1,
    });

    res.status(201).json({
      success: true,
      message: "Certification created successfully",
      data: certification,
    });
  } catch (error) {
    next(error);
  }
};

// Get All Certifications (Admin)
exports.getAllCertifications = async (req, res, next) => {
  try {
    const certifications = await Certification.find().sort({
      order: 1,
      completionDate: -1,
    });

    res.status(200).json({
      success: true,
      data: certifications,
    });
  } catch (error) {
    next(error);
  }
};

// Get Public Certifications
exports.getPublicCertifications = async (req, res, next) => {
  try {
    const certifications = await Certification.find({
      isVisible: true,
    }).sort({
      order: 1,
      completionDate: -1,
    });

    res.status(200).json({
      success: true,
      data: certifications,
    });
  } catch (error) {
    next(error);
  }
};

// Get Single Certification
exports.getSingleCertification = async (req, res, next) => {
  try {
    const certification = await Certification.findById(req.params.id);

    if (!certification) {
      return res.status(404).json({
        success: false,
        message: "Certification not found",
      });
    }

    res.status(200).json({
      success: true,
      data: certification,
    });
  } catch (error) {
    next(error);
  }
};

// Update Certification
exports.updateCertification = async (req, res, next) => {
  try {
    const { order, ...updateData } = req.body;

    const certification = await Certification.findByIdAndUpdate(
      req.params.id,
      updateData,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!certification) {
      return res.status(404).json({
        success: false,
        message: "Certification not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Certification updated successfully",
      data: certification,
    });
  } catch (error) {
    next(error);
  }
};

// Delete Certification and Reorder Remaining Records
exports.deleteCertification = async (req, res, next) => {
  try {
    const certification = await Certification.findById(req.params.id);

    if (!certification) {
      return res.status(404).json({
        success: false,
        message: "Certification not found",
      });
    }

    await Certification.deleteOne({ _id: certification._id });

    const remaining = await Certification.find().sort({
      order: 1,
      completionDate: -1,
      _id: 1,
    });

    await Promise.all(
      remaining.map((item, index) =>
        Certification.updateOne(
          { _id: item._id },
          { $set: { order: index + 1 } }
        )
      )
    );

    res.status(200).json({
      success: true,
      message: "Certification deleted and order updated successfully",
    });
  } catch (error) {
    next(error);
  }
};

// Update Certification Order
exports.updateCertificationOrder = async (req, res, next) => {
  try {
    const newOrder = Number(req.body.order);

    if (!Number.isInteger(newOrder) || newOrder < 1) {
      return res.status(400).json({
        success: false,
        message: "Invalid display order",
      });
    }

    const certifications = await Certification.find().sort({
      order: 1,
      completionDate: -1,
      _id: 1,
    });

    const currentIndex = certifications.findIndex(
      (item) => item._id.toString() === req.params.id
    );

    if (currentIndex === -1) {
      return res.status(404).json({
        success: false,
        message: "Certification not found",
      });
    }

    const targetIndex = Math.min(
      newOrder - 1,
      certifications.length - 1
    );

    const [selectedCertification] = certifications.splice(currentIndex, 1);

    certifications.splice(targetIndex, 0, selectedCertification);

    await Promise.all(
      certifications.map((item, index) =>
        Certification.updateOne(
          { _id: item._id },
          { $set: { order: index + 1 } }
        )
      )
    );

    const updatedCertification = await Certification.findById(req.params.id);

    res.status(200).json({
      success: true,
      message: "Certification order updated successfully",
      data: updatedCertification,
    });
  } catch (error) {
    next(error);
  }
};