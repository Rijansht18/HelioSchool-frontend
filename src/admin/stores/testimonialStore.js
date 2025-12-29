// src/admin/stores/testimonialStore.js
import { create } from 'zustand';
import api from './api';

const useTestimonialStore = create((set, get) => ({
  testimonials: [],
  currentTestimonial: null,
  pagination: { page: 1, limit: 20, total: 0, pages: 0 },
  loading: false,
  error: null,

  fetchTestimonials: async (params = {}) => {
    set({ loading: true, error: null });
    try {
      const response = await api.get('/admin/testimonials', { params });
      set({
        testimonials: response.data.data,
        pagination: response.data.pagination,
        loading: false,
      });
    } catch (error) {
      set({
        error: error.response?.data?.error || 'Failed to fetch testimonials',
        loading: false,
      });
    }
  },

  fetchTestimonialById: async (id) => {
    set({ loading: true, error: null });
    try {
      const response = await api.get(`/admin/testimonials/${id}`);
      set({ currentTestimonial: response.data.data, loading: false });
      return response.data.data;
    } catch (error) {
      set({
        error: error.response?.data?.error || 'Failed to fetch testimonial',
        loading: false,
      });
      throw error;
    }
  },

  approveTestimonial: async (id) => {
    set({ loading: true, error: null });
    try {
      const response = await api.put(`/admin/testimonials/${id}/approve`);
      set((state) => ({
        testimonials: state.testimonials.map((t) =>
          t._id === id ? response.data.data : t
        ),
        loading: false,
      }));
      return response.data.data;
    } catch (error) {
      set({
        error: error.response?.data?.error || 'Failed to approve testimonial',
        loading: false,
      });
      throw error;
    }
  },

  rejectTestimonial: async (id, rejectionReason) => {
    set({ loading: true, error: null });
    try {
      const response = await api.put(`/admin/testimonials/${id}/reject`, {
        rejectionReason,
      });
      set((state) => ({
        testimonials: state.testimonials.map((t) =>
          t._id === id ? response.data.data : t
        ),
        loading: false,
      }));
      return response.data.data;
    } catch (error) {
      set({
        error: error.response?.data?.error || 'Failed to reject testimonial',
        loading: false,
      });
      throw error;
    }
  },

  publishTestimonial: async (id) => {
    set({ loading: true, error: null });
    try {
      const response = await api.put(`/admin/testimonials/${id}/publish`);
      set((state) => ({
        testimonials: state.testimonials.map((t) =>
          t._id === id ? response.data.data : t
        ),
        loading: false,
      }));
      return response.data.data;
    } catch (error) {
      set({
        error: error.response?.data?.error || 'Failed to publish testimonial',
        loading: false,
      });
      throw error;
    }
  },

  deleteTestimonial: async (id) => {
    set({ loading: true, error: null });
    try {
      await api.delete(`/admin/testimonials/${id}`);
      set((state) => ({
        testimonials: state.testimonials.filter((t) => t._id !== id),
        loading: false,
      }));
    } catch (error) {
      set({
        error: error.response?.data?.error || 'Failed to delete testimonial',
        loading: false,
      });
      throw error;
    }
  },
}));

export default useTestimonialStore;









