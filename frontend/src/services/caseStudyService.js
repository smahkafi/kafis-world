const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000/api";

// PUBLIC CASE STUDIES
export const getPublicCaseStudies = async () => {
  try {
    const res = await fetch(`${BASE_URL}/case-studies/public`);
    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Failed to fetch public case studies:", error);
    return { success: false, data: [] };
  }
};

// ADMIN CASE STUDIES
export const getAllCaseStudies = async () => {
  try {
    const res = await fetch(`${BASE_URL}/case-studies`);
    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Failed to fetch case studies:", error);
    return { success: false, data: [] };
  }
};

// GET SINGLE CASE STUDY
export const getSingleCaseStudy = async (id) => {
  try {
    const res = await fetch(`${BASE_URL}/case-studies/${id}`);
    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Failed to fetch single case study:", error);
    return { success: false, data: null };
  }
};

// CREATE CASE STUDY
export const createCaseStudy = async (dataPayload) => {
  try {
    const res = await fetch(`${BASE_URL}/case-studies`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(dataPayload),
    });

    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Failed to create case study:", error);
    return { success: false };
  }
};

// UPDATE CASE STUDY
export const updateCaseStudy = async (id, updateData) => {
  try {
    const res = await fetch(`${BASE_URL}/case-studies/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updateData),
    });

    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Failed to update case study:", error);
    return { success: false };
  }
};

// ORDER UPDATE
export const updateCaseStudyOrder = async (id, order) => {
  try {
    const res = await fetch(`${BASE_URL}/case-studies/${id}/order`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ order }),
    });

    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Failed to update case study order:", error);
    return { success: false, data: [] };
  }
};

// DELETE CASE STUDY
export const deleteCaseStudy = async (id) => {
  try {
    const res = await fetch(`${BASE_URL}/case-studies/${id}`, {
      method: "DELETE",
    });

    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Failed to delete case study:", error);
    return { success: false };
  }
};