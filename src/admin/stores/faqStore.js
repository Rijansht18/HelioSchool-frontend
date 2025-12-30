// src/admin/stores/faqStore.js
import { create } from 'zustand';
import api from './api';

const useFAQStore = create((set, get) => ({
  faqs: [],
  currentFAQ: null,
  pagination: { page: 1, limit: 20, total: 0, pages: 0 },
  loading: false,
  error: null,

  fetchFAQs: async (params = {}) => {
    set({ loading: true, error: null });
    try {
      const response = await api.get('/admin/faqs', { params });
      set({
        faqs: response.data.data,
        pagination: response.data.pagination,
        loading: false,
      });
    } catch (error) {
      set({
        error: error.response?.data?.error || 'Failed to fetch FAQs',
        loading: false,
      });
    }
  },

  fetchFAQById: async (id) => {
    set({ loading: true, error: null });
    try {
      const response = await api.get(`/admin/faqs/${id}`);
      set({ currentFAQ: response.data.data, loading: false });
      return response.data.data;
    } catch (error) {
      set({
        error: error.response?.data?.error || 'Failed to fetch FAQ',
        loading: false,
      });
      throw error;
    }
  },

  createFAQ: async (faqData) => {
    set({ loading: true, error: null });
    try {
      const response = await api.post('/admin/faqs', faqData);
      set((state) => ({
        faqs: [response.data.data, ...state.faqs],
        loading: false,
      }));
      return response.data.data;
    } catch (error) {
      set({
        error: error.response?.data?.error || 'Failed to create FAQ',
        loading: false,
      });
      throw error;
    }
  },

  updateFAQ: async (id, faqData) => {
    set({ loading: true, error: null });
    try {
      const response = await api.put(`/admin/faqs/${id}`, faqData);
      set((state) => ({
        faqs: state.faqs.map((f) => (f._id === id ? response.data.data : f)),
        loading: false,
      }));
      return response.data.data;
    } catch (error) {
      set({
        error: error.response?.data?.error || 'Failed to update FAQ',
        loading: false,
      });
      throw error;
    }
  },

  deleteFAQ: async (id) => {
    set({ loading: true, error: null });
    try {
      await api.delete(`/admin/faqs/${id}`);
      set((state) => ({
        faqs: state.faqs.filter((f) => f._id !== id),
        loading: false,
      }));
    } catch (error) {
      set({
        error: error.response?.data?.error || 'Failed to delete FAQ',
        loading: false,
      });
      throw error;
    }
  },
}));

export default useFAQStore;









