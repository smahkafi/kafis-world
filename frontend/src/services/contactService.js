import { API_BASE_URL } from "./settingsService";

export const getContacts = async () => {
  try {
    const res = await fetch(`${API_BASE_URL}/contacts`, {
      cache: "no-store",
    });

    return await res.json();
  } catch (error) {
    return {
      success: false,
      message: "Failed to fetch contacts",
      error: error.message,
    };
  }
};

export const getPublicContacts = async () => {
  try {
    const res = await fetch(`${API_BASE_URL}/contacts/public`, {
      cache: "no-store",
    });

    return await res.json();
  } catch (error) {
    return {
      success: false,
      message: "Failed to fetch public contacts",
      error: error.message,
    };
  }
};

export const getFeaturedContacts = async () => {
  try {
    const res = await fetch(`${API_BASE_URL}/contacts/public/featured`, {
      cache: "no-store",
    });

    return await res.json();
  } catch (error) {
    return {
      success: false,
      message: "Failed to fetch featured contacts",
      error: error.message,
    };
  }
};

export const createContact = async (payload) => {
  try {
    const token = localStorage.getItem("token");

    const res = await fetch(`${API_BASE_URL}/contacts`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });

    return await res.json();
  } catch (error) {
    return {
      success: false,
      message: "Failed to create contact",
      error: error.message,
    };
  }
};

export const updateContact = async (id, payload) => {
  try {
    const token = localStorage.getItem("token");

    const res = await fetch(`${API_BASE_URL}/contacts/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });

    return await res.json();
  } catch (error) {
    return {
      success: false,
      message: "Failed to update contact",
      error: error.message,
    };
  }
};

export const deleteContact = async (id) => {
  try {
    const token = localStorage.getItem("token");

    const res = await fetch(`${API_BASE_URL}/contacts/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return await res.json();
  } catch (error) {
    return {
      success: false,
      message: "Failed to delete contact",
      error: error.message,
    };
  }
};

export const updateContactOrder = async (id, order) => {
  try {
    const token = localStorage.getItem("token");

    const res = await fetch(`${API_BASE_URL}/contacts/${id}/order`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ order }),
    });

    return await res.json();
  } catch (error) {
    return {
      success: false,
      message: "Failed to update contact order",
      error: error.message,
    };
  }
};