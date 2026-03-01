// src/services/facilitiesApi.js - Public Facilities API Service
import axios from "axios";

const API_BASE_URL = "https://api.denishshrestha01.com.np/api/admin/facilities";

// Create axios instance for public facilities access
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Get all active facilities (public)
export const getPublicFacilities = async (params = {}) => {
  try {
    // Filter for active facilities only
    const response = await api.get("/", {
      params: {
        ...params,
        isActive: true,
        limit: 100,
      },
    });
    return response.data;
  } catch (error) {
    console.error("Get public facilities error:", error);
    throw error;
  }
};

// Get single facility by ID (public)
export const getPublicFacilityById = async (id) => {
  try {
    const response = await api.get(`/${id}`);
    return response.data;
  } catch (error) {
    console.error("Get public facility by ID error:", error);
    throw error;
  }
};
