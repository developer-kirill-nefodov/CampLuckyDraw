import { Play } from 'lucide-react'
import { useI18n } from '../i18n'

export default function Controls({ onStart, canStart, isRolling }) {
  const { t } = useI18n()
  return (
    <div className="flex justify-center px-6 py-2">
      <button
        onClick={onStart}
        disabled={!canStart || isRolling}
        className="flex items-center gap-3 rounded-full bg-gradient-to-r from-amber-400 to-pink-500 px-14 py-4 text-3xl font-extrabold text-white shadow-xl transition hover:scale-105 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100"
      >
        <Play className="h-8 w-8 fill-current" />
        {isRolling ? t('controls.rolling') : t('controls.start')}
      </button>
    </div>
  )
}
