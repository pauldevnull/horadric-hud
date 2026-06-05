import { create } from "zustand";

interface OverlayState {
  isLocked: boolean;
  isEditing: boolean;
  opacity: number;
  toggleLock: () => void;
  setEditing: (v: boolean) => void;
  setOpacity: (value: number) => void;
}

export const useOverlayStore = create<OverlayState>((set) => ({
  isLocked: false,
  isEditing: false,
  opacity: 95,
  toggleLock: () => set((s) => ({ isLocked: !s.isLocked })),
  setEditing: (v) => set({ isEditing: v }),
  setOpacity: (value) => set({ opacity: value }),
}));
