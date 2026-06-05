export type D2Class = "sorceress" | "paladin" | "necromancer" | "barbarian" | "amazon" | "assassin" | "druid";

export interface Breakpoint {
  pct: number;
  frames: number;
  common?: boolean; // commonly targeted threshold
}

export interface ClassBreakpoints {
  id: D2Class;
  label: string;
  fcr: Breakpoint[];
  fhr: Breakpoint[];
  fbr: Breakpoint[];
}

export const CLASS_BREAKPOINTS: Record<D2Class, ClassBreakpoints> = {
  sorceress: {
    id: "sorceress",
    label: "Sorceress",
    fcr: [
      { pct: 0, frames: 13 },
      { pct: 9, frames: 12 },
      { pct: 20, frames: 11 },
      { pct: 37, frames: 10 },
      { pct: 63, frames: 9, common: true },
      { pct: 105, frames: 8, common: true },
      { pct: 200, frames: 7 },
    ],
    fhr: [
      { pct: 0, frames: 15 },
      { pct: 5, frames: 14 },
      { pct: 9, frames: 13 },
      { pct: 14, frames: 12 },
      { pct: 20, frames: 11 },
      { pct: 30, frames: 10 },
      { pct: 42, frames: 9 },
      { pct: 60, frames: 8 },
      { pct: 86, frames: 7, common: true },
      { pct: 142, frames: 6 },
      { pct: 280, frames: 5 },
    ],
    fbr: [
      { pct: 0, frames: 7 },
      { pct: 7, frames: 6 },
      { pct: 15, frames: 5 },
      { pct: 27, frames: 4 },
      { pct: 48, frames: 3 },
      { pct: 86, frames: 2, common: true },
    ],
  },
  paladin: {
    id: "paladin",
    label: "Paladin",
    fcr: [
      { pct: 0, frames: 15 },
      { pct: 9, frames: 14 },
      { pct: 18, frames: 13 },
      { pct: 30, frames: 12 },
      { pct: 48, frames: 11 },
      { pct: 75, frames: 10, common: true },
      { pct: 125, frames: 9, common: true },
    ],
    fhr: [
      { pct: 0, frames: 9 },
      { pct: 7, frames: 8 },
      { pct: 15, frames: 7 },
      { pct: 27, frames: 6 },
      { pct: 48, frames: 5, common: true },
      { pct: 86, frames: 4, common: true },
      { pct: 200, frames: 3 },
    ],
    fbr: [
      { pct: 0, frames: 5 },
      { pct: 13, frames: 4 },
      { pct: 32, frames: 3, common: true },
      { pct: 86, frames: 2, common: true },
    ],
  },
  necromancer: {
    id: "necromancer",
    label: "Necromancer",
    fcr: [
      { pct: 0, frames: 15 },
      { pct: 9, frames: 14 },
      { pct: 18, frames: 13 },
      { pct: 30, frames: 12 },
      { pct: 48, frames: 11 },
      { pct: 75, frames: 10, common: true },
      { pct: 125, frames: 9, common: true },
    ],
    fhr: [
      { pct: 0, frames: 13 },
      { pct: 5, frames: 12 },
      { pct: 10, frames: 11 },
      { pct: 16, frames: 10 },
      { pct: 26, frames: 9 },
      { pct: 39, frames: 8 },
      { pct: 56, frames: 7 },
      { pct: 86, frames: 6, common: true },
      { pct: 152, frames: 5 },
    ],
    fbr: [
      { pct: 0, frames: 5 },
      { pct: 13, frames: 4 },
      { pct: 32, frames: 3, common: true },
      { pct: 86, frames: 2, common: true },
    ],
  },
  barbarian: {
    id: "barbarian",
    label: "Barbarian",
    fcr: [
      { pct: 0, frames: 13 },
      { pct: 9, frames: 12 },
      { pct: 20, frames: 11 },
      { pct: 37, frames: 10 },
      { pct: 63, frames: 9, common: true },
      { pct: 105, frames: 8 },
      { pct: 200, frames: 7 },
    ],
    fhr: [
      { pct: 0, frames: 9 },
      { pct: 7, frames: 8 },
      { pct: 15, frames: 7 },
      { pct: 27, frames: 6 },
      { pct: 48, frames: 5, common: true },
      { pct: 86, frames: 4, common: true },
      { pct: 200, frames: 3 },
    ],
    fbr: [
      { pct: 0, frames: 5 },
      { pct: 13, frames: 4 },
      { pct: 32, frames: 3, common: true },
      { pct: 86, frames: 2, common: true },
    ],
  },
  amazon: {
    id: "amazon",
    label: "Amazon",
    fcr: [
      { pct: 0, frames: 17 },
      { pct: 7, frames: 15 },
      { pct: 14, frames: 13 },
      { pct: 22, frames: 12 },
      { pct: 32, frames: 11 },
      { pct: 48, frames: 10 },
      { pct: 68, frames: 9, common: true },
      { pct: 99, frames: 8 },
      { pct: 152, frames: 7 },
    ],
    fhr: [
      { pct: 0, frames: 11 },
      { pct: 6, frames: 10 },
      { pct: 13, frames: 9 },
      { pct: 20, frames: 8 },
      { pct: 32, frames: 7 },
      { pct: 52, frames: 6, common: true },
      { pct: 86, frames: 5, common: true },
      { pct: 174, frames: 4 },
      { pct: 600, frames: 3 },
    ],
    fbr: [
      { pct: 0, frames: 5 },
      { pct: 13, frames: 4 },
      { pct: 32, frames: 3, common: true },
      { pct: 86, frames: 2, common: true },
    ],
  },
  assassin: {
    id: "assassin",
    label: "Assassin",
    fcr: [
      { pct: 0, frames: 16 },
      { pct: 8, frames: 14 },
      { pct: 16, frames: 12 },
      { pct: 27, frames: 10 },
      { pct: 42, frames: 8, common: true },
      { pct: 65, frames: 6, common: true },
    ],
    fhr: [
      { pct: 0, frames: 9 },
      { pct: 7, frames: 8 },
      { pct: 15, frames: 7 },
      { pct: 27, frames: 6 },
      { pct: 48, frames: 5, common: true },
      { pct: 86, frames: 4, common: true },
      { pct: 200, frames: 3 },
    ],
    fbr: [
      { pct: 0, frames: 5 },
      { pct: 13, frames: 4 },
      { pct: 32, frames: 3, common: true },
      { pct: 86, frames: 2, common: true },
    ],
  },
  druid: {
    id: "druid",
    label: "Druid",
    fcr: [
      { pct: 0, frames: 13 },
      { pct: 4, frames: 12 },
      { pct: 10, frames: 11 },
      { pct: 19, frames: 10 },
      { pct: 30, frames: 9, common: true },
      { pct: 46, frames: 8 },
      { pct: 68, frames: 7, common: true },
      { pct: 99, frames: 6 },
    ],
    fhr: [
      { pct: 0, frames: 13 },
      { pct: 5, frames: 12 },
      { pct: 10, frames: 11 },
      { pct: 16, frames: 10 },
      { pct: 26, frames: 9 },
      { pct: 39, frames: 8 },
      { pct: 56, frames: 7 },
      { pct: 86, frames: 6, common: true },
      { pct: 152, frames: 5 },
    ],
    fbr: [
      { pct: 0, frames: 5 },
      { pct: 13, frames: 4 },
      { pct: 32, frames: 3, common: true },
      { pct: 86, frames: 2, common: true },
    ],
  },
};

export const CLASS_ORDER: D2Class[] = [
  "sorceress", "paladin", "necromancer", "barbarian", "amazon", "assassin", "druid",
];
