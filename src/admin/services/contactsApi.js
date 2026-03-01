// src/admin/services/contactsApi.js
import axios from "axios";
import { API_BASE_URL } from "../../utils/hostURL";

const BASE_URL = `${API_BASE_URL}/api/forms`;

// Get auth token from localStorage
const getAuthToken = () => {
  return localStorage.getItem("helioschool_token");
};

// Create axios instance with default config
const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add request interceptor to include token
api.interceptors.request.use(
  (config) => {
    const token = getAuthToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

// Add response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem("helioschool_token");
      localStorage.removeItem("helioschool_admin_user");
      window.location.href = "/admin/login";
    }
    return Promise.reject(error);
  },
);

// Get all contacts
export const getAllContacts = async (params = {}) => {
  try {
    const queryParams = {
      type: "contact",
      ...params,
    };
    const response = await api.get("/", { params: queryParams });
    return response.data;
  } catch (error) {
    console.error("Get all contacts error:", error);
    throw error;
  }
};

// Get single contact by ID
export const getContactById = async (id) => {
  try {
    const response = await api.get(`/contact/${id}`);
    return response.data;
  } catch (error) {
    console.error("Get contact by ID error:", error);
    throw error;
  }
};

// Update contact status
export const updateContactStatus = async (id, status) => {
  try {
    const response = await api.put(`/contact/${id}/status`, { status });
    return response.data;
  } catch (error) {
    console.error("Update contact status error:", error);
    throw error;
  }
};

// Reply to contact
export const replyToContact = async (id, message) => {
  try {
    const response = await api.post(`/contact/${id}/reply`, { message });
    return response.data;
  } catch (error) {
    console.error("Reply to contact error:", error);
    throw error;
  }
};
