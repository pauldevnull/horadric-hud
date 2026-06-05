import { create } from "zustand";
import { persist } from "zustand/middleware";

interface SettingsState {
  d2rwToken: string;
  d2rwContact: string;
  setD2rwToken: (token: string) => void;
  setD2rwContact: (email: string) => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      d2rwToken: "",
      d2rwContact: "",
      setD2rwToken: (token) => set({ d2rwToken: token }),
      setD2rwContact: (email) => set({ d2rwContact: email }),
    }),
    { name: "horadric-hud-settings" }
  )
);
