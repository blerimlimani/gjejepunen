// All communication with the backend lives here.
// In development, Vite sends /api to http://localhost:5000 (see vite.config.js).
const API_URL = import.meta.env.VITE_API_URL || "/api";

async function request(path, options = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Something went wrong");
  return data;
}

export const getJobs = (filters = {}) => {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value) params.append(key, value);
  });
  const query = params.toString();
  return request(`/jobs${query ? `?${query}` : ""}`);
};

export const getJob = (id) => request(`/jobs/${id}`);

export const createJob = (job) =>
  request("/jobs", { method: "POST", body: JSON.stringify(job) });

export const updateJob = (id, job) =>
  request(`/jobs/${id}`, { method: "PUT", body: JSON.stringify(job) });

export const deleteJob = (id) => request(`/jobs/${id}`, { method: "DELETE" });
