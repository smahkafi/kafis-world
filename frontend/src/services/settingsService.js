function getApiBaseUrl() {
  const rawBaseUrl =
    process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000/api";

  const cleanBaseUrl = rawBaseUrl.replace(/\/$/, "");

  if (cleanBaseUrl.endsWith("/api")) {
    return cleanBaseUrl;
  }

  return `${cleanBaseUrl}/api`;
}

export const API_BASE_URL = getApiBaseUrl();

export function getBackendBaseUrl() {
  return API_BASE_URL.replace(/\/api\/?$/, "");
}

// GET PUBLIC SETTINGS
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

// SAVE SETTING
export const saveSetting = async (payload) => {
  try {
    const token = localStorage.getItem("token");

    const res = await fetch(`${API_BASE_URL}/settings`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });

    const data = await res.json();

    return data;
  } catch (error) {
    console.error("SAVE ERROR:", error);

    return {
      success: false,
      message: "Request failed",
      error: error.message,
    };
  }
};