import { create } from "zustand";
import { scrapeTerrorZones } from "../features/tz/tzApi";
import { findZoneByAreaName, TerrorZone } from "../data/terrorZones";

type FetchStatus = "idle" | "loading" | "ok" | "error";

interface TzState {
  currentZone: TerrorZone | null;
  nextZone: TerrorZone | null;
  status: FetchStatus;
  fetch: () => Promise<void>;
  advance: () => void;
}

export const useTzStore = create<TzState>((set) => ({
  currentZone: null,
  nextZone: null,
  status: "idle",

  advance: () => set(state => ({ currentZone: state.nextZone, nextZone: null })),

  fetch: async () => {
    set({ status: "loading" });
    try {
      const { currentAreaNames, nextAreaNames } = await scrapeTerrorZones();
      const newCurrent = currentAreaNames.length ? (findZoneByAreaName(currentAreaNames[0]) ?? null) : null;
      const newNext    = nextAreaNames.length    ? (findZoneByAreaName(nextAreaNames[0])    ?? null) : null;
      set(state => ({
        status: "ok",
        currentZone: newCurrent,
        // Reject the scraped next zone if it matches the zone that was JUST current —
        // diablo2.io sometimes serves stale data for a minute or two after the hour change,
        // causing the old current zone to appear as "next". Show — instead until :90s retry.
        nextZone: newNext?.id !== newCurrent?.id && newNext?.id !== state.currentZone?.id
          ? newNext
          : null,
      }));
    } catch (e) {
      console.error("[TZ] fetch failed:", e);
      set({ status: "error" });
    }
  },
}));
