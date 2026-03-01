import axios from "axios";
import { API_BASE_URL } from "../utils/hostURL";

// Get all events (public)
export const getEvents = async (params = {}) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/api/events`, { params });
    return response.data;
  } catch (error) {
    console.error("Error fetching events:", error);
    throw error;
  }
};

// Get event by ID (public)
export const getEventById = async (id) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/events/${id}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching event:", error);
    throw error;
  }
};

// Get events by class
export const getEventsByClass = async (className) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/events`, {
      params: { class: className, isActive: true },
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching events by class:", error);
    throw error;
  }
};

// Get events by program
export const getEventsByProgram = async (programId) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/events`, {
      params: { program: programId, isActive: true },
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching events by program:", error);
    throw error;
  }
};

// Get events by category
export const getEventsByCategory = async (category) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/events`, {
      params: { category, isActive: true },
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching events by category:", error);
    throw error;
  }
};
