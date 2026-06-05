import { LucideIcon } from "lucide-react";

interface Props {
  icon: LucideIcon;
  label: string;
  description: string;
}

export function PlaceholderWidget({ icon: Icon, label, description }: Props) {
  return (
    <div className="flex items-start gap-3 p-3 rounded-lg bg-stone-800/40 border border-stone-700/30">
      <div className="p-1.5 rounded-md bg-amber-500/10 text-amber-500/70 shrink-0">
        <Icon size={14} />
      </div>
      <div>
        <p className="text-xs font-medium text-stone-300">{label}</p>
        <p className="text-[11px] text-stone-500 mt-0.5">{description}</p>
      </div>
    </div>
  );
}
