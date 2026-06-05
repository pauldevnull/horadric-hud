import { useEffect, useRef, useState } from "react";
import { useTzStore } from "../../store/tzStore";
import { type Immunity } from "../../data/terrorZones";

// ─── Audio ────────────────────────────────────────────────────────────────────

function playTZChime() {
  try {
    const ctx = new AudioContext();
    // Short ascending C-major arpeggio: C5 → E5 → G5
    [523, 659, 784].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = "sine";
      osc.frequency.value = freq;
      const t = ctx.currentTime + i * 0.09;
      gain.gain.setValueAtTime(0.28, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.55);
      osc.start(t);
      osc.stop(t + 0.55);
    });
  } catch {
    // AudioContext blocked by browser policy — skip silently
  }
}

// ─── Countdown helpers ─────────────────────────────────────────────────────────

// TZs change every 30 minutes: at :00 and :30 of each hour.
function msUntilNextTZ(): number {
  const now = new Date();
  const next = new Date(now);
  if (now.getMinutes() < 30) {
    next.setMinutes(30, 0, 0);
  } else {
    next.setHours(next.getHours() + 1, 0, 0, 0);
  }
  return next.getTime() - now.getTime();
}

function fmtCountdown(ms: number): string {
  const s = Math.floor(ms / 1000);
  const m = Math.floor(s / 60).toString().padStart(2, "0");
  const sec = (s % 60).toString().padStart(2, "0");
  return `${m}:${sec}`;
}

function useCountdown() {
  const [ms, setMs] = useState(msUntilNextTZ);
  useEffect(() => {
    const id = setInterval(() => setMs(msUntilNextTZ()), 1000);
    return () => clearInterval(id);
  }, []);
  return ms;
}

// ─── Styles ────────────────────────────────────────────────────────────────────

const LABEL: React.CSSProperties = {
  fontFamily: "system-ui, sans-serif",
  fontSize: 14,
  fontWeight: 400,
  color: "#c8a878",
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  textShadow: "0 1px 4px rgba(0,0,0,0.9)",
  whiteSpace: "nowrap",
};

const ZONE: React.CSSProperties = {
  fontFamily: "system-ui, sans-serif",
  fontSize: 22,
  fontWeight: 600,
  color: "#c084fc",
  textShadow: "0 1px 4px rgba(0,0,0,0.9)",
  lineHeight: 1.2,
  whiteSpace: "nowrap",
};

const META: React.CSSProperties = {
  fontFamily: "system-ui, sans-serif",
  fontSize: 13,
  fontWeight: 400,
  color: "#c8a878",
  textShadow: "0 1px 3px rgba(0,0,0,0.9)",
  whiteSpace: "nowrap",
  opacity: 0.85,
};

// ─── Immunity badges ───────────────────────────────────────────────────────────

const TIER_COLOR: Record<string, string> = {
  S: "#e4bc48",
  A: "#52ca7c",
  B: "#7aaef2",
  C: "#a8a29a",
  D: "#6e6050",
};

const IMM: Record<Immunity, { color: string; label: string }> = {
  fire:     { color: "#f87171", label: "Fire"     },
  cold:     { color: "#93c5fd", label: "Cold"     },
  lightning:{ color: "#fde047", label: "Lightning"},
  poison:   { color: "#86efac", label: "Poison"   },
  physical: { color: "#d1d5db", label: "Physical" },
};

function ImmunityBadges({ immunities }: { immunities: Immunity[] }) {
  if (!immunities.length) return null;
  return (
    <div style={{ display: "flex", gap: 6, justifyContent: "flex-end", alignItems: "baseline" }}>
      <span style={{ fontFamily: "system-ui, sans-serif", fontSize: 12, color: "#c8a878", textShadow: "0 1px 4px rgba(0,0,0,0.9)", opacity: 0.8 }}>
        Immunities:
      </span>
      {immunities.map(imm => (
        <span key={imm} style={{
          fontFamily: "system-ui, sans-serif",
          fontSize: 12,
          fontWeight: 600,
          color: IMM[imm].color,
          textShadow: "0 1px 4px rgba(0,0,0,0.9)",
        }}>
          {IMM[imm].label}
        </span>
      ))}
    </div>
  );
}

// ─── Widget ────────────────────────────────────────────────────────────────────

export function TerrorZoneWidget() {
  const { currentZone, nextZone, status, fetch, advance } = useTzStore();
  const timeLeft = useCountdown();
  const hasAdvanced = useRef(false);

  // When the timer hits zero, immediately swap zones without waiting for the API.
  // The scheduled fetches at :30s and :90s will populate the real next zone shortly after.
  useEffect(() => {
    if (timeLeft <= 1000 && !hasAdvanced.current && currentZone) {
      hasAdvanced.current = true;
      advance();
      playTZChime();
    }
    if (timeLeft > 5_000) {
      hasAdvanced.current = false; // reset guard for the next hour
    }
  }, [timeLeft, advance, currentZone]);

  useEffect(() => {
    fetch();

    let t1: ReturnType<typeof setTimeout> | undefined;
    let t2: ReturnType<typeof setTimeout> | undefined;
    let t3: ReturnType<typeof setTimeout> | undefined;

    // diablo2.io publishes next-zone data ~45s after each TZ boundary.
    // Fetch at 45s to catch it as soon as it lands; retry at 65s if the first was too early.
    function scheduleTZFetches() {
      const msUntil = msUntilNextTZ();
      t1 = setTimeout(fetch, msUntil + 45_000);   // 45s after boundary — data should be live
      t2 = setTimeout(fetch, msUntil + 65_000);   // retry in case 45s was slightly early
      t3 = setTimeout(scheduleTZFetches, msUntil + 65_001); // re-arm for next boundary
    }

    scheduleTZFetches();

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [fetch]);

  if (status === "idle" || (status === "loading" && !currentZone)) return null;
  if (status === "error") return <div style={ZONE}>Could not reach diablo2.io</div>;
  if (!currentZone) return null;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 2, alignItems: "flex-end", textAlign: "right" }}>
      <div style={{ ...LABEL, display: "flex", gap: 10 }}>
        <span>Terror Zone</span>
        <span>{fmtCountdown(timeLeft)}</span>
      </div>
      <div style={ZONE}>{currentZone.name}</div>
      <ImmunityBadges immunities={currentZone.immunities} />
      <div style={META}>
        Farm Score: {currentZone.score}/100 · <span style={{ color: TIER_COLOR[currentZone.tier], fontWeight: 700 }}>{currentZone.tier}</span>
      </div>

      <div style={{ ...LABEL, marginTop: 10 }}>Next</div>
      {nextZone && nextZone.id !== currentZone.id ? (
        <>
          <div style={{ ...ZONE, opacity: 0.75 }}>{nextZone.name}</div>
          <ImmunityBadges immunities={nextZone.immunities} />
          <div style={{ ...META, opacity: 0.6 }}>
            Farm Score: {nextZone.score}/100 · <span style={{ color: TIER_COLOR[nextZone.tier], fontWeight: 700 }}>{nextZone.tier}</span>
          </div>
        </>
      ) : (
        <div style={{ ...ZONE, opacity: 0.35 }}>—</div>
      )}
    </div>
  );
}
