import { useEffect, useRef, useState } from 'react'
import {
  CARD,
  STEP,
  INTRIGUE_EXTRA_MS,
  REVEAL_HOLD_MS,
  LANDING_JITTER,
} from '../utils/sliderConfig'
import { buildIntrigueEase } from '../utils/easing'
import { tween } from '../utils/animate'
import { playTick } from '../utils/sound'

export function useRollAnimation({
  sequence,
  winnerIdx,
  intrigue,
  durationMs,
  easing,
  soundEnabled,
  onFinish,
}) {
  const viewportRef = useRef(null)
  const trackRef = useRef(null)
  const [landed, setLanded] = useState(false)

  const soundRef = useRef(soundEnabled)
  soundRef.current = soundEnabled

  useEffect(() => {
    const viewport = viewportRef.current
    const track = trackRef.current
    if (!viewport || !track) return

    const center = viewport.clientWidth / 2
    const offset0 = center - CARD / 2
    const winTarget = center - (winnerIdx * STEP + CARD / 2)

    let lastIndex = -1
    const onUpdate = (off) => {
      track.style.transform = `translate3d(${off}px, 0, 0)`
      const idx = Math.round((center - off - CARD / 2) / STEP)
      if (idx !== lastIndex && idx >= 0 && idx < sequence.length) {
        lastIndex = idx
        if (soundRef.current) playTick()
      }
    }

    const plan = intrigue
      ? {
          to: winTarget,
          duration: durationMs + INTRIGUE_EXTRA_MS,
          ease: buildIntrigueEase(1 / winnerIdx),
        }
      : {
          to: winTarget + (Math.random() * 2 - 1) * LANDING_JITTER,
          duration: durationMs,
          ease: easing,
        }

    let active = true
    let holdTimer = 0
    const anim = tween({ from: offset0, onUpdate, ...plan })

    anim.promise.then(() => {
      if (!active) return
      setLanded(true)
      holdTimer = setTimeout(onFinish, REVEAL_HOLD_MS)
    })

    return () => {
      active = false
      anim.cancel()
      clearTimeout(holdTimer)
    }
  }, [sequence, winnerIdx, intrigue, durationMs, easing, onFinish])

  return { viewportRef, trackRef, landed }
}
