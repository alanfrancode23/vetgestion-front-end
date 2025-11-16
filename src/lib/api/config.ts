// src/lib/api/config.ts
import axios from 'axios';

const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api/v1',
  headers: {
    'Content-Type': 'application/json',
  },
});

// ✅ Interceptor para agregar el token a todas las peticiones
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('vg360_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ✅ Interceptor para manejar errores 401 (token expirado)
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('vg360_token');
      localStorage.removeItem('vg360_user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default apiClient;