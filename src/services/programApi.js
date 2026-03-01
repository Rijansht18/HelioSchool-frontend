import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  "https://api.denishshrestha01.com.np/api";

// Get all programs (public)
export const getPrograms = async (params = {}) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/programs`, { params });
    return response.data;
  } catch (error) {
    console.error("Error fetching programs:", error);
    throw error;
  }
};

// Get program by ID (public)
export const getProgramById = async (id) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/programs/${id}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching program:", error);
    throw error;
  }
};

// Get programs by class
export const getProgramsByClass = async (className) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/programs`, {
      params: { class: className, isActive: true },
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching programs by class:", error);
    throw error;
  }
};
