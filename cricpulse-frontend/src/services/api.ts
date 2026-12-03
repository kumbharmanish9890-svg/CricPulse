import axios from "axios";

// Railway backend used by both local Vite development and the deployed Vercel app.
// Override this with VITE_API_BASE_URL when deploying to another environment.
export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL ||
  "https://cricpulse-production-a2db195c.up.railway.app/api"
).replace(/\/$/, "");

export const API_ORIGIN = API_BASE_URL.replace(/\/api\/?$/, "");

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 20000,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;
