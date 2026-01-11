import { create } from "zustand";

export const useFavoritesStore = create((set, get) => ({
  favorites: [],

  // Add bouquet to favorites
  addFavorite: (bouquet) => {
    const exists = get().favorites.find((b) => b.id === bouquet.id);
    if (!exists) {
      set((state) => ({ favorites: [...state.favorites, bouquet] }));
    }
  },

  // Remove bouquet from favorites
  removeFavorite: (id) =>
    set((state) => ({
      favorites: state.favorites.filter((b) => b.id !== id),
    })),

  // Check if bouquet is favorite
  isFavorite: (id) => {
    return get().favorites.some((b) => b.id === id);
  },
}));
