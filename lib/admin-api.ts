import axios from 'axios';
import { API_URLS } from './constants';

const adminApi = axios.create({
  baseURL: `${API_URLS.default}/api/admin`,
});

adminApi.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('adminToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

export default adminApi;
