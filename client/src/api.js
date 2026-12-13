// All communication with the backend lives here.
// In development, Vite sends /api to http://localhost:5000 (see vite.config.js).
const API_URL = import.meta.env.VITE_API_URL || "/api";

export const TOKEN_KEY = "gjejepunen_token";

async function request(path, options = {}) {
  const token = localStorage.getItem(TOKEN_KEY);
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      // Send the login token so the backend knows who we are
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Something went wrong");
  return data;
}

// ---------- Auth ----------
export const registerUser = (data) =>
  request("/auth/register", { method: "POST", body: JSON.stringify(data) });

export const loginUser = (data) =>
  request("/auth/login", { method: "POST", body: JSON.stringify(data) });

export const getMe = () => request("/auth/me");

// ---------- Jobs ----------
export const getJobs = (filters = {}) => {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value) params.append(key, value);
  });
  const query = params.toString();
  return request(`/jobs${query ? `?${query}` : ""}`);
};

export const getMyJobs = () => request("/jobs/mine");

export const getJob = (id) => request(`/jobs/${id}`);

export const createJob = (job) =>
  request("/jobs", { method: "POST", body: JSON.stringify(job) });

export const updateJob = (id, job) =>
  request(`/jobs/${id}`, { method: "PUT", body: JSON.stringify(job) });

export const deleteJob = (id) => request(`/jobs/${id}`, { method: "DELETE" });
