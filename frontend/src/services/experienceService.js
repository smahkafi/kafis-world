import { API_BASE_URL } from "./settingsService";

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");

  return {
    Authorization: `Bearer ${token}`,
  };
};

// Get Public Experiences
export const getPublicExperiences = async () => {
  try {
    const res = await fetch(`${API_BASE_URL}/experiences/public`, {
      cache: "no-store",
    });

    return await res.json();
  } catch (error) {
    console.error("Failed to fetch public experiences:", error);
    return { success: false, data: [] };
  }
};

// Get All Experiences (Admin)
export const getAllExperiences = async () => {
  try {
    const res = await fetch(`${API_BASE_URL}/experiences`, {
      headers: getAuthHeaders(),
      cache: "no-store",
    });

    return await res.json();
  } catch (error) {
    console.error("Failed to fetch experiences:", error);
    return { success: false, data: [] };
  }
};

// Get Single Experience
export const getSingleExperience = async (id) => {
  try {
    const res = await fetch(`${API_BASE_URL}/experiences/${id}`, {
      headers: getAuthHeaders(),
    });

    return await res.json();
  } catch (error) {
    console.error("Failed to fetch single experience:", error);
    return { success: false, data: null };
  }
};

// Create Experience
export const createExperience = async (experienceData) => {
  try {
    const res = await fetch(`${API_BASE_URL}/experiences`, {
      method: "POST",
      headers: {
        ...getAuthHeaders(),
        "Content-Type": "application/json",
      },
      body: JSON.stringify(experienceData),
    });

    return await res.json();
  } catch (error) {
    console.error("Failed to create experience:", error);
    return { success: false, message: error.message };
  }
};

// Update Experience
export const updateExperience = async (id, updateData) => {
  try {
    const res = await fetch(`${API_BASE_URL}/experiences/${id}`, {
      method: "PATCH",
      headers: {
        ...getAuthHeaders(),
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updateData),
    });

    return await res.json();
  } catch (error) {
    console.error("Failed to update experience:", error);
    return { success: false, message: error.message };
  }
};

// Update Experience Order
export const updateExperienceOrder = async (id, order) => {
  try {
    const res = await fetch(`${API_BASE_URL}/experiences/${id}/order`, {
      method: "PATCH",
      headers: {
        ...getAuthHeaders(),
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ order }),
    });

    return await res.json();
  } catch (error) {
    console.error("Failed to update experience order:", error);
    return { success: false, message: error.message };
  }
};

// Delete Experience
export const deleteExperience = async (id) => {
  try {
    const res = await fetch(`${API_BASE_URL}/experiences/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(),
    });

    return await res.json();
  } catch (error) {
    console.error("Failed to delete experience:", error);
    return { success: false, message: error.message };
  }
};

// Upload Experience Company Logo
export const uploadExperienceLogo = async (file) => {
  try {
    const formData = new FormData();
    formData.append("image", file);

    const res = await fetch(`${API_BASE_URL}/upload/experience-logo`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: formData,
    });

    return await res.json();
  } catch (error) {
    console.error("Failed to upload experience logo:", error);
    return { success: false, message: error.message };
  }
};
