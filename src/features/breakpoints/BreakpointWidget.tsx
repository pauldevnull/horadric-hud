import { useEffect } from "react";
import type { CSSProperties } from "react";
import { useBreakpointStore } from "../../store/breakpointStore";
import { CLASS_BREAKPOINTS, CLASS_ORDER, type Breakpoint } from "../../data/breakpoints";

const SECTION_LABEL: CSSProperties = {
  fontFamily: "system-ui, sans-serif",
  fontSize: 12,
  fontWeight: 400,
  color: "#c8a878",
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  textShadow: "0 1px 4px rgba(0,0,0,0.9)",
  whiteSpace: "nowrap",
  marginBottom: 2,
};

const CLASS_NAME: CSSProperties = {
  fontFamily: "system-ui, sans-serif",
  fontSize: 18,
  fontWeight: 600,
  color: "#c084fc",
  letterSpacing: "0.06em",
  textTransform: "uppercase",
  textShadow: "0 1px 4px rgba(0,0,0,0.9)",
  whiteSpace: "nowrap",
};

const HINT: CSSProperties = {
  fontFamily: "system-ui, sans-serif",
  fontSize: 10,
  color: "#c8a878",
  opacity: 0.4,
  textShadow: "0 1px 4px rgba(0,0,0,0.9)",
  whiteSpace: "nowrap",
};

function BpRow({ bp }: { bp: Breakpoint }) {
  const color = bp.common ? "#e4bc48" : "#9ca3af";
  return (
    <div style={{ display: "flex", gap: 4, alignItems: "baseline" }}>
      <span style={{
        fontFamily: "system-ui, sans-serif",
        fontSize: 12,
        color,
        textShadow: "0 1px 4px rgba(0,0,0,0.9)",
        minWidth: 34,
        textAlign: "right",
        fontWeight: bp.common ? 700 : 400,
      }}>
        {bp.pct}%
      </span>
      <span style={{ fontSize: 10, color: "#4b5563" }}>→</span>
      <span style={{
        fontFamily: "system-ui, sans-serif",
        fontSize: 12,
        fontWeight: bp.common ? 700 : 400,
        color,
        textShadow: "0 1px 4px rgba(0,0,0,0.9)",
        minWidth: 22,
      }}>
        {bp.frames}f
      </span>
    </div>
  );
}

function BpColumn({ label, breakpoints }: { label: string; breakpoints: Breakpoint[] }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
      <div style={SECTION_LABEL}>{label}</div>
      {breakpoints.map(bp => <BpRow key={bp.pct} bp={bp} />)}
    </div>
  );
}

export function BreakpointWidget() {
  const { visible, classIndex, toggle, nextClass } = useBreakpointStore();

  useEffect(() => {
    (async () => {
      try {
        const { register } = await import("@tauri-apps/plugin-global-shortcut");
        await register("Ctrl+Shift+B", (e) => { if (e.state === "Pressed") toggle(); });
        await register("Ctrl+Shift+F", (e) => { if (e.state === "Pressed") nextClass(); });
      } catch {
        // Not in Tauri or shortcut already registered
      }
    })();

    return () => {
      (async () => {
        try {
          const { unregister } = await import("@tauri-apps/plugin-global-shortcut");
          await unregister("Ctrl+Shift+B");
          await unregister("Ctrl+Shift+F");
        } catch {}
      })();
    };
  }, [toggle, nextClass]);

  if (!visible) return null;

  const classId = CLASS_ORDER[classIndex];
  const classData = CLASS_BREAKPOINTS[classId];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8, alignItems: "flex-start" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
        <div style={CLASS_NAME}>{classData.label}</div>
        <div style={HINT}>Ctrl+Shift+F · next class</div>
      </div>
      <div style={{ display: "flex", gap: 20 }}>
        <BpColumn label="FCR" breakpoints={classData.fcr} />
        <BpColumn label="FHR" breakpoints={classData.fhr} />
      </div>
    </div>
  );
}
