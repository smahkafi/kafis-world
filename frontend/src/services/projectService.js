const RAW_API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000";

const BASE_URL = RAW_API_BASE_URL.replace(/\/$/, "").endsWith("/api")
  ? RAW_API_BASE_URL.replace(/\/$/, "")
  : `${RAW_API_BASE_URL.replace(/\/$/, "")}/api`;

export const getPublicProjects = async () => {
  try {
    const res = await fetch(`${BASE_URL}/projects/public`);
    return await res.json();
  } catch (error) {
    console.error("Failed to fetch public projects:", error);
    return { success: false, data: [] };
  }
};

export const getAllProjects = async () => {
  try {
    const res = await fetch(`${BASE_URL}/projects`);
    return await res.json();
  } catch (error) {
    console.error("Failed to fetch projects:", error);
    return { success: false, data: [] };
  }
};

export const getSingleProject = async (id) => {
  try {
    const res = await fetch(`${BASE_URL}/projects/${id}`);
    return await res.json();
  } catch (error) {
    console.error("Failed to fetch single project:", error);
    return { success: false, data: null };
  }
};

export const createProject = async (projectData) => {
  try {
    const res = await fetch(`${BASE_URL}/projects`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(projectData),
    });
    return await res.json();
  } catch (error) {
    console.error("Failed to create project:", error);
    return { success: false };
  }
};

export const updateProject = async (id, updateData) => {
  try {
    const res = await fetch(`${BASE_URL}/projects/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updateData),
    });
    return await res.json();
  } catch (error) {
    console.error("Failed to update project:", error);
    return { success: false };
  }
};

export const updateProjectOrder = async (id, order) => {
  try {
    const res = await fetch(`${BASE_URL}/projects/${id}/order`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ order }),
    });
    return await res.json();
  } catch (error) {
    console.error("Failed to update project order:", error);
    return { success: false, data: [] };
  }
};

export const deleteProject = async (id) => {
  try {
    const res = await fetch(`${BASE_URL}/projects/${id}`, {
      method: "DELETE",
    });
    return await res.json();
  } catch (error) {
    console.error("Failed to delete project:", error);
    return { success: false };
  }
};