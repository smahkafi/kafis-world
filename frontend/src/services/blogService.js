const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000/api";

/* ============================= */
/* PUBLIC BLOGS */
/* ============================= */
export const getPublicBlogs = async () => {
  try {
    const res = await fetch(`${BASE_URL}/blogs/public`);
    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Failed to fetch public blogs:", error);
    return { success: false, data: [] };
  }
};

/* ============================= */
/* ADMIN BLOGS */
/* ============================= */
export const getAllBlogs = async () => {
  try {
    const res = await fetch(`${BASE_URL}/blogs`);
    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Failed to fetch blogs:", error);
    return { success: false, data: [] };
  }
};

/* ============================= */
/* GET SINGLE BLOG (BY SLUG) */
/* ============================= */
export const getSingleBlog = async (slug) => {
  try {
    const res = await fetch(`${BASE_URL}/blogs/public/${slug}`);
    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Failed to fetch single blog:", error);
    return { success: false, data: null };
  }
};

/* ============================= */
/* CREATE BLOG */
/* ============================= */
export const createBlog = async (blogData) => {
  try {
    const res = await fetch(`${BASE_URL}/blogs`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(blogData),
    });

    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Failed to create blog:", error);
    return { success: false };
  }
};

/* ============================= */
/* UPDATE BLOG */
/* ============================= */
export const updateBlog = async (id, updateData) => {
  try {
    const res = await fetch(`${BASE_URL}/blogs/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updateData),
    });

    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Failed to update blog:", error);
    return { success: false };
  }
};

/* ============================= */
/* UPDATE BLOG ORDER */
/* ============================= */
export const updateBlogOrder = async (id, order) => {
  try {
    const res = await fetch(`${BASE_URL}/blogs/${id}/order`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ order }),
    });

    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Failed to update blog order:", error);
    return { success: false, data: [] };
  }
};

/* ============================= */
/* DELETE BLOG */
/* ============================= */
export const deleteBlog = async (id) => {
  try {
    const res = await fetch(`${BASE_URL}/blogs/${id}`, {
      method: "DELETE",
    });

    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Failed to delete blog:", error);
    return { success: false };
  }
};