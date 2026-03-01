import axios from "axios";
import { API_BASE_URL } from "../utils/hostURL";

// Get all published testimonials (public)
export const getTestimonials = async (limit = 20) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/api/testimonials`, {
      params: { limit },
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching testimonials:", error);
    throw error;
  }
};
