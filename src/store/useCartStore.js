import { create } from "zustand";

export const useCartStore = create((set) => ({
  cart: [],
  addToCart: (bouquet) => set((state) => ({ cart: [...state.cart, bouquet] })),
  removeFromCart: (id) => set((state) => ({ cart: state.cart.filter((item) => item.id !== id) })),
  clearCart: () => set({ cart: [] }),
}));
