# Camp Lucky Draw

An offline, projector-ready **random winner picker by photos** for a summer camp.
Runs entirely in the browser — no server, no database, no internet, no accounts.

### ▶️ [Open the live app](https://developer-kirill-nefodov.github.io/CampLuckyDraw/)

`https://developer-kirill-nefodov.github.io/CampLuckyDraw/`

---

## Overview

Camp Lucky Draw lets a host upload the participants' photos, run a CS2-case-style animated draw,
reveal the winner full-screen on a projector, and automatically exclude that participant from the
next rounds. Everything — photos, names and winners — is stored locally and persists for the
whole camp season.

The interface is built for a stage/projector setting (16:9, large controls) and is available
in **English, Russian and Ukrainian**, with English as the default.

---

## Features

- **Bulk photo upload** — pick many images at once; each name is taken from the file
  name (`Anna Smith.jpg` → "Anna Smith", underscores/dashes become spaces).
- **Fair draw** — the winner is chosen up front with `Math.random`; the animation only
  visualizes the already-decided result.
- **CS2-style reel** — a horizontal strip of photos scrolls past a center marker and smoothly
  decelerates onto the winner, who is highlighted with a crown, gold frame and glow.
- **Intrigue mode** — optionally, a past winner appears near the end and the reel
  creeps slowly past them to the real winner for extra suspense (continuous, no freeze).
- **Configurable draw** — speed, animation curve, duration (3–20 s) and the intrigue flag,
  all in a dialog; settings are persisted.
- **Full-screen winner** — dimmed background, large centered photo, confetti and a fanfare;
  closes on click.
- **Persistent storage (IndexedDB)** — photos (as blobs), names and winners survive reloads
  and stay for the whole season; no need to re-add anyone.
- **Participant management** — in settings: rename, mark as winner / return to the game, or
  delete each participant.
- **Generated sounds** — tick on each card change and a victory fanfare, synthesized with the
  Web Audio API (no external mp3); a toggle and first-gesture unlock are included.
- **Looping participants strip** — an infinite, slowly-scrolling marquee of all participants.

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
`dist/index.html`** on Windows (double-click) without a server. For the most reliable
persistence, serve the build via `npm run preview` or `npx serve dist` so the origin stays
stable (`http://localhost`).

Open the app in **Chrome** or **Edge**.

---

## How It Works

1. Open settings → **Add participant** and select many photos.
2. The uploaded entries appear in the looping strip at the bottom.
3. Press **Start** — the surroundings blur, then the reel launches.
4. The reel spins fast, decelerates and lands on the pre-chosen winner.
5. The winner is shown full-screen with confetti and a fanfare; click to close.
6. The winner is added to the winners set and excluded from later rounds.
7. Everything is saved automatically and restored on reload.

---

## Architecture

The app is a thin composition layer (`App.jsx`) built from focused hooks and components.

**Hooks** (`src/hooks/`)
- `useParticipants` — participants, winners, derived sets and IndexedDB persistence
- `useDraw` — draw state machine: start, finish, reveal, close
- `useRollAnimation` — requestAnimationFrame reel animation
- `useRollSettings` — draw settings with persistence
- `useFullscreen`, `useSound`, `useAudioUnlock`

**Utilities** (`src/utils/`)
- `easing.js` — easing curves + the intrigue easing builder
- `animate.js` — a cancellable `requestAnimationFrame` tween
- `sliderConfig.js` — reel constants and sequence builder
- `confetti.js`, `random.js`, `storage.js` (IndexedDB), `sound.js`, `fileHelpers.js`

**Components** (`src/components/`)
- top level — `Header`, `Controls`, `MainStage`, `WinnerStage`, `BackgroundDecorations`
- `participants/` — `ParticipantGrid`, `ParticipantCard`
- `slider/` — `RollSlider`, `SliderCard`, `SliderMarker`
- `settings/` — `SettingsMenu`, `ParticipantManager`, `ParticipantRow`, `LanguageSwitcher`
- `rollSettings/` — `RollSettingsDialog`
- `ui/` — reusable primitives: `MenuButton`, `IconButton`, `Segmented`, `Toggle`, `Field`

**i18n** (`src/i18n/`) — flat-key dictionaries for EN / RU / UA with a small context + hook.

---

## Data Model

```js
Participant = {
  id: string,        // derived from file name (stable across reloads)
  name: string,      // from the file name, editable
  fileName: string,
  blob: Blob,        // stored in IndexedDB
  imageUrl: string,  // object URL for display
}
```

The active pool is everyone who has not won yet:

```js
activeParticipants = participants.filter(p => !winnerIds.has(p.id))
```

---

## Notes
- No backend, database, authentication or internet access at runtime.
- Data lives in the browser's IndexedDB for the profile where the app is opened.
- Participant names are user data and are never translated.
