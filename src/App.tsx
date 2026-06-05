import { useEffect, useState } from "react";
import { invoke } from "@tauri-apps/api/core";
import { TerrorZoneWidget } from "./features/tz/TerrorZoneWidget";
import { BreakpointWidget } from "./features/breakpoints/BreakpointWidget";
import { MFWidget } from "./features/mf/MFWidget";
import { OverlaySettings } from "./components/OverlaySettings";

function useGameRunning() {
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    async function check() {
      try {
        const running = await invoke<boolean>("is_game_running");
        setIsRunning(running);
      } catch {
        setIsRunning(true);
      }
    }

    check();
    const id = setInterval(check, 3000);
    return () => clearInterval(id);
  }, []);

  return isRunning;
}

function useSettingsShortcut(onToggle: () => void) {
  useEffect(() => {
    (async () => {
      try {
        const { register } = await import("@tauri-apps/plugin-global-shortcut");
        await register("Ctrl+Shift+S", (e) => { if (e.state === "Pressed") onToggle(); });
      } catch {}
    })();
    return () => {
      (async () => {
        try {
          const { unregister } = await import("@tauri-apps/plugin-global-shortcut");
          await unregister("Ctrl+Shift+S");
        } catch {}
      })();
    };
  }, [onToggle]);
}

export default function App() {
  const isGameRunning = useGameRunning();
  const [isEditing, setIsEditing] = useState(false);

  async function openSettings() {
    try { await invoke("set_cursor_passthrough", { passthrough: false }); } catch {}
    setIsEditing(true);
  }

  async function closeSettings() {
    setIsEditing(false);
    try { await invoke("set_cursor_passthrough", { passthrough: true }); } catch {}
  }

  async function toggleSettings() {
    if (isEditing) closeSettings(); else openSettings();
  }

  useSettingsShortcut(toggleSettings);

  if (!isGameRunning) return null;

  return (
    <div className="w-screen h-screen relative overflow-hidden">
      {isEditing && <OverlaySettings onClose={closeSettings} />}
      <div className="absolute top-60 right-60 flex flex-col items-end gap-4">
        <TerrorZoneWidget />
        <MFWidget />
        <BreakpointWidget />
      </div>
    </div>
  );
}
