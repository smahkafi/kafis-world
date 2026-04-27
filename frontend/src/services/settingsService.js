const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000/api";

export const getPublicSettings = async () => {
  try {
    const res = await fetch(`${API_BASE_URL}/settings/public`, {
      cache: "no-store",
    });

    const data = await res.json();

    return data;
  } catch (error) {
    return {
      success: false,
      message: "Failed to fetch public settings",
      error: error.message,
    };
  }
};