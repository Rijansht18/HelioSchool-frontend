import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "https://api.denishshrestha01.com.np";

// Get auth token from localStorage
const getAuthToken = () => {
  return localStorage.getItem("helioschool_token");
};

// Create axios instance with default config
const api = axios.create({
  baseURL: `${API_BASE_URL}/api/admin/gallery`,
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

// Get all gallery items (admin)
export const getAllGallery = async (params = {}) => {
  try {
    const response = await api.get("/", { params });
    return response.data;
  } catch (error) {
    console.error("Error fetching gallery:", error);
    throw error;
  }
};

// Get gallery item by ID
export const getGalleryById = async (id) => {
  try {
    const response = await api.get(`/${id}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching gallery item:", error);
    throw error;
  }
};

// Create single gallery item
export const createGallery = async (formData) => {
  try {
    const response = await api.post("/", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error creating gallery item:", error);
    throw error;
  }
};

// Create bulk gallery items
export const createBulkGallery = async (formData) => {
  try {
    const response = await api.post("/bulk", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error creating bulk gallery:", error);
    throw error;
  }
};

// Update gallery item
export const updateGallery = async (id, formData) => {
  try {
    const response = await api.put(`/${id}`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error updating gallery item:", error);
    throw error;
  }
};

// Delete gallery item
export const deleteGallery = async (id) => {
  try {
    const response = await api.delete(`/${id}`);
    return response.data;
  } catch (error) {
    console.error("Error deleting gallery item:", error);
    throw error;
  }
};
