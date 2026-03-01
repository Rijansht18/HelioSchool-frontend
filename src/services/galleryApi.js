import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "https://api.denishshrestha01.com.np";

// Get all gallery items (public)
export const getGallery = async (params = {}) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/api/gallery`, { params });
    return response.data;
  } catch (error) {
    console.error("Error fetching gallery:", error);
    throw error;
  }
};

// Get gallery by class
export const getGalleryByClass = async (className) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/api/gallery`, {
      params: { class: className },
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching gallery by class:", error);
    throw error;
  }
};

// Get gallery by event
export const getGalleryByEvent = async (eventId) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/api/gallery`, {
      params: { event: eventId },
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching gallery by event:", error);
    throw error;
  }
};

// Get gallery by category
export const getGalleryByCategory = async (category) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/api/gallery`, {
      params: { category },
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching gallery by category:", error);
    throw error;
  }
};
