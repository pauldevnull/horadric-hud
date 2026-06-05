import { TerrorZone } from "../../data/terrorZones";

const TIER: Record<TerrorZone["tier"], { border: string; bg: string; text: string }> = {
  S: { border: "rgba(220,160,30,0.8)",  bg: "rgba(220,160,30,0.14)", text: "#e4bc48" },
  A: { border: "rgba(50,195,115,0.75)", bg: "rgba(40,180,100,0.11)", text: "#52ca7c" },
  B: { border: "rgba(85,145,230,0.7)",  bg: "rgba(75,125,215,0.11)", text: "#7aaef2" },
  C: { border: "rgba(170,160,145,0.5)", bg: "rgba(150,140,125,0.08)", text: "#a8a29a" },
  D: { border: "rgba(90,78,62,0.5)",    bg: "rgba(70,58,44,0.08)",  text: "#6e6050" },
};

const FONT = '"Cinzel", "Palatino Linotype", Georgia, serif';

export function TierBadge({ tier, dimmed = false }: { tier: TerrorZone["tier"]; dimmed?: boolean }) {
  const s = TIER[tier];
  return (
    <span style={{
      fontFamily: FONT,
      fontSize: 12,
      fontWeight: 700,
      letterSpacing: "0.05em",
      padding: "2px 7px",
      borderRadius: 2,
      border: `1px solid ${s.border}`,
      background: s.bg,
      color: s.text,
      opacity: dimmed ? 0.5 : 1,
      flexShrink: 0,
    }}>
      {tier}
    </span>
  );
}
