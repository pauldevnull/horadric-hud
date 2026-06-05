import { useOverlayStore } from "../store/overlayStore";

export function OpacitySlider() {
  const { opacity, setOpacity } = useOverlayStore();

  return (
    <div className="flex items-center gap-2 px-3 py-1">
      <span className="text-[10px] text-stone-500 w-12 shrink-0">Opacity</span>
      <input
        type="range"
        min={20}
        max={100}
        value={opacity}
        onChange={(e) => setOpacity(Number(e.target.value))}
        className="flex-1 h-1 accent-amber-500 cursor-pointer"
      />
      <span className="text-[10px] text-stone-500 w-7 text-right">{opacity}%</span>
    </div>
  );
}
