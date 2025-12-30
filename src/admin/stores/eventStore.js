// src/admin/stores/eventStore.js
import { create } from 'zustand';
import api from './api';

const useEventStore = create((set, get) => ({
  events: [],
  currentEvent: null,
  pagination: { page: 1, limit: 20, total: 0, pages: 0 },
  loading: false,
  error: null,

  fetchEvents: async (params = {}) => {
    set({ loading: true, error: null });
    try {
      const response = await api.get('/admin/events', { params });
      set({
        events: response.data.data,
        pagination: response.data.pagination,
        loading: false,
      });
    } catch (error) {
      set({
        error: error.response?.data?.error || 'Failed to fetch events',
        loading: false,
      });
    }
  },

  fetchEventById: async (id) => {
    set({ loading: true, error: null });
    try {
      const response = await api.get(`/admin/events/${id}`);
      set({ currentEvent: response.data.data, loading: false });
      return response.data.data;
    } catch (error) {
      set({
        error: error.response?.data?.error || 'Failed to fetch event',
        loading: false,
      });
      throw error;
    }
  },

  createEvent: async (eventData, imageFile) => {
    set({ loading: true, error: null });
    try {
      const formData = new FormData();
      Object.keys(eventData).forEach((key) => {
        if (eventData[key] !== undefined && eventData[key] !== null) {
          formData.append(key, eventData[key]);
        }
      });
      if (imageFile) formData.append('bannerImage', imageFile);

      const response = await api.post('/admin/events', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      set((state) => ({
        events: [response.data.data, ...state.events],
        loading: false,
      }));
      return response.data.data;
    } catch (error) {
      set({
        error: error.response?.data?.error || 'Failed to create event',
        loading: false,
      });
      throw error;
    }
  },

  updateEvent: async (id, eventData, imageFile) => {
    set({ loading: true, error: null });
    try {
      const formData = new FormData();
      Object.keys(eventData).forEach((key) => {
        if (eventData[key] !== undefined && eventData[key] !== null) {
          formData.append(key, eventData[key]);
        }
      });
      if (imageFile) formData.append('bannerImage', imageFile);

      const response = await api.put(`/admin/events/${id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      set((state) => ({
        events: state.events.map((e) => (e._id === id ? response.data.data : e)),
        loading: false,
      }));
      return response.data.data;
    } catch (error) {
      set({
        error: error.response?.data?.error || 'Failed to update event',
        loading: false,
      });
      throw error;
    }
  },

  deleteEvent: async (id) => {
    set({ loading: true, error: null });
    try {
      await api.delete(`/admin/events/${id}`);
      set((state) => ({
        events: state.events.filter((e) => e._id !== id),
        loading: false,
      }));
    } catch (error) {
      set({
        error: error.response?.data?.error || 'Failed to delete event',
        loading: false,
      });
      throw error;
    }
  },
}));

export default useEventStore;









