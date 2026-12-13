// All communication with the backend lives here.
// In development, Vite sends /api to http://localhost:5000 (see vite.config.js).
const API_URL = import.meta.env.VITE_API_URL || "/api";

export const TOKEN_KEY = "gjejepunen_token";

const authHeader = () => {
  const token = localStorage.getItem(TOKEN_KEY);
  // Send the login token so the backend knows who we are
  return token ? { Authorization: `Bearer ${token}` } : {};
};

async function request(path, options = {}) {
  const isFormData = options.body instanceof FormData;
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      // For file uploads (FormData) the browser sets Content-Type itself
      ...(isFormData ? {} : { "Content-Type": "application/json" }),
      ...authHeader(),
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

// ---------- Applications ----------
// formData contains: cv (PDF file) and message
export const applyToJob = (jobId, formData) =>
  request(`/applications/${jobId}`, { method: "POST", body: formData });

export const getMyApplications = () => request("/applications/mine");

export const getApplicationStatus = (jobId) => request(`/applications/status/${jobId}`);

export const withdrawApplication = (id) =>
  request(`/applications/${id}`, { method: "DELETE" });

export const getJobApplications = (jobId) => request(`/applications/job/${jobId}`);

export const updateApplicationStatus = (id, status) =>
  request(`/applications/${id}/status`, { method: "PATCH", body: JSON.stringify({ status }) });

// Opens the CV PDF in a new tab (the token is needed, so we fetch it first)
export async function openCv(id) {
  const tab = window.open("", "_blank"); // open now, so the browser doesn't block it
  const res = await fetch(`${API_URL}/applications/${id}/cv`, { headers: authHeader() });
  if (!res.ok) {
    tab?.close();
    const data = await res.json().catch(() => ({}));
    throw new Error(data.message || "Could not open the CV");
  }
  const url = URL.createObjectURL(await res.blob());
  if (tab) tab.location.href = url;
  else window.location.href = url;
}
