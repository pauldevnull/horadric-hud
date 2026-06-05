import { create } from "zustand";
import { CLASS_ORDER, type D2Class } from "../data/breakpoints";

interface BreakpointState {
  visible: boolean;
  classIndex: number;
  selectedClass: D2Class;
  toggle: () => void;
  nextClass: () => void;
}

export const useBreakpointStore = create<BreakpointState>((set, get) => ({
  visible: false,
  classIndex: 0,
  get selectedClass() { return CLASS_ORDER[get().classIndex]; },
  toggle: () => set(s => ({ visible: !s.visible })),
  nextClass: () => set(s => ({ classIndex: (s.classIndex + 1) % CLASS_ORDER.length })),
}));
