// src/admin/services/admissionsApi.js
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

// Get all admissions
export const getAllAdmissions = async (params = {}) => {
  try {
    const queryParams = {
      type: "admission",
      ...params,
    };
    const response = await api.get("/", { params: queryParams });
    return response.data;
  } catch (error) {
    console.error("Get all admissions error:", error);
    throw error;
  }
};

// Get single admission by ID
export const getAdmissionById = async (id) => {
  try {
    const response = await api.get(`/admission/${id}`);
    return response.data;
  } catch (error) {
    console.error("Get admission by ID error:", error);
    throw error;
  }
};

// Update admission status
export const updateAdmissionStatus = async (
  id,
  status,
  interviewDate = null,
  interviewNotes = null,
) => {
  try {
    const payload = {
      status,
    };

    if (interviewDate) {
      payload.interviewDate = interviewDate;
    }

    if (interviewNotes) {
      payload.interviewNotes = interviewNotes;
    }

    const response = await api.put(`/admission/${id}/status`, payload);
    return response.data;
  } catch (error) {
    console.error("Update admission status error:", error);
    throw error;
  }
};

// Reply to admission (if needed)
export const replyToAdmission = async (id, message) => {
  try {
    const response = await api.post(`/admission/${id}/reply`, { message });
    return response.data;
  } catch (error) {
    console.error("Reply to admission error:", error);
    throw error;
  }
};
