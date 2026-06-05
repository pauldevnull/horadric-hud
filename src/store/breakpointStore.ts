import { create } from "zustand";
import { CLASS_ORDER, type D2Class } from "../data/breakpoints";
import { IAS_DATA } from "../data/ias";

interface BreakpointState {
  visible: boolean;
  classIndex: number;
  weaponIndex: number;
  selectedClass: D2Class;
  toggle: () => void;
  setClassIndex: (i: number) => void;
  nextClass: () => void;
  nextWeapon: () => void;
}

export const useBreakpointStore = create<BreakpointState>((set, get) => ({
  visible: false,
  classIndex: 0,
  weaponIndex: 0,
  get selectedClass() { return CLASS_ORDER[get().classIndex]; },
  toggle: () => set(s => ({ visible: !s.visible })),
  setClassIndex: (i) => set({ classIndex: i, weaponIndex: 0 }),
  nextClass: () => set(s => ({ classIndex: (s.classIndex + 1) % CLASS_ORDER.length, weaponIndex: 0 })),
  nextWeapon: () => set(s => {
    const classId = CLASS_ORDER[s.classIndex];
    const count = IAS_DATA[classId].weapons.length;
    return { weaponIndex: (s.weaponIndex + 1) % count };
  }),
}));
