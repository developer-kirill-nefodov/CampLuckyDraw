import { useMemo } from 'react'
import { motion } from 'framer-motion'
import SliderCard from './SliderCard'
import SliderMarker from './SliderMarker'
import { useRollAnimation } from '../../hooks/useRollAnimation'
import { TRAVEL, GAP, buildSequence } from '../../utils/sliderConfig'
import { SLIDER_EASINGS, easeOutQuint } from '../../utils/easing'

export default function RollSlider({ pool, winner, decoy, settings, soundEnabled, onFinish }) {
  const intrigue = !!(settings.intrigue && decoy)
  const baseIdx = TRAVEL[settings.speed] ?? TRAVEL.normal
  const winnerIdx = intrigue ? baseIdx + 1 : baseIdx
  const length = winnerIdx + 8
  const durationMs = (settings.durationSec ?? 6) * 1000
  const easing = SLIDER_EASINGS[settings.easing] || easeOutQuint

  const sequence = useMemo(
    () => buildSequence({ pool, winner, decoy, baseIdx, length, intrigue }),
    [pool, winner, decoy, baseIdx, length, intrigue],
  )

  const { viewportRef, trackRef, landed } = useRollAnimation({
    sequence,
    winnerIdx,
    intrigue,
    durationMs,
    easing,
    soundEnabled,
    onFinish,
  })

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center px-4">
      <motion.div
        ref={viewportRef}
        className="marquee-mask glass relative w-full max-w-[1900px] overflow-hidden rounded-3xl py-12"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 180, damping: 22 }}
      >
        <SliderMarker />
        <div ref={trackRef} className="flex will-change-transform" style={{ gap: GAP }}>
          {sequence.map((p, i) => (
            <SliderCard key={i} participant={p} isWinner={landed && i === winnerIdx} />
          ))}
        </div>
      </motion.div>
    </div>
  )
}
