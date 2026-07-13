# Camp Lucky Draw

An offline, projector-ready **random winner picker by photos**. Upload the photos of the
participants, run an animated draw, reveal the winner full screen. Runs entirely in the browser —
no server, no database, no internet, no accounts.

### ▶️ [Open the live app](https://developer-kirill-nefodov.github.io/CampLuckyDraw/)

`https://developer-kirill-nefodov.github.io/CampLuckyDraw/`

---

## Overview

The host uploads a batch of photos and presses **Start**. A CS2-case-style reel scrolls past a
center marker and decelerates onto the winner, who is then revealed full screen with confetti and
a fanfare and excluded from the following rounds — so a long event runs without touching the
settings again.

The interface is built for a stage or a projector (16:9, large controls) and is available in
**English, Russian and Ukrainian**, with English as the default.

---

## Features

- **Bulk photo upload** — pick many images at once; each name is taken from the file name
  (`Anna Smith.jpg` → "Anna Smith"; underscores and dashes become spaces).
- **Fair draw** — the winner is chosen up front with `Math.random`; the animation only
  visualizes a result that has already been decided.
- **CS2-style reel** — a horizontal strip of photos scrolls past a center marker and smoothly
  decelerates onto the winner, who is highlighted with a crown, a gold frame and a glow.
- **Intrigue mode** — optionally a past winner appears near the end and the reel creeps slowly
  past them to the real winner, for extra suspense (continuous, no freeze).
- **Configurable draw** — speed, animation curve, duration (3–20 s) and the intrigue flag, all
  in a dialog; the settings are persisted.
- **Full-screen reveal** — dimmed background, large centered photo, confetti and a fanfare;
  closes on click.
- **Persistent storage (IndexedDB)** — photos (as blobs), names and winners survive reloads and
  stay for the whole event; nobody has to be added twice.
- **Participant management** — in the settings: rename, mark as winner, return to the pool, or
  delete any entry.
- **Generated sounds** — a tick on every card change and a victory fanfare, synthesized with the
  Web Audio API (no external mp3), with a toggle and a first-gesture unlock.
- **Looping strip** — an infinite, slowly scrolling marquee of everyone in the pool.

---

## Tech Stack

- **React** + **Vite**
- **Tailwind CSS**
- **Framer Motion** — UI transitions
- **Lucide React** — icons
- **canvas-confetti** — celebration
- **Web Audio API** — sounds
- **IndexedDB** — offline persistence

---

## Getting Started

```bash
npm install
npm run dev      # development server
npm run build    # production build → dist/
```

`vite.config.js` sets `base: './'`, so the production build can be opened **directly from
`dist/index.html`** (double-click) without a server. For the most reliable persistence, serve the
build via `npm run preview` or `npx serve dist`, so the origin stays stable (`http://localhost`).

Open the app in **Chrome** or **Edge**.

---

## How It Works

1. Open the settings → **Add participant** and select as many photos as you need.
2. The uploaded entries appear in the looping strip at the bottom.
3. Press **Start** — the surroundings blur, then the reel launches.
4. The reel spins fast, decelerates and lands on the winner picked before the animation began.
5. The winner is revealed full screen with confetti and a fanfare; click to close.
6. The winner joins the winners set and is excluded from the following rounds.
7. Everything is saved automatically and restored on the next reload.

---

## Architecture

The app is a thin composition layer (`App.jsx`) built from focused hooks and components.

**Hooks** (`src/hooks/`)
- `useParticipants` — the pool, the winners, the derived sets and the IndexedDB persistence
- `useDraw` — the draw state machine: start, finish, reveal, close
- `useRollAnimation` — the reel animation on `requestAnimationFrame`
- `useRollSettings` — the draw settings, persisted
- `useFullscreen`, `useSound`, `useAudioUnlock`

**Utilities** (`src/utils/`)
- `easing.js` — easing curves and the intrigue easing builder
- `animate.js` — a cancellable `requestAnimationFrame` tween
- `sliderConfig.js` — the reel constants and the sequence builder
- `confetti.js`, `random.js`, `storage.js` (IndexedDB), `sound.js`, `fileHelpers.js`

**Components** (`src/components/`)
- top level — `Header`, `Controls`, `MainStage`, `WinnerStage`, `BackgroundDecorations`
- `participants/` — `ParticipantGrid`, `ParticipantCard`
- `slider/` — `RollSlider`, `SliderCard`, `SliderMarker`
- `settings/` — `SettingsMenu`, `ParticipantManager`, `ParticipantRow`, `LanguageSwitcher`
- `rollSettings/` — `RollSettingsDialog`
- `ui/` — reusable primitives: `MenuButton`, `IconButton`, `Segmented`, `Toggle`, `Field`

**i18n** (`src/i18n/`) — flat-key dictionaries for EN / RU / UA, with a small context and hook.

---

## Data Model

```js
Participant = {
  id: string,        // derived from the file name (stable across reloads)
  name: string,      // taken from the file name, editable
  fileName: string,
  blob: Blob,        // stored in IndexedDB
  imageUrl: string,  // object URL, for display
}
```

The active pool is everyone who has not won yet:

```js
activeParticipants = participants.filter(p => !winnerIds.has(p.id))
```

---

## Notes

- No backend, database, authentication or internet access at runtime.
- The data lives in the browser's IndexedDB, for the profile the app is opened in.
- Participant names are user data and are never translated.
