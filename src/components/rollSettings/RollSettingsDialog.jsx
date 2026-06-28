import { AnimatePresence, motion } from 'framer-motion'
import { X, Volume2, VolumeX, Sparkles } from 'lucide-react'
import { useI18n } from '../../i18n'
import IconButton from '../ui/IconButton'
import Field from '../ui/Field'
import Segmented from '../ui/Segmented'
import Toggle from '../ui/Toggle'

export default function RollSettingsDialog({
  open,
  onClose,
  soundEnabled,
  onToggleSound,
  settings,
  onChange,
}) {
  const { t } = useI18n()

  const set = (patch) => onChange({ ...settings, ...patch })

  const speeds = [
    { value: 'slow', label: t('roll.speedSlow') },
    { value: 'normal', label: t('roll.speedNormal') },
    { value: 'fast', label: t('roll.speedFast') },
  ]
  const anims = [
    { value: 'smooth', label: t('roll.animSmooth') },
    { value: 'gentle', label: t('roll.animGentle') },
    { value: 'sharp', label: t('roll.animSharp') },
  ]

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="thin-scroll flex max-h-[90vh] w-full max-w-md flex-col gap-5 overflow-y-auto rounded-3xl border border-white/15 bg-indigo-950/95 p-6 shadow-2xl backdrop-blur-md"
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">{t('roll.title')}</h2>
              <IconButton onClick={onClose} title={t('settings.close')}>
                <X className="h-6 w-6" />
              </IconButton>
            </div>

            <Field label={t('roll.sound')}>
              <button
                onClick={onToggleSound}
                className={`flex items-center gap-2 rounded-2xl px-4 py-2 font-bold transition ${
                  soundEnabled
                    ? 'bg-emerald-400 text-emerald-950 hover:bg-emerald-300'
                    : 'bg-white/15 text-white hover:bg-white/25'
                }`}
              >
                {soundEnabled ? (
                  <Volume2 className="h-5 w-5" />
                ) : (
                  <VolumeX className="h-5 w-5" />
                )}
                {soundEnabled ? t('roll.soundOn') : t('roll.soundOff')}
              </button>
            </Field>

            <Field label={t('roll.speed')}>
              <Segmented
                options={speeds}
                value={settings.speed}
                onSelect={(speed) => set({ speed })}
              />
            </Field>

            <Field label={t('roll.anim')}>
              <Segmented
                options={anims}
                value={settings.easing}
                onSelect={(easing) => set({ easing })}
              />
            </Field>

            <Field label={`${t('roll.duration')}: ${settings.durationSec} ${t('roll.sec')}`}>
              <input
                type="range"
                min="3"
                max="20"
                step="0.5"
                value={settings.durationSec}
                onChange={(e) => set({ durationSec: Number(e.target.value) })}
                className="w-full accent-yellow-400"
              />
            </Field>

            <button
              onClick={() => set({ intrigue: !settings.intrigue })}
              title={t('roll.intrigueHint')}
              className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition ${
                settings.intrigue
                  ? 'border-yellow-300/60 bg-yellow-400/15'
                  : 'border-white/10 bg-white/5 hover:bg-white/10'
              }`}
            >
              <Sparkles
                className={`mt-0.5 h-6 w-6 shrink-0 ${
                  settings.intrigue ? 'text-yellow-300' : 'text-white/60'
                }`}
              />
              <span className="flex-1">
                <span className="flex items-center gap-2 font-bold">
                  {t('roll.intrigue')}
                  <Toggle on={settings.intrigue} />
                </span>
                <span className="mt-1 block text-sm text-white/70">
                  {t('roll.intrigueHint')}
                </span>
              </span>
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
