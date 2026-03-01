// src/services/newsApi.js - Public News API Service
import axios from "axios";
import { API_BASE_URL } from "../utils/hostURL";

const BASE_URL = `${API_BASE_URL}/api/news`;

// Create axios instance for public news access
const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Get all published news articles (public)
export const getPublishedNews = async (params = {}) => {
  try {
    // Public endpoint already filters for published news only
    const response = await api.get("/", { params });
    return response.data;
  } catch (error) {
    console.error("Get published news error:", error);
    throw error;
  }
};

// Get single news article by ID (public)
export const getNewsById = async (id) => {
  try {
    const response = await api.get(`/${id}`);
    return response.data;
  } catch (error) {
    console.error("Get news by ID error:", error);
    throw error;
  }
};
