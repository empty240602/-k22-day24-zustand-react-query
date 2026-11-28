import { create } from "zustand";

export const useProductStore = create((set) => ({
  searchText: "",
  filter: "all",
  favoriteIds: [],
  setSearchText: (text) => {
    set({ searchText: text });
  },
  setFilter: (filter) => {
    set({ filter: filter });
  },
  toggleFavorite: (id) => {
    set((state) => {
      const isFavorite = state.favoriteIds.includes(id);

      return {
        favoriteIds: isFavorite
          ? state.favoriteIds.filter((item) => item !== id)
          : [...state.favoriteIds, id],
      };
    });
  },
}));
