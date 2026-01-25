import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";

interface AppState {
  isInitialized: boolean;
  setInitialized: (value: boolean) => void;
}

export const useAppStore = create<AppState>()(
  devtools(
    persist(
      (set) => ({
        isInitialized: false,
        setInitialized: (value) => set({ isInitialized: value }),
      }),
      {
        name: "app-storage",
      }
    )
  )
);
