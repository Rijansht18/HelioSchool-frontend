// src/admin/stores/programStore.js
import { create } from 'zustand';
import api from './api';

const useProgramStore = create((set, get) => ({
  programs: [],
  currentProgram: null,
  pagination: { page: 1, limit: 20, total: 0, pages: 0 },
  loading: false,
  error: null,

  fetchPrograms: async (params = {}) => {
    set({ loading: true, error: null });
    try {
      const response = await api.get('/admin/programs', { params });
      set({
        programs: response.data.data,
        pagination: response.data.pagination,
        loading: false,
      });
    } catch (error) {
      set({
        error: error.response?.data?.error || 'Failed to fetch programs',
        loading: false,
      });
    }
  },

  fetchProgramById: async (id) => {
    set({ loading: true, error: null });
    try {
      const response = await api.get(`/admin/programs/${id}`);
      set({ currentProgram: response.data.data, loading: false });
      return response.data.data;
    } catch (error) {
      set({
        error: error.response?.data?.error || 'Failed to fetch program',
        loading: false,
      });
      throw error;
    }
  },

  createProgram: async (programData, imageFile) => {
    set({ loading: true, error: null });
    try {
      const formData = new FormData();
      Object.keys(programData).forEach((key) => {
        if (programData[key] !== undefined && programData[key] !== null) {
          formData.append(key, programData[key]);
        }
      });
      if (imageFile) formData.append('image', imageFile);

      const response = await api.post('/admin/programs', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      set((state) => ({
        programs: [response.data.data, ...state.programs],
        loading: false,
      }));
      return response.data.data;
    } catch (error) {
      set({
        error: error.response?.data?.error || 'Failed to create program',
        loading: false,
      });
      throw error;
    }
  },

  updateProgram: async (id, programData, imageFile) => {
    set({ loading: true, error: null });
    try {
      const formData = new FormData();
      Object.keys(programData).forEach((key) => {
        if (programData[key] !== undefined && programData[key] !== null) {
          formData.append(key, programData[key]);
        }
      });
      if (imageFile) formData.append('image', imageFile);

      const response = await api.put(`/admin/programs/${id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      set((state) => ({
        programs: state.programs.map((p) => (p._id === id ? response.data.data : p)),
        loading: false,
      }));
      return response.data.data;
    } catch (error) {
      set({
        error: error.response?.data?.error || 'Failed to update program',
        loading: false,
      });
      throw error;
    }
  },

  deleteProgram: async (id) => {
    set({ loading: true, error: null });
    try {
      await api.delete(`/admin/programs/${id}`);
      set((state) => ({
        programs: state.programs.filter((p) => p._id !== id),
        loading: false,
      }));
    } catch (error) {
      set({
        error: error.response?.data?.error || 'Failed to delete program',
        loading: false,
      });
      throw error;
    }
  },
}));

export default useProgramStore;









