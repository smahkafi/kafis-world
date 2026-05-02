const RAW_API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000";

const BASE_URL = RAW_API_BASE_URL.replace(/\/$/, "").endsWith("/api")
  ? RAW_API_BASE_URL.replace(/\/$/, "")
  : `${RAW_API_BASE_URL.replace(/\/$/, "")}/api`;

export const getPublicBlogs = async () => {
  try {
    const res = await fetch(`${BASE_URL}/blogs/public`);
    return await res.json();
  } catch (error) {
    console.error("Failed to fetch public blogs:", error);
    return { success: false, data: [] };
  }
};

export const getAllBlogs = async () => {
  try {
    const res = await fetch(`${BASE_URL}/blogs`);
    return await res.json();
  } catch (error) {
    console.error("Failed to fetch blogs:", error);
    return { success: false, data: [] };
  }
};

export const getSingleBlog = async (slug) => {
  try {
    const res = await fetch(`${BASE_URL}/blogs/public/${slug}`);
    return await res.json();
  } catch (error) {
    console.error("Failed to fetch single blog:", error);
    return { success: false, data: null };
  }
};

export const createBlog = async (blogData) => {
  try {
    const res = await fetch(`${BASE_URL}/blogs`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(blogData),
    });
    return await res.json();
  } catch (error) {
    console.error("Failed to create blog:", error);
    return { success: false };
  }
};

export const updateBlog = async (id, updateData) => {
  try {
    const res = await fetch(`${BASE_URL}/blogs/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updateData),
    });
    return await res.json();
  } catch (error) {
    console.error("Failed to update blog:", error);
    return { success: false };
  }
};

export const updateBlogOrder = async (id, order) => {
  try {
    const res = await fetch(`${BASE_URL}/blogs/${id}/order`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ order }),
    });
    return await res.json();
  } catch (error) {
    console.error("Failed to update blog order:", error);
    return { success: false, data: [] };
  }
};

export const deleteBlog = async (id) => {
  try {
    const res = await fetch(`${BASE_URL}/blogs/${id}`, {
      method: "DELETE",
    });
    return await res.json();
  } catch (error) {
    console.error("Failed to delete blog:", error);
    return { success: false };
  }
};