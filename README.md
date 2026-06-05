# Horadric HUD

A transparent, click-through desktop overlay for **Diablo II: Resurrected**. Horadric HUD sits on top of the game and displays real-time information without requiring you to alt-tab.

> **Battle.net Safe** — Horadric HUD reads no game memory, inspects no processes, captures no screen content, and sends no input to the game. It only displays publicly available web data and locally computed information. All global hotkeys modify the overlay's own state only.

---

## Features

### Terror Zone Tracker
- Current and next terror zone with live countdown timer
- Farm score (0–100) and tier rating (S/A/B/C/D)
- Color-coded immunity display (Fire, Cold, Lightning, Poison, Physical)
- Optimistic zone advance — updates the display the moment the timer hits zero, before the API responds
- Auto-fetches from [diablo2.io](https://diablo2.io) at the right moment after each 30-minute boundary

### Breakpoint Reference
- FCR (Faster Cast Rate) and FHR (Faster Hit Recovery) breakpoints for all 7 classes
- Commonly targeted thresholds highlighted in gold
- Toggle with `Ctrl+Shift+B`, cycle through classes with `Ctrl+Shift+F`

---

## Hotkeys

| Shortcut | Action |
|----------|--------|
| `Ctrl+Shift+C` | Show / hide the entire overlay |
| `Ctrl+Shift+B` | Toggle the breakpoint reference panel |
| `Ctrl+Shift+F` | Cycle to the next class in the breakpoint panel |

---

## Tech Stack

- [Tauri 2](https://tauri.app) — native shell, transparent window, global hotkeys, system tray
- React 18 + TypeScript + Vite
- Zustand — state management
- Tailwind CSS v4
- Rust backend handles all HTTP requests (bypasses CORS)

---

## Building from Source

**Prerequisites:** [Rust](https://rustup.rs), [Node.js](https://nodejs.org) 18+, and the [Tauri prerequisites](https://tauri.app/start/prerequisites/) for your platform.

```bash
npm install
npm run tauri dev      # development
npm run tauri build    # production build
```

---

## License

MIT
