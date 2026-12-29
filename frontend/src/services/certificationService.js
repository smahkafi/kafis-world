import { API_BASE_URL } from "./settingsService";

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");

  return {
    Authorization: `Bearer ${token}`,
  };
};

// Get Public Certifications
export const getPublicCertifications = async () => {
  try {
    const res = await fetch(`${API_BASE_URL}/certifications/public`, {
      cache: "no-store",
    });

    return await res.json();
  } catch (error) {
    console.error("Failed to fetch public certifications:", error);
    return { success: false, data: [] };
  }
};

// Get All Certifications (Admin)
export const getAllCertifications = async () => {
  try {
    const res = await fetch(`${API_BASE_URL}/certifications`, {
      headers: getAuthHeaders(),
      cache: "no-store",
    });

    return await res.json();
  } catch (error) {
    console.error("Failed to fetch certifications:", error);
    return { success: false, data: [] };
  }
};

// Get Single Certification
export const getSingleCertification = async (id) => {
  try {
    const res = await fetch(`${API_BASE_URL}/certifications/${id}`, {
      headers: getAuthHeaders(),
    });

    return await res.json();
  } catch (error) {
    console.error("Failed to fetch single certification:", error);
    return { success: false, data: null };
  }
};

// Create Certification
export const createCertification = async (certificationData) => {
  try {
    const res = await fetch(`${API_BASE_URL}/certifications`, {
      method: "POST",
      headers: {
        ...getAuthHeaders(),
        "Content-Type": "application/json",
      },
      body: JSON.stringify(certificationData),
    });

    return await res.json();
  } catch (error) {
    console.error("Failed to create certification:", error);
    return { success: false, message: error.message };
  }
};

// Update Certification
export const updateCertification = async (id, updateData) => {
  try {
    const res = await fetch(`${API_BASE_URL}/certifications/${id}`, {
      method: "PATCH",
      headers: {
        ...getAuthHeaders(),
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updateData),
    });

    return await res.json();
  } catch (error) {
    console.error("Failed to update certification:", error);
    return { success: false, message: error.message };
  }
};

// Update Certification Order
export const updateCertificationOrder = async (id, order) => {
  try {
    const res = await fetch(`${API_BASE_URL}/certifications/${id}/order`, {
      method: "PATCH",
      headers: {
        ...getAuthHeaders(),
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ order }),
    });

    return await res.json();
  } catch (error) {
    console.error("Failed to update certification order:", error);
    return { success: false, message: error.message };
  }
};

// Delete Certification
export const deleteCertification = async (id) => {
  try {
    const res = await fetch(`${API_BASE_URL}/certifications/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(),
    });

    return await res.json();
  } catch (error) {
    console.error("Failed to delete certification:", error);
    return { success: false, message: error.message };
  }
};

// Upload Certificate Image
export const uploadCertificateImage = async (file) => {
  try {
    const formData = new FormData();
    formData.append("image", file);

    const res = await fetch(`${API_BASE_URL}/upload/certificate-image`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: formData,
    });

    return await res.json();
  } catch (error) {
    console.error("Failed to upload certificate image:", error);
    return { success: false, message: error.message };
  }
};