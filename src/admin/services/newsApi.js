// src/admin/services/newsApi.js
import axios from "axios";
import { API_BASE_URL } from "../../utils/hostURL";

const BASE_URL = `${API_BASE_URL}/api/admin/news`;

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

// Get all news articles
export const getAllNews = async (params = {}) => {
  try {
    const response = await api.get("/", { params });
    return response.data;
  } catch (error) {
    console.error("Get all news error:", error);
    throw error;
  }
};

// Get single news article by ID
export const getNewsById = async (id) => {
  try {
    const response = await api.get(`/${id}`);
    return response.data;
  } catch (error) {
    console.error("Get news by ID error:", error);
    throw error;
  }
};

// Create new news article
export const createNews = async (newsData, imageFile = null) => {
  try {
    const formData = new FormData();

    // Add text fields
    formData.append("title", newsData.title);
    formData.append("excerpt", newsData.excerpt);
    formData.append("author", newsData.author);
    formData.append("status", newsData.status || "draft");
    formData.append("content", newsData.content);

    // Add image if provided
    if (imageFile) {
      formData.append("featuredImage", imageFile);
    }

    const response = await api.post("/", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error) {
    console.error("Create news error:", error);
    throw error;
  }
};

// Update news article
export const updateNews = async (id, newsData, imageFile = null) => {
  try {
    const formData = new FormData();

    // Add text fields (only if they exist)
    if (newsData.title !== undefined) formData.append("title", newsData.title);
    if (newsData.excerpt !== undefined)
      formData.append("excerpt", newsData.excerpt);
    if (newsData.author !== undefined)
      formData.append("author", newsData.author);
    if (newsData.status !== undefined)
      formData.append("status", newsData.status);
    if (newsData.content !== undefined)
      formData.append("content", newsData.content);

    // Add image if provided
    if (imageFile) {
      formData.append("featuredImage", imageFile);
    }

    const response = await api.put(`/${id}`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error) {
    console.error("Update news error:", error);
    throw error;
  }
};

// Delete news article
export const deleteNews = async (id) => {
  try {
    const response = await api.delete(`/${id}`);
    return response.data;
  } catch (error) {
    console.error("Delete news error:", error);
    throw error;
  }
};

// Upload image
export const uploadImage = async (imageFile) => {
  try {
    const formData = new FormData();
    formData.append("image", imageFile);

    const response = await api.post("/upload-image", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error) {
    console.error("Upload image error:", error);
    throw error;
  }
};
