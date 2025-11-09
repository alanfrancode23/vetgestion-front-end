import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api/v1";

const apiClient = axios.create({
  baseURL: API_URL,
  timeout: 30_000,
  headers: { "Content-Type": "application/json" },
  validateStatus: (s) => s >= 200 && s < 300,
});

apiClient.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    // Mantiene tu clave anterior y agrega fallback a 'token' por si el login guardó con otro nombre
    const token = localStorage.getItem("vg360_token") || localStorage.getItem("token");

    if (token && token.length > 0 && token.length < 2000) {
      // Asegurar objeto headers antes de asignar (evita errores con AxiosHeaders)
      config.headers = config.headers ?? {};
      (config.headers as any).Authorization = `Bearer ${token}`;
    } else if (token && token.length >= 2000) {
      // si está corrupto, lo borramos (mantiene tu lógica)
      localStorage.removeItem("vg360_token");
    }
  }
  return config;
});

export default apiClient;
