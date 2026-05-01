const Blog = require("./blog.model");
const sendResponse = require("../../utils/apiResponse");

/* Generate Slug */
const generateSlug = (title) => {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-");
};

/* CREATE BLOG */
exports.createBlog = async (req, res) => {
  try {
    const {
      title,
      category,
      image,
      excerpt,
      sections,
      featured,
      order,
      isVisible,
      publishDate,
    } = req.body;

    if (!title || !category || !excerpt) {
      return sendResponse(
        res,
        400,
        "Title, category and excerpt are required"
      );
    }

    const slug = generateSlug(title);

    const existingBlog = await Blog.findOne({ slug });

    if (existingBlog) {
      return sendResponse(res, 400, "Blog with this title already exists");
    }

    const blog = await Blog.create({
      title,
      slug,
      category,
      image,
      excerpt,
      sections,
      featured,
      order,
      isVisible,
      publishDate,
    });

    return sendResponse(res, 201, "Blog created successfully", blog);
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to create blog",
      error: error.message,
    });
  }
};

/* GET ALL BLOGS - ADMIN */
exports.getBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ order: 1, createdAt: -1 });

    return sendResponse(res, 200, "Blogs fetched successfully", blogs);
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch blogs",
      error: error.message,
    });
  }
};

/* GET PUBLIC BLOGS */
exports.getPublicBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find({ isVisible: true }).sort({
      order: 1,
      publishDate: -1,
    });

    return sendResponse(res, 200, "Public blogs fetched successfully", blogs);
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch public blogs",
      error: error.message,
    });
  }
};

/* GET PUBLIC BLOG BY SLUG */
exports.getBlogBySlug = async (req, res) => {
  try {
    const { slug } = req.params;

    const blog = await Blog.findOne({
      slug,
      isVisible: true,
    });

    if (!blog) {
      return sendResponse(res, 404, "Blog not found");
    }

    return sendResponse(res, 200, "Blog fetched successfully", blog);
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch blog",
      error: error.message,
    });
  }
};

/* UPDATE BLOG */
exports.updateBlog = async (req, res) => {
  try {
    const { id } = req.params;

    const existingBlog = await Blog.findById(id);

    if (!existingBlog) {
      return sendResponse(res, 404, "Blog not found");
    }

    const updateData = { ...req.body };

    if (updateData.title) {
      updateData.slug = generateSlug(updateData.title);
    }

    const blog = await Blog.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });

    return sendResponse(res, 200, "Blog updated successfully", blog);
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to update blog",
      error: error.message,
    });
  }
};

/* 🔥 UPDATE BLOG ORDER (NEW) */
exports.updateBlogOrder = async (req, res) => {
  try {
    const { id } = req.params;
    let { order } = req.body;

    order = Number(order);

    if (!order || order < 1) {
      return sendResponse(res, 400, "Invalid order value");
    }

    const blogs = await Blog.find().sort({ order: 1 });

    const targetBlog = await Blog.findById(id);
    if (!targetBlog) {
      return sendResponse(res, 404, "Blog not found");
    }

    const totalBlogs = blogs.length;

    if (order > totalBlogs) order = totalBlogs;

    const oldOrder = targetBlog.order || 1;

    if (order === oldOrder) {
      return sendResponse(res, 200, "No change", blogs);
    }

    if (order > oldOrder) {
      await Blog.updateMany(
        { order: { $gt: oldOrder, $lte: order } },
        { $inc: { order: -1 } }
      );
    } else {
      await Blog.updateMany(
        { order: { $gte: order, $lt: oldOrder } },
        { $inc: { order: 1 } }
      );
    }

    targetBlog.order = order;
    await targetBlog.save();

    const updatedBlogs = await Blog.find().sort({ order: 1 });

    return sendResponse(
      res,
      200,
      "Blog order updated successfully",
      updatedBlogs
    );
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to update blog order",
      error: error.message,
    });
  }
};

/* DELETE BLOG */
exports.deleteBlog = async (req, res) => {
  try {
    const { id } = req.params;

    const blog = await Blog.findByIdAndDelete(id);

    if (!blog) {
      return sendResponse(res, 404, "Blog not found");
    }

    return sendResponse(res, 200, "Blog deleted successfully");
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to delete blog",
      error: error.message,
    });
  }
};