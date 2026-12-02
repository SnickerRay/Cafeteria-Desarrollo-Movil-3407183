// ============================================
// API INSTANCE — Axios + renovación automática
// ============================================
import axios, {
  type InternalAxiosRequestConfig,
} from 'axios';
import { getAccessToken } from './tokenService';

const BASE_URL = 'https://dummyjson.com';

type RetryConfig = InternalAxiosRequestConfig & { _retry?: boolean };

export const api = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use(async (config) => {
  const token = await getAccessToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

let refreshInFlight: Promise<void> | null = null;

api.interceptors.response.use(
  (response) => response,
  async (error: unknown) => {
    if (!axios.isAxiosError(error)) return Promise.reject(error);

    const originalRequest = error.config as RetryConfig | undefined;
    if (error.response?.status !== 401 || !originalRequest || originalRequest._retry) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    try {
      // Importación diferida para evitar un ciclo al cargar authStore → authService → api.
      if (!refreshInFlight) {
        refreshInFlight = (async () => {
          const { useAuthStore } = await import('../stores/authStore');
          await useAuthStore.getState().refreshTokens();
        })();
      }

      await refreshInFlight;
      const newAccessToken = await getAccessToken();
      if (!newAccessToken) throw new Error('No fue posible renovar la sesión.');

      originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
      return api(originalRequest);
    } catch (refreshError) {
      const { useAuthStore } = await import('../stores/authStore');
      await useAuthStore.getState().logout();
      return Promise.reject(refreshError);
    } finally {
      refreshInFlight = null;
    }
  },
);

export { getAccessToken } from './tokenService';
