import axios from 'axios';
import { API_BASE_URL } from '../config/env';
import { useAuthStore } from '../store/authStore';
import { toApiError } from './apiError';

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
});

axiosInstance.interceptors.request.use(config => {
  const token = useAuthStore.getState().session?.accessToken;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

axiosInstance.interceptors.response.use(
  response => response,
  error => Promise.reject(toApiError(error)),
);

export default axiosInstance;
