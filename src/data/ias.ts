import type { D2Class } from "./breakpoints";

export interface WeaponType {
  label: string;
  wsm: number;
  baseFrames?: number; // overrides class default (e.g. Amazon bow vs melee)
}

export interface IASClassData {
  baseFrames: number;
  weapons: WeaponType[];
}

export interface IASBreakpoint {
  ias: number;
  frames: number;
}

// EIAS = floor(120 * IAS / (120 + IAS)) - WSM, clamped to [-15, 75]
// frames = floor(256 * baseFrames / (256 + EIAS))
// Breakpoints are the minimum IAS needed to reach each frame tier.
export function computeIASBreakpoints(baseFrames: number, wsm: number): IASBreakpoint[] {
  const result: IASBreakpoint[] = [];
  let lastFrames = Infinity;

  for (let ias = 0; ias <= 250; ias++) {
    const rawEias = Math.floor(120 * ias / (120 + ias)) - wsm;
    const eias = Math.max(-15, Math.min(75, rawEias));
    const frames = Math.floor(256 * baseFrames / (256 + eias));

    if (frames < lastFrames) {
      result.push({ ias, frames });
      lastFrames = frames;
    }
    if (frames <= 4) break;
  }

  return result;
}

export const IAS_DATA: Record<D2Class, IASClassData> = {
  sorceress: {
    baseFrames: 13,
    weapons: [
      { label: "Orb",   wsm: 0 },
      { label: "Wand",  wsm: -20 },
      { label: "Staff", wsm: 10 },
    ],
  },
  paladin: {
    baseFrames: 11,
    weapons: [
      { label: "Phase Blade", wsm: -30 },
      { label: "Flail",       wsm: -10 },
      { label: "Scepter",     wsm: 0 },
      { label: "Mace",        wsm: 0 },
    ],
  },
  necromancer: {
    baseFrames: 13,
    weapons: [
      { label: "Wand",   wsm: -20 },
      { label: "Dagger", wsm: -20 },
      { label: "Staff",  wsm: 10 },
    ],
  },
  barbarian: {
    baseFrames: 9,
    weapons: [
      { label: "Phase Blade",   wsm: -30 },
      { label: "Long Sword",    wsm: -10 },
      { label: "Crystal Sword", wsm: 0 },
      { label: "Berserker Axe", wsm: 0 },
      { label: "Colossus Blade",wsm: 10 }, // Basin Wiki shows 5 — using 10 until confirmed
    ],
  },
  amazon: {
    baseFrames: 11,
    weapons: [
      { label: "Mat Bow",        wsm: -10, baseFrames: 19 },
      { label: "Hydra Bow",      wsm: 10,  baseFrames: 19 },
      { label: "Grand Mat Bow",  wsm: 10,  baseFrames: 19 },
      { label: "Mat Javelin",    wsm: 0 },
      { label: "War Pike",       wsm: 10 },
    ],
  },
  assassin: {
    baseFrames: 8,
    weapons: [
      { label: "Greater Talons", wsm: -30 },
      { label: "Runic Talons",   wsm: -30 },
      { label: "Feral Claws",    wsm: -20 },
      { label: "Suwayyah",       wsm: 0 },
      { label: "Quhab",          wsm: 0 },
    ],
  },
  druid: {
    baseFrames: 11,
    weapons: [
      { label: "Flail",        wsm: -10 },
      { label: "Mace",         wsm: 0 },
      { label: "Archon Staff", wsm: 10 },
    ],
  },
};
