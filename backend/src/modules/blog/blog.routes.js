const express = require("express");

const {
  createBlog,
  getBlogs,
  getPublicBlogs,
  getBlogBySlug,
  updateBlog,
  deleteBlog,
  updateBlogOrder, // 🔥 new
} = require("./blog.controller");

const router = express.Router();

/* Public */
router.get("/public", getPublicBlogs);
router.get("/public/:slug", getBlogBySlug);

/* Admin */
router.post("/", createBlog);
router.get("/", getBlogs);

router.patch("/:id/order", updateBlogOrder); // 🔥 new
router.patch("/:id", updateBlog);

router.delete("/:id", deleteBlog);

module.exports = router;