// src/admin/stores/facilityStore.js
import { create } from 'zustand';
import api from './api';

const useFacilityStore = create((set, get) => ({
  facilities: [],
  currentFacility: null,
  pagination: { page: 1, limit: 20, total: 0, pages: 0 },
  loading: false,
  error: null,

  fetchFacilities: async (params = {}) => {
    set({ loading: true, error: null });
    try {
      const response = await api.get('/admin/facilities', { params });
      set({
        facilities: response.data.data,
        pagination: response.data.pagination,
        loading: false,
      });
    } catch (error) {
      set({
        error: error.response?.data?.error || 'Failed to fetch facilities',
        loading: false,
      });
    }
  },

  fetchFacilityById: async (id) => {
    set({ loading: true, error: null });
    try {
      const response = await api.get(`/admin/facilities/${id}`);
      set({ currentFacility: response.data.data, loading: false });
      return response.data.data;
    } catch (error) {
      set({
        error: error.response?.data?.error || 'Failed to fetch facility',
        loading: false,
      });
      throw error;
    }
  },

  createFacility: async (facilityData, imageFile) => {
    set({ loading: true, error: null });
    try {
      const formData = new FormData();
      Object.keys(facilityData).forEach((key) => {
        if (facilityData[key] !== undefined && facilityData[key] !== null) {
          formData.append(key, facilityData[key]);
        }
      });
      if (imageFile) formData.append('image', imageFile);

      const response = await api.post('/admin/facilities', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      set((state) => ({
        facilities: [response.data.data, ...state.facilities],
        loading: false,
      }));
      return response.data.data;
    } catch (error) {
      set({
        error: error.response?.data?.error || 'Failed to create facility',
        loading: false,
      });
      throw error;
    }
  },

  updateFacility: async (id, facilityData, imageFile) => {
    set({ loading: true, error: null });
    try {
      const formData = new FormData();
      Object.keys(facilityData).forEach((key) => {
        if (facilityData[key] !== undefined && facilityData[key] !== null) {
          formData.append(key, facilityData[key]);
        }
      });
      if (imageFile) formData.append('image', imageFile);

      const response = await api.put(`/admin/facilities/${id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      set((state) => ({
        facilities: state.facilities.map((f) => (f._id === id ? response.data.data : f)),
        loading: false,
      }));
      return response.data.data;
    } catch (error) {
      set({
        error: error.response?.data?.error || 'Failed to update facility',
        loading: false,
      });
      throw error;
    }
  },

  deleteFacility: async (id) => {
    set({ loading: true, error: null });
    try {
      await api.delete(`/admin/facilities/${id}`);
      set((state) => ({
        facilities: state.facilities.filter((f) => f._id !== id),
        loading: false,
      }));
    } catch (error) {
      set({
        error: error.response?.data?.error || 'Failed to delete facility',
        loading: false,
      });
      throw error;
    }
  },
}));

export default useFacilityStore;









