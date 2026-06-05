import { create } from "zustand";

interface OverlayState {
  isLocked: boolean;
  opacity: number;
  toggleLock: () => void;
  setOpacity: (value: number) => void;
}

export const useOverlayStore = create<OverlayState>((set) => ({
  isLocked: false,
  opacity: 95,
  toggleLock: () => set((s) => ({ isLocked: !s.isLocked })),
  setOpacity: (value) => set({ opacity: value }),
}));
