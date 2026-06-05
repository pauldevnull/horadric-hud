import { invoke } from "@tauri-apps/api/core";
import { Lock, Unlock, Minus, GripVertical } from "lucide-react";
import { useOverlayStore } from "../store/overlayStore";

export function TitleBar() {
  const { isLocked, toggleLock } = useOverlayStore();

  function handleDragStart() {
    if (!isLocked) invoke("start_window_drag");
  }

  async function handleMinimize() {
    const { getCurrentWindow } = await import("@tauri-apps/api/window");
    getCurrentWindow().hide();
  }

  return (
    <div className="flex items-center gap-1 px-2 py-1.5 bg-stone-900/80 border-b border-stone-700/50 rounded-t-xl select-none">
      <div
        onMouseDown={handleDragStart}
        className={`flex items-center gap-1.5 flex-1 cursor-grab active:cursor-grabbing ${isLocked ? "cursor-not-allowed opacity-40" : ""}`}
      >
        <GripVertical size={14} className="text-stone-500" />
        <span className="text-xs font-semibold tracking-widest text-amber-500/80 uppercase">
          Horadric HUD
        </span>
      </div>

      <div className="no-drag flex items-center gap-1">
        <button
          onClick={toggleLock}
          title={isLocked ? "Unlock layout" : "Lock layout"}
          className="p-1 rounded text-stone-400 hover:text-amber-400 hover:bg-stone-700/60 transition-colors"
        >
          {isLocked ? <Lock size={12} /> : <Unlock size={12} />}
        </button>
        <button
          onClick={handleMinimize}
          title="Hide (Ctrl+Shift+C to show)"
          className="p-1 rounded text-stone-400 hover:text-red-400 hover:bg-stone-700/60 transition-colors"
        >
          <Minus size={12} />
        </button>
      </div>
    </div>
  );
}
