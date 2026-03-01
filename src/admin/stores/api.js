// src/admin/stores/api.js
import axios from "axios";
import { API_BASE_URL } from "../../utils/hostURL";

const BASE_URL = `${API_BASE_URL}/api`;

// Get auth token
const getAuthToken = () => {
  return localStorage.getItem("helioschool_token");
};

// Create axios instance
const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add request interceptor
api.interceptors.request.use(
  (config) => {
    const token = getAuthToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// Add response interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("helioschool_token");
      localStorage.removeItem("helioschool_admin_user");
      window.location.href = "/admin/login";
    }
    return Promise.reject(error);
  },
);

export default api;
