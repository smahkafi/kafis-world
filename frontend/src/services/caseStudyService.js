const RAW_API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000";

const BASE_URL = RAW_API_BASE_URL.replace(/\/$/, "").endsWith("/api")
  ? RAW_API_BASE_URL.replace(/\/$/, "")
  : `${RAW_API_BASE_URL.replace(/\/$/, "")}/api`;

export const getPublicCaseStudies = async () => {
  try {
    const res = await fetch(`${BASE_URL}/case-studies/public`);
    return await res.json();
  } catch (error) {
    console.error("Failed to fetch public case studies:", error);
    return { success: false, data: [] };
  }
};

export const getAllCaseStudies = async () => {
  try {
    const res = await fetch(`${BASE_URL}/case-studies`);
    return await res.json();
  } catch (error) {
    console.error("Failed to fetch case studies:", error);
    return { success: false, data: [] };
  }
};

export const getSingleCaseStudy = async (id) => {
  try {
    const res = await fetch(`${BASE_URL}/case-studies/${id}`);
    return await res.json();
  } catch (error) {
    console.error("Failed to fetch single case study:", error);
    return { success: false, data: null };
  }
};

export const createCaseStudy = async (dataPayload) => {
  try {
    const res = await fetch(`${BASE_URL}/case-studies`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dataPayload),
    });
    return await res.json();
  } catch (error) {
    console.error("Failed to create case study:", error);
    return { success: false };
  }
};

export const updateCaseStudy = async (id, updateData) => {
  try {
    const res = await fetch(`${BASE_URL}/case-studies/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updateData),
    });
    return await res.json();
  } catch (error) {
    console.error("Failed to update case study:", error);
    return { success: false };
  }
};

export const updateCaseStudyOrder = async (id, order) => {
  try {
    const res = await fetch(`${BASE_URL}/case-studies/${id}/order`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ order }),
    });
    return await res.json();
  } catch (error) {
    console.error("Failed to update case study order:", error);
    return { success: false, data: [] };
  }
};

export const deleteCaseStudy = async (id) => {
  try {
    const res = await fetch(`${BASE_URL}/case-studies/${id}`, {
      method: "DELETE",
    });
    return await res.json();
  } catch (error) {
    console.error("Failed to delete case study:", error);
    return { success: false };
  }
};