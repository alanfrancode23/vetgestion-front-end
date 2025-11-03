import axios from "axios";

const API_URL = "/api"; // o tu URL real

const apiClient = axios.create({
  baseURL: API_URL,
  timeout: 30_000,
  headers: { "Content-Type": "application/json" },
  validateStatus: (s) => s >= 200 && s < 300,
});

apiClient.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("vg360_token");

    // 👇 no mandes basura gigante
    if (token && token.length > 0 && token.length < 2000) {
      config.headers.Authorization = `Bearer ${token}`;
    } else {
      // si está corrupto, lo borramos
      if (token && token.length >= 2000) {
        localStorage.removeItem("vg360_token");
      }
    }
  }
  return config;
});

export default apiClient;
