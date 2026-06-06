import { create } from 'zustand';

const useAdminStore = create((set) => ({
  // Dashboard Stats
  stats: null,
  isLoadingStats: false,
  
  setStats: (stats) => set({ stats }),
  setIsLoadingStats: (isLoadingStats) => set({ isLoadingStats }),

  // Selected items for bulk actions
  selectedItems: [],
  
  toggleSelectItem: (id) => set((state) => {
    const selected = state.selectedItems.includes(id)
      ? state.selectedItems.filter(item => item !== id)
      : [...state.selectedItems, id];
    return { selectedItems: selected };
  }),
  
  selectAll: (ids) => set({ selectedItems: ids }),
  
  clearSelection: () => set({ selectedItems: [] }),
  
  // Search and filter state
  searchQuery: '',
  filters: {},
  sortBy: '-createdAt',
  
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  setFilters: (filters) => set({ filters }),
  setSortBy: (sortBy) => set({ sortBy }),
  
  // Reset all
  resetAll: () => set({
    selectedItems: [],
    searchQuery: '',
    filters: {},
    sortBy: '-createdAt',
  }),
}));

export default useAdminStore;