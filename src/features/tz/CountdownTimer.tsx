import { useEffect, useState } from "react";

function msUntilNextHour(): number {
  const now = new Date();
  const next = new Date(now);
  next.setHours(next.getHours() + 1, 0, 0, 0);
  return next.getTime() - now.getTime();
}

function fmt(ms: number): string {
  const totalSec = Math.floor(ms / 1000);
  const m = Math.floor(totalSec / 60).toString().padStart(2, "0");
  const s = (totalSec % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

export function CountdownTimer({ onExpire }: { onExpire?: () => void }) {
  const [remaining, setRemaining] = useState(msUntilNextHour());

  useEffect(() => {
    const tick = setInterval(() => {
      const ms = msUntilNextHour();
      setRemaining(ms);
      if (ms <= 1000) onExpire?.();
    }, 1000);
    return () => clearInterval(tick);
  }, [onExpire]);

  return (
    <span style={{
      fontFamily: '"Courier New", Courier, monospace',
      fontSize: 11,
      color: "rgba(192,152,38,0.62)",
      fontVariantNumeric: "tabular-nums",
      letterSpacing: "0.04em",
    }}>
      {fmt(remaining)}
    </span>
  );
}
