import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "/api";

const apiClient = axios.create({
  baseURL: API_URL,
  timeout: 30_000,
  headers: { "Content-Type": "application/json" },
  validateStatus: (s) => s >= 200 && s < 300,
});

apiClient.interceptors.request.use((config) => {
  const token =
    typeof window !== "undefined" ? localStorage.getItem("vg360_token") : null;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

apiClient.interceptors.response.use(
  (r) => r,
  (err) => {
    const status = err?.response?.status;
    if (status === 401 && typeof window !== "undefined") {
      localStorage.removeItem("vg360_token");
      localStorage.removeItem("vg360_user");
      window.location.href = "/login";
    }
    return Promise.reject(err);
  }
);

export default apiClient;
