import { useCallback, useState } from 'react'
import { unlockAudio } from '../utils/sound'

export function useSound() {
  const [soundEnabled, setSoundEnabled] = useState(true)

  const toggleSound = useCallback(() => {
    unlockAudio()
    setSoundEnabled((s) => !s)
  }, [])

  return { soundEnabled, toggleSound }
}
