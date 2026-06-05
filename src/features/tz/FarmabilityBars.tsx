import type { CSSProperties } from "react";
import { TerrorZone } from "../../data/terrorZones";

const ROWS: { key: keyof TerrorZone["ratings"]; label: string }[] = [
  { key: "density",       label: "Density" },
  { key: "bosses",        label: "Bosses"  },
  { key: "layout",        label: "Layout"  },
  { key: "runePotential", label: "Runes"   },
  { key: "mfPotential",  label: "MF"      },
];

const FONT = '"Cinzel", "Palatino Linotype", Georgia, serif';

const PIP_FILLED: CSSProperties = {
  width: 22,
  height: 6,
  borderRadius: 1,
  background: "linear-gradient(180deg, rgba(205,168,42,0.95) 0%, rgba(152,112,22,0.95) 100%)",
  boxShadow: "0 0 5px rgba(205,168,42,0.22)",
};

const PIP_EMPTY: CSSProperties = {
  width: 22,
  height: 6,
  borderRadius: 1,
  background: "rgba(26,15,7,0.8)",
  border: "1px solid rgba(78,52,14,0.38)",
};

export function FarmabilityBars({ ratings }: { ratings: TerrorZone["ratings"] }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
      {ROWS.map(({ key, label }) => (
        <div key={key} style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{
            fontFamily: FONT,
            fontSize: 9,
            fontWeight: 600,
            letterSpacing: "0.14em",
            color: "rgba(188,148,56,0.42)",
            width: 46,
            flexShrink: 0,
          }}>
            {label.toUpperCase()}
          </span>
          <div style={{ display: "flex", gap: 3 }}>
            {[1, 2, 3, 4, 5].map((pip) => (
              <div key={pip} style={pip <= ratings[key] ? PIP_FILLED : PIP_EMPTY} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
