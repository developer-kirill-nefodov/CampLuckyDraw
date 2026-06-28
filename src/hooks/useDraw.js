import { useCallback, useEffect, useRef, useState } from 'react'
import { pickRandom } from '../utils/random'
import { unlockAudio, playFanfare } from '../utils/sound'
import { fireConfetti } from '../utils/confetti'

const SLIDER_REVEAL_DELAY = 500

export function useDraw({ activeParticipants, participants, winnerIds, rollSettings, onWin, soundEnabled }) {
  const [isRolling, setIsRolling] = useState(false)
  const [roll, setRoll] = useState(null)
  const [showSlider, setShowSlider] = useState(false)
  const [finalWinner, setFinalWinner] = useState(null)

  const soundRef = useRef(soundEnabled)
  soundRef.current = soundEnabled

  useEffect(() => {
    if (!isRolling) {
      setShowSlider(false)
      return
    }
    const tm = setTimeout(() => setShowSlider(true), SLIDER_REVEAL_DELAY)
    return () => clearTimeout(tm)
  }, [isRolling])

  const start = useCallback(() => {
    if (isRolling || activeParticipants.length === 0) return
    unlockAudio()

    const winner = pickRandom(activeParticipants)

    let decoy = null
    if (rollSettings.intrigue) {
      const previousWinners = participants.filter((p) => winnerIds.has(p.id))
      if (previousWinners.length) decoy = pickRandom(previousWinners)
    }

    setFinalWinner(null)
    setRoll({ pool: activeParticipants, winner, decoy, settings: rollSettings })
    setIsRolling(true)
  }, [isRolling, activeParticipants, participants, winnerIds, rollSettings])

  const finish = useCallback(() => {
    setRoll((current) => {
      if (current) {
        onWin(current.winner)
        setFinalWinner(current.winner)
        if (soundRef.current) playFanfare()
        fireConfetti()
      }
      return null
    })
    setIsRolling(false)
  }, [onWin])

  const closeWinner = useCallback(() => setFinalWinner(null), [])

  return { isRolling, roll, showSlider, finalWinner, start, finish, closeWinner }
}
