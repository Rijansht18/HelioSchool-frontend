// src/admin/stores/dashboardStore.js
import { create } from 'zustand';
import api from './api';

const useDashboardStore = create((set, get) => ({
  stats: null,
  recentActivity: [],
  loading: false,
  error: null,

  fetchStats: async () => {
    set({ loading: true, error: null });
    try {
      const response = await api.get('/admin/dashboard/stats');
      set({ stats: response.data.data, loading: false });
    } catch (error) {
      set({
        error: error.response?.data?.error || 'Failed to fetch dashboard stats',
        loading: false,
      });
    }
  },

  fetchRecentActivity: async (limit = 10) => {
    set({ loading: true, error: null });
    try {
      const response = await api.get('/admin/dashboard/recent-activity', {
        params: { limit },
      });
      set({ recentActivity: response.data.data, loading: false });
    } catch (error) {
      set({
        error: error.response?.data?.error || 'Failed to fetch recent activity',
        loading: false,
      });
    }
  },
}));

export default useDashboardStore;









