export const CARD = 320
export const GAP = 28
export const STEP = CARD + GAP

export const TRAVEL = { slow: 28, normal: 42, fast: 58 }

export const INTRIGUE_EXTRA_MS = 3500
export const REVEAL_HOLD_MS = 1500
export const LANDING_JITTER = CARD * 0.16

export const DEFAULT_ROLL_SETTINGS = {
  speed: 'normal',
  easing: 'smooth',
  durationSec: 6,
  intrigue: false,
}

export function buildSequence({ pool, winner, decoy, baseIdx, length, intrigue }) {
  const seq = []
  for (let i = 0; i < length; i++) {
    seq.push(pool[Math.floor(Math.random() * pool.length)])
  }
  if (intrigue) {
    seq[baseIdx] = decoy
    seq[baseIdx + 1] = winner
  } else {
    seq[baseIdx] = winner
  }
  return seq
}
