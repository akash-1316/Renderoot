
const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/$/, "");

const TOKEN_KEY = "renderoot_admin_token";

export const getAdminToken = () =>
  sessionStorage.getItem(TOKEN_KEY);

export const saveAdminToken = (token) =>
  sessionStorage.setItem(TOKEN_KEY, token);

export const clearAdminToken = () =>
  sessionStorage.removeItem(TOKEN_KEY);

export const adminRequest = async (endpoint, options = {}) => {
  const token = getAdminToken();

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  const data = await response.json().catch(() => ({
    success: false,
    message: "Invalid server response.",
  }));

  if (!response.ok) {
    if (response.status === 401) {
      clearAdminToken();
    }

    throw new Error(data.message || "Request failed.");
  }

  return data;
};
