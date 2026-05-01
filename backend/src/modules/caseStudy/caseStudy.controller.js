const CaseStudy = require("./caseStudy.model");

// CREATE CASE STUDY
exports.createCaseStudy = async (req, res) => {
  try {
    const caseStudy = await CaseStudy.create(req.body);

    res.status(201).json({
      success: true,
      message: "Case study created successfully",
      data: caseStudy,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create case study",
      error: error.message,
    });
  }
};

// GET ALL CASE STUDIES (Admin)
exports.getAllCaseStudies = async (req, res) => {
  try {
    const caseStudies = await CaseStudy.find().sort({ order: 1 });

    res.json({
      success: true,
      data: caseStudies,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch case studies",
    });
  }
};

// GET PUBLIC CASE STUDIES
exports.getPublicCaseStudies = async (req, res) => {
  try {
    const caseStudies = await CaseStudy.find({ isVisible: true }).sort({
      order: 1,
    });

    res.json({
      success: true,
      data: caseStudies,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch public case studies",
    });
  }
};

// GET SINGLE CASE STUDY
exports.getSingleCaseStudy = async (req, res) => {
  try {
    const caseStudy = await CaseStudy.findById(req.params.id);

    if (!caseStudy) {
      return res.status(404).json({
        success: false,
        message: "Case study not found",
      });
    }

    res.json({
      success: true,
      data: caseStudy,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch case study",
    });
  }
};

// GET SINGLE PUBLIC CASE STUDY BY SLUG
exports.getPublicCaseStudyBySlug = async (req, res) => {
  try {
    const caseStudy = await CaseStudy.findOne({
      slug: req.params.slug,
      isVisible: true,
    });

    if (!caseStudy) {
      return res.status(404).json({
        success: false,
        message: "Case study not found",
      });
    }

    res.json({
      success: true,
      data: caseStudy,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch public case study",
    });
  }
};

// UPDATE CASE STUDY
exports.updateCaseStudy = async (req, res) => {
  try {
    const caseStudy = await CaseStudy.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
      }
    );

    if (!caseStudy) {
      return res.status(404).json({
        success: false,
        message: "Case study not found",
      });
    }

    res.json({
      success: true,
      message: "Case study updated successfully",
      data: caseStudy,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update case study",
    });
  }
};

// UPDATE CASE STUDY ORDER WITH SWAP
exports.updateCaseStudyOrder = async (req, res) => {
  try {
    const { order } = req.body;

    const totalCaseStudies = await CaseStudy.countDocuments();

    let newOrder = Number(order);

    if (!newOrder || newOrder < 1) {
      newOrder = 1;
    }

    if (newOrder > totalCaseStudies) {
      newOrder = totalCaseStudies;
    }

    const currentCaseStudy = await CaseStudy.findById(req.params.id);

    if (!currentCaseStudy) {
      return res.status(404).json({
        success: false,
        message: "Case study not found",
      });
    }

    const oldOrder = currentCaseStudy.order;

    const targetCaseStudy = await CaseStudy.findOne({
      order: newOrder,
      _id: { $ne: currentCaseStudy._id },
    });

    currentCaseStudy.order = newOrder;
    await currentCaseStudy.save();

    if (targetCaseStudy) {
      targetCaseStudy.order = oldOrder;
      await targetCaseStudy.save();
    }

    const caseStudies = await CaseStudy.find().sort({ order: 1 });

    res.json({
      success: true,
      message: "Case study order updated successfully",
      data: caseStudies,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update case study order",
      error: error.message,
    });
  }
};

// DELETE CASE STUDY
exports.deleteCaseStudy = async (req, res) => {
  try {
    const caseStudy = await CaseStudy.findByIdAndDelete(req.params.id);

    if (!caseStudy) {
      return res.status(404).json({
        success: false,
        message: "Case study not found",
      });
    }

    res.json({
      success: true,
      message: "Case study deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete case study",
    });
  }
};