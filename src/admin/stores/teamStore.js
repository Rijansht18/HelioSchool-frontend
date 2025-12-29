// src/admin/stores/teamStore.js
import { create } from 'zustand';
import api from './api';

const useTeamStore = create((set, get) => ({
  team: [],
  currentTeam: null,
  pagination: { page: 1, limit: 20, total: 0, pages: 0 },
  loading: false,
  error: null,

  fetchTeam: async (params = {}) => {
    set({ loading: true, error: null });
    try {
      const response = await api.get('/admin/team', { params });
      set({
        team: response.data.data,
        pagination: response.data.pagination,
        loading: false,
      });
    } catch (error) {
      set({
        error: error.response?.data?.error || 'Failed to fetch team members',
        loading: false,
      });
    }
  },

  fetchTeamById: async (id) => {
    set({ loading: true, error: null });
    try {
      const response = await api.get(`/admin/team/${id}`);
      set({ currentTeam: response.data.data, loading: false });
      return response.data.data;
    } catch (error) {
      set({
        error: error.response?.data?.error || 'Failed to fetch team member',
        loading: false,
      });
      throw error;
    }
  },

  createTeam: async (teamData, imageFile) => {
    set({ loading: true, error: null });
    try {
      const formData = new FormData();
      Object.keys(teamData).forEach((key) => {
        if (teamData[key] !== undefined && teamData[key] !== null) {
          formData.append(key, teamData[key]);
        }
      });
      if (imageFile) formData.append('profileImage', imageFile);

      const response = await api.post('/admin/team', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      set((state) => ({
        team: [response.data.data, ...state.team],
        loading: false,
      }));
      return response.data.data;
    } catch (error) {
      set({
        error: error.response?.data?.error || 'Failed to create team member',
        loading: false,
      });
      throw error;
    }
  },

  updateTeam: async (id, teamData, imageFile) => {
    set({ loading: true, error: null });
    try {
      const formData = new FormData();
      Object.keys(teamData).forEach((key) => {
        if (teamData[key] !== undefined && teamData[key] !== null) {
          formData.append(key, teamData[key]);
        }
      });
      if (imageFile) formData.append('profileImage', imageFile);

      const response = await api.put(`/admin/team/${id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      set((state) => ({
        team: state.team.map((t) => (t._id === id ? response.data.data : t)),
        loading: false,
      }));
      return response.data.data;
    } catch (error) {
      set({
        error: error.response?.data?.error || 'Failed to update team member',
        loading: false,
      });
      throw error;
    }
  },

  deleteTeam: async (id) => {
    set({ loading: true, error: null });
    try {
      await api.delete(`/admin/team/${id}`);
      set((state) => ({
        team: state.team.filter((t) => t._id !== id),
        loading: false,
      }));
    } catch (error) {
      set({
        error: error.response?.data?.error || 'Failed to delete team member',
        loading: false,
      });
      throw error;
    }
  },
}));

export default useTeamStore;









