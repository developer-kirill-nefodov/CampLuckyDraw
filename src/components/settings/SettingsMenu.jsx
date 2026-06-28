import { AnimatePresence, motion } from 'framer-motion'
import {
  X,
  Upload,
  Maximize,
  Minimize,
  RotateCcw,
  Trash2,
  SlidersHorizontal,
} from 'lucide-react'
import { useI18n } from '../../i18n'
import MenuButton from '../ui/MenuButton'
import IconButton from '../ui/IconButton'
import ParticipantManager from './ParticipantManager'
import LanguageSwitcher from './LanguageSwitcher'

export default function SettingsMenu({
  open,
  onClose,
  onUpload,
  onOpenRollSettings,
  onFullscreen,
  onReset,
  onClearAll,
  isFullscreen,
  isRolling,
  hasWinners,
  hasParticipants,
  participants = [],
  winnerIds,
  onToggleWinner,
  onDeleteParticipant,
  onRename,
}) {
  const { t } = useI18n()

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-40 bg-black/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          <motion.aside
            className="fixed right-0 top-0 z-50 flex h-full w-80 max-w-[88vw] flex-col gap-3 overflow-hidden border-l border-white/20 bg-indigo-950/95 p-5 shadow-2xl backdrop-blur-md"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.25 }}
          >
            <div className="mb-2 flex items-center justify-between">
              <h2 className="text-2xl font-bold">{t('settings.title')}</h2>
              <IconButton onClick={onClose} title={t('settings.close')}>
                <X className="h-6 w-6" />
              </IconButton>
            </div>

            <label className="flex cursor-pointer items-center gap-3 rounded-2xl bg-white/95 px-5 py-4 text-lg font-bold text-indigo-700 shadow transition hover:bg-white">
              <Upload className="h-6 w-6" />
              {t('settings.upload')}
              <input
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={(e) => {
                  if (e.target.files?.length) onUpload(e.target.files)
                  e.target.value = ''
                }}
              />
            </label>

            <ParticipantManager
              participants={participants}
              winnerIds={winnerIds}
              isRolling={isRolling}
              onToggleWinner={onToggleWinner}
              onDeleteParticipant={onDeleteParticipant}
              onRename={onRename}
            />

            <div className="my-1 h-px bg-white/15" />

            <MenuButton onClick={onOpenRollSettings} title={t('settings.rollHint')}>
              <SlidersHorizontal className="h-6 w-6" />
              {t('settings.roll')}
            </MenuButton>

            <MenuButton onClick={onFullscreen}>
              {isFullscreen ? (
                <Minimize className="h-6 w-6" />
              ) : (
                <Maximize className="h-6 w-6" />
              )}
              {isFullscreen ? t('settings.exitFullscreen') : t('settings.fullscreen')}
            </MenuButton>

            <div className="my-1 h-px bg-white/15" />

            <MenuButton onClick={onReset} disabled={!hasWinners || isRolling} danger>
              <RotateCcw className="h-6 w-6" />
              {t('settings.reset')}
            </MenuButton>

            <MenuButton
              onClick={onClearAll}
              disabled={!hasParticipants || isRolling}
              danger
            >
              <Trash2 className="h-6 w-6" />
              {t('settings.clear')}
            </MenuButton>

            <LanguageSwitcher />
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
