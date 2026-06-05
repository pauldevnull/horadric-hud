import { useState } from "react";
import { X, ExternalLink } from "lucide-react";
import { useSettingsStore } from "../store/settingsStore";

interface Props {
  onClose: () => void;
}

export function SettingsModal({ onClose }: Props) {
  const { d2rwToken, d2rwContact, mfRaw, setD2rwToken, setD2rwContact, setMfRaw } = useSettingsStore();
  const [token, setToken] = useState(d2rwToken);
  const [contact, setContact] = useState(d2rwContact);
  const [mf, setMf] = useState(mfRaw.toString());

  function save() {
    setD2rwToken(token.trim());
    setD2rwContact(contact.trim());
    const parsed = parseInt(mf, 10);
    setMfRaw(isNaN(parsed) || parsed < 0 ? 0 : Math.min(parsed, 800));
    onClose();
  }

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/60 rounded-xl">
      <div className="flex flex-col gap-3 w-full max-w-xs mx-3 bg-stone-900 border border-stone-700 rounded-xl p-4 shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-stone-200">Settings</h2>
          <button
            onClick={onClose}
            className="p-0.5 rounded text-stone-500 hover:text-stone-200 transition-colors"
          >
            <X size={14} />
          </button>
        </div>

        <hr className="border-stone-700" />

        {/* Terror Zone API */}
        <div className="flex flex-col gap-2">
          <p className="text-xs font-medium text-stone-300">Terror Zone — d2runewizard.com</p>
          <p className="text-[10px] text-stone-500 leading-relaxed">
            Horadric HUD fetches the current terror zone from the community tracker. A free API
            token is required.{" "}
            <a
              href="https://d2runewizard.com/integration"
              target="_blank"
              rel="noreferrer"
              className="text-amber-400 underline inline-flex items-center gap-0.5"
            >
              Get token <ExternalLink size={9} />
            </a>
          </p>

          <div className="flex flex-col gap-1">
            <label className="text-[10px] text-stone-400">API Token</label>
            <input
              type="password"
              value={token}
              onChange={(e) => setToken(e.target.value)}
              placeholder="Paste your token here"
              className="bg-stone-800 border border-stone-700 rounded px-2 py-1.5 text-xs text-stone-200 placeholder:text-stone-600 focus:outline-none focus:border-amber-500/60"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[10px] text-stone-400">Contact Email (required by API)</label>
            <input
              type="email"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="your@email.com"
              className="bg-stone-800 border border-stone-700 rounded px-2 py-1.5 text-xs text-stone-200 placeholder:text-stone-600 focus:outline-none focus:border-amber-500/60"
            />
          </div>
        </div>

        <hr className="border-stone-700" />

        {/* Magic Find */}
        <div className="flex flex-col gap-1">
          <p className="text-xs font-medium text-stone-300">Magic Find</p>
          <div className="flex items-center gap-2">
            <input
              type="number"
              min={0}
              max={800}
              value={mf}
              onChange={(e) => setMf(e.target.value)}
              placeholder="0"
              className="w-24 bg-stone-800 border border-stone-700 rounded px-2 py-1.5 text-xs text-stone-200 placeholder:text-stone-600 focus:outline-none focus:border-amber-500/60"
            />
            <span className="text-[10px] text-stone-500">% (0 to hide widget)</span>
          </div>
        </div>

        <hr className="border-stone-700" />

        <button
          onClick={save}
          className="bg-amber-600 hover:bg-amber-500 text-black text-xs font-semibold py-1.5 rounded transition-colors"
        >
          Save
        </button>
      </div>
    </div>
  );
}
