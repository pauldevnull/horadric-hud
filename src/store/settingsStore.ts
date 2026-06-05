import { create } from "zustand";
import { persist } from "zustand/middleware";

interface SettingsState {
  d2rwToken: string;
  d2rwContact: string;
  mfRaw: number;
  setD2rwToken: (token: string) => void;
  setD2rwContact: (email: string) => void;
  setMfRaw: (mf: number) => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      d2rwToken: "",
      d2rwContact: "",
      mfRaw: 0,
      setD2rwToken: (token) => set({ d2rwToken: token }),
      setD2rwContact: (email) => set({ d2rwContact: email }),
      setMfRaw: (mf) => set({ mfRaw: mf }),
    }),
    { name: "horadric-hud-settings" }
  )
);
