import { useEffect, useState } from 'react'
import { getRollSettings, saveRollSettings } from '../utils/storage'
import { DEFAULT_ROLL_SETTINGS } from '../utils/sliderConfig'

export function useRollSettings() {
  const [rollSettings, setRollSettings] = useState(DEFAULT_ROLL_SETTINGS)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    let cancelled = false
    getRollSettings()
      .then((saved) => {
        if (!cancelled && saved) {
          setRollSettings({ ...DEFAULT_ROLL_SETTINGS, ...saved })
        }
      })
      .catch(() => {})
      .finally(() => !cancelled && setLoaded(true))
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    if (loaded) saveRollSettings(rollSettings)
  }, [rollSettings, loaded])

  return { rollSettings, setRollSettings }
}
