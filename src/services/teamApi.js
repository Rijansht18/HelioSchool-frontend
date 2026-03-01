// src/services/teamApi.js - Public Team API Service
import axios from "axios";

const API_BASE_URL = "https://api.denishshrestha01.com.np/api/team";

// Create axios instance for public team access
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Get all active team members (public)
export const getPublicTeam = async (params = {}) => {
  try {
    const response = await api.get("/", { params });
    return response.data;
  } catch (error) {
    console.error("Get public team error:", error);
    throw error;
  }
};

// Get team members by class
export const getTeamByClass = async (className) => {
  try {
    const response = await api.get("/", {
      params: { assignedClass: className },
    });
    return response.data;
  } catch (error) {
    console.error("Get team by class error:", error);
    throw error;
  }
};

// Get single team member by ID (public)
export const getPublicTeamById = async (id) => {
  try {
    const response = await api.get(`/${id}`);
    return response.data;
  } catch (error) {
    console.error("Get team by ID error:", error);
    throw error;
  }
};
