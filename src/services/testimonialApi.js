import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  "https://api.denishshrestha01.com.np/api";

// Get all published testimonials (public)
export const getTestimonials = async (limit = 20) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/testimonials`, {
      params: { limit },
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching testimonials:", error);
    throw error;
  }
};
