// src/services/admissionApi.js - Admission Form API Service
import axios from "axios";

const API_BASE_URL = "https://api.denishshrestha01.com.np/api/forms";

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Submit admission form
export const submitAdmission = async (formData) => {
  try {
    // Map frontend field names to backend field names
    const payload = {
      studentName: formData.studentName,
      dateOfBirth: formData.dateOfBirth,
      gradeApplyingFor: formData.grade, // Map grade to gradeApplyingFor
      parentGuardianName: formData.parentName, // Map parentName to parentGuardianName
      email: formData.email,
      phone: formData.phone,
      address: formData.address,
      previousSchool: formData.previousSchool || "",
      additionalNotes: formData.notes || "", // Map notes to additionalNotes
    };

    const response = await api.post("/admission", payload);
    return response.data;
  } catch (error) {
    console.error("Submit admission error:", error);
    throw error;
  }
};
