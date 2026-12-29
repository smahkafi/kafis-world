const Education = require("./education.model");

// Create Education
exports.createEducation = async (req, res, next) => {
  try {
    const educations = await Education.find().select("_id order");

    const education = await Education.create({
      ...req.body,
      order: educations.length + 1,
    });

    res.status(201).json({
      success: true,
      message: "Education created successfully",
      data: education,
    });
  } catch (error) {
    next(error);
  }
};

// Get All Educations (Admin)
exports.getAllEducations = async (req, res, next) => {
  try {
    const educations = await Education.find().sort({
      order: 1,
      startDate: -1,
    });

    res.status(200).json({
      success: true,
      data: educations,
    });
  } catch (error) {
    next(error);
  }
};

// Get Public Educations
exports.getPublicEducations = async (req, res, next) => {
  try {
    const educations = await Education.find({
      isVisible: true,
    }).sort({
      order: 1,
      startDate: -1,
    });

    res.status(200).json({
      success: true,
      data: educations,
    });
  } catch (error) {
    next(error);
  }
};

// Get Single Education
exports.getSingleEducation = async (req, res, next) => {
  try {
    const education = await Education.findById(req.params.id);

    if (!education) {
      return res.status(404).json({
        success: false,
        message: "Education not found",
      });
    }

    res.status(200).json({
      success: true,
      data: education,
    });
  } catch (error) {
    next(error);
  }
};

// Update Education
exports.updateEducation = async (req, res, next) => {
  try {
    const { order, ...updateData } = req.body;

    const education = await Education.findByIdAndUpdate(
      req.params.id,
      updateData,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!education) {
      return res.status(404).json({
        success: false,
        message: "Education not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Education updated successfully",
      data: education,
    });
  } catch (error) {
    next(error);
  }
};

// Delete Education and Reorder Remaining Records
exports.deleteEducation = async (req, res, next) => {
  try {
    const education = await Education.findById(req.params.id);

    if (!education) {
      return res.status(404).json({
        success: false,
        message: "Education not found",
      });
    }

    await Education.deleteOne({ _id: education._id });

    const remaining = await Education.find().sort({
      order: 1,
      startDate: -1,
      _id: 1,
    });

    await Promise.all(
      remaining.map((item, index) =>
        Education.updateOne(
          { _id: item._id },
          { $set: { order: index + 1 } }
        )
      )
    );

    res.status(200).json({
      success: true,
      message: "Education deleted and order updated successfully",
    });
  } catch (error) {
    next(error);
  }
};

// Update Education Order
exports.updateEducationOrder = async (req, res, next) => {
  try {
    const newOrder = Number(req.body.order);

    if (!Number.isInteger(newOrder) || newOrder < 1) {
      return res.status(400).json({
        success: false,
        message: "Invalid display order",
      });
    }

    const educations = await Education.find().sort({
      order: 1,
      startDate: -1,
      _id: 1,
    });

    const currentIndex = educations.findIndex(
      (item) => item._id.toString() === req.params.id
    );

    if (currentIndex === -1) {
      return res.status(404).json({
        success: false,
        message: "Education not found",
      });
    }

    const targetIndex = Math.min(
      newOrder - 1,
      educations.length - 1
    );

    const [selectedEducation] = educations.splice(currentIndex, 1);

    educations.splice(targetIndex, 0, selectedEducation);

    await Promise.all(
      educations.map((item, index) =>
        Education.updateOne(
          { _id: item._id },
          { $set: { order: index + 1 } }
        )
      )
    );

    const updatedEducation = await Education.findById(req.params.id);

    res.status(200).json({
      success: true,
      message: "Education order updated successfully",
      data: updatedEducation,
    });
  } catch (error) {
    next(error);
  }
};