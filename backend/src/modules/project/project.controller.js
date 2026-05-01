const Project = require("./project.model");

// CREATE PROJECT
exports.createProject = async (req, res) => {
  try {
    const data = req.body;

    const project = await Project.create(data);

    res.status(201).json({
      success: true,
      message: "Project created successfully",
      data: project,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create project",
      error: error.message,
    });
  }
};

// GET ALL PROJECTS (Admin)
exports.getAllProjects = async (req, res) => {
  try {
    const projects = await Project.find().sort({ order: 1 });

    res.json({
      success: true,
      data: projects,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch projects",
    });
  }
};

// GET PUBLIC PROJECTS (Only Visible)
exports.getPublicProjects = async (req, res) => {
  try {
    const projects = await Project.find({ isVisible: true }).sort({ order: 1 });

    res.json({
      success: true,
      data: projects,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch public projects",
    });
  }
};

// GET SINGLE PROJECT
exports.getSingleProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);

    res.json({
      success: true,
      data: project,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch project",
    });
  }
};

// UPDATE PROJECT
exports.updateProject = async (req, res) => {
  try {
    const project = await Project.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    res.json({
      success: true,
      message: "Project updated successfully",
      data: project,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update project",
    });
  }
};

// UPDATE PROJECT ORDER WITH SWAP
exports.updateProjectOrder = async (req, res) => {
  try {
    const { order } = req.body;

    const totalProjects = await Project.countDocuments();

    let newOrder = Number(order);

    if (!newOrder || newOrder < 1) {
      newOrder = 1;
    }

    if (newOrder > totalProjects) {
      newOrder = totalProjects;
    }

    const currentProject = await Project.findById(req.params.id);

    if (!currentProject) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    const oldOrder = currentProject.order;

    const targetProject = await Project.findOne({
      order: newOrder,
      _id: { $ne: currentProject._id },
    });

    currentProject.order = newOrder;
    await currentProject.save();

    if (targetProject) {
      targetProject.order = oldOrder;
      await targetProject.save();
    }

    const projects = await Project.find().sort({ order: 1 });

    res.json({
      success: true,
      message: "Project order updated successfully",
      data: projects,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update project order",
      error: error.message,
    });
  }
};

// DELETE PROJECT
exports.deleteProject = async (req, res) => {
  try {
    await Project.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Project deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete project",
    });
  }
};