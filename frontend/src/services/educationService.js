import { API_BASE_URL } from "./settingsService";

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");

  return {
    Authorization: `Bearer ${token}`,
  };
};

// Get Public Educations
export const getPublicEducations = async () => {
  try {
    const res = await fetch(`${API_BASE_URL}/education/public`, {
      cache: "no-store",
    });

    return await res.json();
  } catch (error) {
    console.error("Failed to fetch public educations:", error);
    return { success: false, data: [] };
  }
};

// Get All Educations (Admin)
export const getAllEducations = async () => {
  try {
    const res = await fetch(`${API_BASE_URL}/education`, {
      headers: getAuthHeaders(),
      cache: "no-store",
    });

    return await res.json();
  } catch (error) {
    console.error("Failed to fetch educations:", error);
    return { success: false, data: [] };
  }
};

// Get Single Education
export const getSingleEducation = async (id) => {
  try {
    const res = await fetch(`${API_BASE_URL}/education/${id}`, {
      headers: getAuthHeaders(),
    });

    return await res.json();
  } catch (error) {
    console.error("Failed to fetch single education:", error);
    return { success: false, data: null };
  }
};

// Create Education
export const createEducation = async (educationData) => {
  try {
    const res = await fetch(`${API_BASE_URL}/education`, {
      method: "POST",
      headers: {
        ...getAuthHeaders(),
        "Content-Type": "application/json",
      },
      body: JSON.stringify(educationData),
    });

    return await res.json();
  } catch (error) {
    console.error("Failed to create education:", error);
    return { success: false, message: error.message };
  }
};

// Update Education
export const updateEducation = async (id, updateData) => {
  try {
    const res = await fetch(`${API_BASE_URL}/education/${id}`, {
      method: "PATCH",
      headers: {
        ...getAuthHeaders(),
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updateData),
    });

    return await res.json();
  } catch (error) {
    console.error("Failed to update education:", error);
    return { success: false, message: error.message };
  }
};

// Update Education Order
export const updateEducationOrder = async (id, order) => {
  try {
    const res = await fetch(`${API_BASE_URL}/education/${id}/order`, {
      method: "PATCH",
      headers: {
        ...getAuthHeaders(),
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ order }),
    });

    return await res.json();
  } catch (error) {
    console.error("Failed to update education order:", error);
    return { success: false, message: error.message };
  }
};

// Delete Education
export const deleteEducation = async (id) => {
  try {
    const res = await fetch(`${API_BASE_URL}/education/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(),
    });

    return await res.json();
  } catch (error) {
    console.error("Failed to delete education:", error);
    return { success: false, message: error.message };
  }
};

// Upload Education Institution Logo
export const uploadEducationLogo = async (file) => {
  try {
    const formData = new FormData();
    formData.append("image", file);

    const res = await fetch(`${API_BASE_URL}/upload/education-logo`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: formData,
    });

    return await res.json();
  } catch (error) {
    console.error("Failed to upload education logo:", error);
    return { success: false, message: error.message };
  }
};

// Upload Academic Project Image
export const uploadAcademicProjectImage = async (file) => {
  try {
    const formData = new FormData();
    formData.append("image", file);

    const res = await fetch(`${API_BASE_URL}/upload/academic-project-image`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: formData,
    });

    return await res.json();
  } catch (error) {
    console.error("Failed to upload academic project image:", error);
    return { success: false, message: error.message };
  }
};