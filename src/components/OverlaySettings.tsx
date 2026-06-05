import { useState } from "react";
import { X } from "lucide-react";
import { useBreakpointStore } from "../store/breakpointStore";
import { useSettingsStore } from "../store/settingsStore";
import { CLASS_ORDER, CLASS_BREAKPOINTS } from "../data/breakpoints";

interface Props {
  onClose: () => void;
}

export function OverlaySettings({ onClose }: Props) {
  const { classIndex, setClassIndex } = useBreakpointStore();
  const { mfRaw, setMfRaw } = useSettingsStore();
  const [mf, setMf] = useState(mfRaw === 0 ? "" : mfRaw.toString());

  function save() {
    const parsed = parseInt(mf, 10);
    setMfRaw(isNaN(parsed) || parsed < 0 ? 0 : Math.min(parsed, 800));
    onClose();
  }

  return (
    <div style={{
      position: "absolute",
      top: "50%",
      left: "50%",
      transform: "translate(-50%, -50%)",
      zIndex: 100,
      background: "rgba(28, 25, 23, 0.96)",
      border: "1px solid rgba(120, 100, 60, 0.4)",
      borderRadius: 14,
      padding: "20px 24px",
      display: "flex",
      flexDirection: "column",
      gap: 16,
      minWidth: 280,
      boxShadow: "0 8px 40px rgba(0,0,0,0.8)",
      fontFamily: "system-ui, sans-serif",
    }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontSize: 13, fontWeight: 600, color: "#c8a878", letterSpacing: "0.1em", textTransform: "uppercase" }}>
          Character Setup
        </span>
        <button
          onClick={save}
          style={{ background: "none", border: "none", cursor: "pointer", color: "#6b7280", padding: 2, lineHeight: 0 }}
          onMouseEnter={e => (e.currentTarget.style.color = "#d1d5db")}
          onMouseLeave={e => (e.currentTarget.style.color = "#6b7280")}
        >
          <X size={14} />
        </button>
      </div>

      {/* Class selector */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <span style={{ fontSize: 10, color: "#9ca3af", letterSpacing: "0.08em", textTransform: "uppercase" }}>Class</span>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {CLASS_ORDER.map((classId, i) => {
            const selected = i === classIndex;
            return (
              <button
                key={classId}
                onClick={() => setClassIndex(i)}
                style={{
                  background: selected ? "rgba(192, 132, 252, 0.15)" : "rgba(255,255,255,0.04)",
                  border: `1px solid ${selected ? "rgba(192, 132, 252, 0.5)" : "rgba(255,255,255,0.08)"}`,
                  borderRadius: 6,
                  padding: "4px 10px",
                  cursor: "pointer",
                  fontSize: 11,
                  fontWeight: selected ? 700 : 400,
                  color: selected ? "#c084fc" : "#9ca3af",
                  letterSpacing: "0.05em",
                  transition: "all 0.1s",
                  fontFamily: "system-ui, sans-serif",
                }}
                onMouseEnter={e => { if (!selected) e.currentTarget.style.color = "#d1d5db"; }}
                onMouseLeave={e => { if (!selected) e.currentTarget.style.color = "#9ca3af"; }}
              >
                {CLASS_BREAKPOINTS[classId].label}
              </button>
            );
          })}
        </div>
      </div>

      {/* MF input */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <span style={{ fontSize: 10, color: "#9ca3af", letterSpacing: "0.08em", textTransform: "uppercase" }}>Magic Find</span>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <input
            type="number"
            min={0}
            max={800}
            value={mf}
            onChange={e => setMf(e.target.value)}
            placeholder="0"
            onKeyDown={e => { if (e.key === "Enter") save(); }}
            style={{
              width: 80,
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: 6,
              padding: "5px 10px",
              fontSize: 13,
              color: "#e4bc48",
              fontFamily: "system-ui, sans-serif",
              outline: "none",
            }}
          />
          <span style={{ fontSize: 11, color: "#6b7280" }}>% raw MF</span>
        </div>
      </div>

      {/* Save */}
      <button
        onClick={save}
        style={{
          background: "rgba(180, 130, 40, 0.2)",
          border: "1px solid rgba(228, 188, 72, 0.3)",
          borderRadius: 7,
          padding: "7px 0",
          cursor: "pointer",
          fontSize: 11,
          fontWeight: 700,
          color: "#e4bc48",
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          fontFamily: "system-ui, sans-serif",
          transition: "background 0.1s",
        }}
        onMouseEnter={e => (e.currentTarget.style.background = "rgba(180, 130, 40, 0.35)")}
        onMouseLeave={e => (e.currentTarget.style.background = "rgba(180, 130, 40, 0.2)")}
      >
        Save &amp; Close
      </button>

      <span style={{ fontSize: 9, color: "#4b5563", textAlign: "center", letterSpacing: "0.05em" }}>
        Ctrl+Shift+S to open / close
      </span>
    </div>
  );
}
