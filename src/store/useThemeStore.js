import { create } from "zustand";

export const useThemeStore = create((set) => ({
  theme: "light", // default
  setTheme: (theme) => set({ theme }),
  toggleTheme: () => set((state) => ({ theme: state.theme === "light" ? "dark" : "light" })),
}));
