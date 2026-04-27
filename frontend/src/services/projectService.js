const BASE_URL = "http://localhost:5000/api";

// PUBLIC PROJECTS
export const getPublicProjects = async () => {
  try {
    const res = await fetch(`${BASE_URL}/projects/public`);
    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Failed to fetch public projects:", error);
    return { success: false, data: [] };
  }
};

// ADMIN PROJECTS
export const getAllProjects = async () => {
  try {
    const res = await fetch(`${BASE_URL}/projects`);
    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Failed to fetch projects:", error);
    return { success: false, data: [] };
  }
};

// UPDATE PROJECT
export const updateProject = async (id, updateData) => {
  try {
    const res = await fetch(`${BASE_URL}/projects/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updateData),
    });

    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Failed to update project:", error);
    return { success: false };
  }
};

// 🔥 ORDER UPDATE (IMPORTANT)
export const updateProjectOrder = async (id, order) => {
  try {
    const res = await fetch(`${BASE_URL}/projects/${id}/order`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ order }),
    });

    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Failed to update project order:", error);
    return { success: false, data: [] };
  }
};