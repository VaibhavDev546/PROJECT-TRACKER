import axios from 'axios';
import { currentToken } from '@/utils/token';

export const AUTH_EXPIRED = 'auth:expired';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api',
  timeout: 20000,
});

api.interceptors.request.use((config) => {
  const token = currentToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Success: resolves to the response body { success, message, data, pagination? }.
// Failure: rejects with { status, message, errors, canceled }.
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const status = error.response?.status;
    const sentToken = error.config?.headers?.Authorization;
    if (status === 401 && sentToken) window.dispatchEvent(new Event(AUTH_EXPIRED));
    return Promise.reject({
      status,
      canceled: axios.isCancel(error),
      message: error.response?.data?.message || (status ? 'Request failed' : 'Cannot reach the server'),
      errors: error.response?.data?.errors || [],
    });
  },
);

export default api;
