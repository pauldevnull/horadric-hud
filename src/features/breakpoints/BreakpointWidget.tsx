import { useEffect, useMemo } from "react";
import type { CSSProperties } from "react";
import { useBreakpointStore } from "../../store/breakpointStore";
import { CLASS_BREAKPOINTS, CLASS_ORDER, type Breakpoint } from "../../data/breakpoints";
import { IAS_DATA, computeIASBreakpoints, type IASBreakpoint } from "../../data/ias";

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

function IasRow({ bp }: { bp: IASBreakpoint }) {
  return (
    <div style={{ display: "flex", gap: 4, alignItems: "baseline" }}>
      <span style={{
        fontFamily: "system-ui, sans-serif",
        fontSize: 12,
        color: "#9ca3af",
        textShadow: "0 1px 4px rgba(0,0,0,0.9)",
        minWidth: 34,
        textAlign: "right",
      }}>
        {bp.ias}%
      </span>
      <span style={{ fontSize: 10, color: "#4b5563" }}>→</span>
      <span style={{
        fontFamily: "system-ui, sans-serif",
        fontSize: 12,
        color: "#9ca3af",
        textShadow: "0 1px 4px rgba(0,0,0,0.9)",
        minWidth: 22,
      }}>
        {bp.frames}f
      </span>
    </div>
  );
}

export function BreakpointWidget() {
  const { visible, classIndex, weaponIndex, toggle, nextClass, nextWeapon } = useBreakpointStore();

  useEffect(() => {
    (async () => {
      try {
        const { register } = await import("@tauri-apps/plugin-global-shortcut");
        await register("Ctrl+Shift+B", (e) => { if (e.state === "Pressed") toggle(); });
        await register("Ctrl+Shift+F", (e) => { if (e.state === "Pressed") nextClass(); });
        await register("Ctrl+Shift+G", (e) => { if (e.state === "Pressed") nextWeapon(); });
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
          await unregister("Ctrl+Shift+G");
        } catch {}
      })();
    };
  }, [toggle, nextClass, nextWeapon]);

  const classId = CLASS_ORDER[classIndex];
  const classData = CLASS_BREAKPOINTS[classId];
  const iasClassData = IAS_DATA[classId];
  const weapon = iasClassData.weapons[weaponIndex];
  const iasBreakpoints = useMemo(
    () => computeIASBreakpoints(weapon.baseFrames ?? iasClassData.baseFrames, weapon.wsm),
    [iasClassData.baseFrames, weapon]
  );
  const wsmLabel = weapon.wsm === 0 ? "wsm 0" : weapon.wsm > 0 ? `wsm +${weapon.wsm}` : `wsm ${weapon.wsm}`;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8, alignItems: "flex-end" }}>
      <div style={SECTION_LABEL}>
        BREAKPOINTS <span style={{ ...HINT, opacity: 0.6 }}>(Ctrl+Shift+B)</span>
      </div>
      {visible && (
        <>
          <div style={{ display: "flex", flexDirection: "column", gap: 1, alignItems: "flex-end" }}>
            <div style={CLASS_NAME}>{classData.label}</div>
            <div style={HINT}>Ctrl+Shift+F · next class</div>
          </div>
          <div style={{ display: "flex", gap: 20 }}>
            <BpColumn label="FCR" breakpoints={classData.fcr} />
            <BpColumn label="FHR" breakpoints={classData.fhr} />
            <BpColumn label="FBR" breakpoints={classData.fbr} />
          </div>

          <div style={{ width: "100%", height: 1, background: "#292524", margin: "2px 0" }} />

          <div style={{ display: "flex", flexDirection: "column", gap: 1, alignItems: "flex-end" }}>
            <div style={SECTION_LABEL}>
              IAS — {weapon.label}{" "}
              <span style={{ ...HINT, opacity: 0.5 }}>{wsmLabel}</span>
            </div>
            <div style={HINT}>Ctrl+Shift+G · next weapon</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 1, alignItems: "flex-end" }}>
            {iasBreakpoints.map(bp => <IasRow key={bp.ias} bp={bp} />)}
          </div>
        </>
      )}
    </div>
  );
}
