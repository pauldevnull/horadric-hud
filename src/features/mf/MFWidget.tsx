import type { CSSProperties } from "react";
import { useSettingsStore } from "../../store/settingsStore";

const LABEL: CSSProperties = {
  fontFamily: "system-ui, sans-serif",
  fontSize: 12,
  fontWeight: 400,
  color: "#c8a878",
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  textShadow: "0 1px 4px rgba(0,0,0,0.9)",
  whiteSpace: "nowrap",
};

const RARITY: CSSProperties = {
  fontFamily: "system-ui, sans-serif",
  fontSize: 12,
  color: "#9ca3af",
  textShadow: "0 1px 4px rgba(0,0,0,0.9)",
  minWidth: 40,
  textAlign: "left",
};

const VALUE: CSSProperties = {
  fontFamily: "system-ui, sans-serif",
  fontSize: 12,
  fontWeight: 700,
  color: "#e4bc48",
  textShadow: "0 1px 4px rgba(0,0,0,0.9)",
  minWidth: 30,
  textAlign: "right",
};

const DIM: CSSProperties = {
  fontFamily: "system-ui, sans-serif",
  fontSize: 10,
  color: "#6b7280",
  textShadow: "0 1px 4px rgba(0,0,0,0.9)",
  minWidth: 30,
  textAlign: "right",
};

function effUnique(mf: number) { return Math.floor(mf * 250 / (mf + 250)); }
function effSet(mf: number)    { return Math.floor(mf * 500 / (mf + 500)); }
function effRare(mf: number)   { return Math.floor(mf * 600 / (mf + 600)); }

export function MFWidget() {
  const { mfRaw } = useSettingsStore();
  if (!mfRaw) return null;

  const rows: { label: string; eff: number }[] = [
    { label: "Unique", eff: effUnique(mfRaw) },
    { label: "Set",    eff: effSet(mfRaw)    },
    { label: "Rare",   eff: effRare(mfRaw)   },
    { label: "Magic",  eff: mfRaw            },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 4, alignItems: "flex-end" }}>
      <div style={LABEL}>MF — {mfRaw}%</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
        {rows.map(({ label, eff }) => (
          <div key={label} style={{ display: "flex", gap: 8, alignItems: "baseline", justifyContent: "flex-end" }}>
            <span style={RARITY}>{label}</span>
            <span style={VALUE}>{eff}%</span>
            {eff < mfRaw && (
              <span style={DIM}>({mfRaw - eff} lost)</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
