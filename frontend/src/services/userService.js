const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000/api";

function getAuthHeaders() {
  const token = localStorage.getItem("token");

  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
}

export async function getUsers({
  page = 1,
  limit = 20,
  search = "",
  role = "",
} = {}) {
  const params = new URLSearchParams();

  params.set("page", page);
  params.set("limit", limit);

  if (search) {
    params.set("search", search);
  }

  if (role) {
    params.set("role", role);
  }

  const res = await fetch(`${API_BASE_URL}/users?${params.toString()}`, {
    method: "GET",
    headers: getAuthHeaders(),
    cache: "no-store",
  });

  return res.json();
}

export async function createUser(payload) {
  const res = await fetch(`${API_BASE_URL}/users/create`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify(payload),
  });

  return res.json();
}

export async function updateUser(userId, payload) {
  const res = await fetch(`${API_BASE_URL}/users/${userId}`, {
    method: "PATCH",
    headers: getAuthHeaders(),
    body: JSON.stringify(payload),
  });

  return res.json();
}

export async function toggleUserStatus(userId) {
  const res = await fetch(`${API_BASE_URL}/users/${userId}/toggle-status`, {
    method: "PATCH",
    headers: getAuthHeaders(),
  });

  return res.json();
}

export async function deleteUser(userId) {
  const res = await fetch(`${API_BASE_URL}/users/${userId}`, {
    method: "DELETE",
    headers: getAuthHeaders(),
  });

  return res.json();
}