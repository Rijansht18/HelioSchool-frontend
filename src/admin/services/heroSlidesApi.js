// src/admin/services/heroSlidesApi.js
import axios from "axios";
import { API_BASE_URL } from "../../utils/hostURL";

const BASE_URL = `${API_BASE_URL}/api/admin/hero-slides`;
const PUBLIC_URL = `${API_BASE_URL}/api/hero-slides`;

// Get auth token from localStorage (same key as admissionsApi)
const getAuthToken = () => {
  return localStorage.getItem("helioschool_token");
};

// Axios instance for admin endpoints
const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach token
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

// Handle 401 like admissions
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

// ---------- PUBLIC ----------
export const getPublicHeroSlides = async () => {
  try {
    const response = await axios.get(PUBLIC_URL);
    return response.data;
  } catch (error) {
    console.error("Get public hero slides error:", error);
    throw error;
  }
};

// ---------- ADMIN ----------
export const getAllHeroSlides = async () => {
  try {
    const response = await api.get("/");
    return response.data;
  } catch (error) {
    console.error("Get all hero slides error:", error);
    throw error;
  }
};

export const getHeroSlideById = async (id) => {
  try {
    const response = await api.get(`/${id}`);
    return response.data;
  } catch (error) {
    console.error("Get hero slide by ID error:", error);
    throw error;
  }
};

export const createHeroSlide = async (payload) => {
  try {
    const response = await api.post("/", payload);
    return response.data;
  } catch (error) {
    console.error("Create hero slide error:", error);
    throw error;
  }
};

export const updateHeroSlide = async ({ id, payload }) => {
  try {
    const response = await api.put(`/${id}`, payload);
    return response.data;
  } catch (error) {
    console.error("Update hero slide error:", error);
    throw error;
  }
};

export const deleteHeroSlide = async (id) => {
  try {
    const response = await api.delete(`/${id}`);
    return response.data;
  } catch (error) {
    console.error("Delete hero slide error:", error);
    throw error;
  }
};

export const reorderHeroSlides = async (order) => {
  try {
    const response = await api.put("/reorder", { order });
    return response.data;
  } catch (error) {
    console.error("Reorder hero slides error:", error);
    throw error;
  }
};

export const uploadHeroImage = async (file) => {
  try {
    const formData = new FormData();
    formData.append("image", file);
    const response = await api.post("/upload-image", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data;
  } catch (error) {
    console.error("Upload hero image error:", error);
    throw error;
  }
};