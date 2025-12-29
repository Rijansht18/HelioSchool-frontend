// src/stores/newsStore.js - Zustand store for news state
import { create } from "zustand";

const useNewsStore = create((set) => ({
  // State
  selectedNews: null,
  filters: {
    search: "",
    page: 1,
    limit: 12,
  },
  
  // Actions
  setSelectedNews: (news) => set({ selectedNews: news }),
  clearSelectedNews: () => set({ selectedNews: null }),
  
  setFilters: (filters) =>
    set((state) => ({
      filters: { ...state.filters, ...filters },
    })),
  
  resetFilters: () =>
    set({
      filters: {
        search: "",
        page: 1,
        limit: 12,
      },
    }),
}));

export default useNewsStore;









