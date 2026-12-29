
const Experience = require("./experience.model");

// Create Experience
exports.createExperience = async (req, res, next) => {
  try {
    const experiences = await Experience.find().select("_id order");

    const experience = await Experience.create({
      ...req.body,
      order: experiences.length + 1,
    });

    res.status(201).json({
      success: true,
      message: "Experience created successfully",
      data: experience,
    });
  } catch (error) {
    next(error);
  }
};

// Get All Experiences (Admin)
exports.getAllExperiences = async (req, res, next) => {
  try {
    const experiences = await Experience.find().sort({
      order: 1,
      startDate: -1,
    });

    res.status(200).json({
      success: true,
      data: experiences,
    });
  } catch (error) {
    next(error);
  }
};

// Get Public Experiences
exports.getPublicExperiences = async (req, res, next) => {
  try {
    const experiences = await Experience.find({
      isVisible: true,
    }).sort({
      order: 1,
      startDate: -1,
    });

    res.status(200).json({
      success: true,
      data: experiences,
    });
  } catch (error) {
    next(error);
  }
};

// Get Single Experience
exports.getSingleExperience = async (req, res, next) => {
  try {
    const experience = await Experience.findById(req.params.id);

    if (!experience) {
      return res.status(404).json({
        success: false,
        message: "Experience not found",
      });
    }

    res.status(200).json({
      success: true,
      data: experience,
    });
  } catch (error) {
    next(error);
  }
};

// Update Experience
exports.updateExperience = async (req, res, next) => {
  try {
    // Prevent ordinary edit requests from changing display order.
    const { order, ...updateData } = req.body;

    const experience = await Experience.findByIdAndUpdate(
      req.params.id,
      updateData,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!experience) {
      return res.status(404).json({
        success: false,
        message: "Experience not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Experience updated successfully",
      data: experience,
    });
  } catch (error) {
    next(error);
  }
};

// Delete Experience and Reorder Remaining Records
exports.deleteExperience = async (req, res, next) => {
  try {
    const experience = await Experience.findById(req.params.id);

    if (!experience) {
      return res.status(404).json({
        success: false,
        message: "Experience not found",
      });
    }

    await Experience.deleteOne({ _id: experience._id });

    const remaining = await Experience.find().sort({
      order: 1,
      startDate: -1,
      _id: 1,
    });

    await Promise.all(
      remaining.map((item, index) =>
        Experience.updateOne(
          { _id: item._id },
          { $set: { order: index + 1 } }
        )
      )
    );

    res.status(200).json({
      success: true,
      message: "Experience deleted and order updated successfully",
    });
  } catch (error) {
    next(error);
  }
};

// Update Experience Order and Automatically Reorder Others
exports.updateExperienceOrder = async (req, res, next) => {
  try {
    const newOrder = Number(req.body.order);

    if (!Number.isInteger(newOrder) || newOrder < 1) {
      return res.status(400).json({
        success: false,
        message: "Invalid display order",
      });
    }

    const experiences = await Experience.find().sort({
      order: 1,
      startDate: -1,
      _id: 1,
    });

    const currentIndex = experiences.findIndex(
      (item) => item._id.toString() === req.params.id
    );

    if (currentIndex === -1) {
      return res.status(404).json({
        success: false,
        message: "Experience not found",
      });
    }

    const targetIndex = Math.min(
      newOrder - 1,
      experiences.length - 1
    );

    const [selectedExperience] = experiences.splice(currentIndex, 1);

    experiences.splice(targetIndex, 0, selectedExperience);

    await Promise.all(
      experiences.map((item, index) =>
        Experience.updateOne(
          { _id: item._id },
          { $set: { order: index + 1 } }
        )
      )
    );

    const updatedExperience = await Experience.findById(req.params.id);

    res.status(200).json({
      success: true,
      message: "Experience order updated successfully",
      data: updatedExperience,
    });
  } catch (error) {
    next(error);
  }
};
