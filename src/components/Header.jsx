import { PartyPopper, Sparkles, Settings } from 'lucide-react'
import { useI18n } from '../i18n'

export default function Header({ total, remaining, onOpenSettings }) {
  const { t } = useI18n()
  return (
    <header className="flex items-center justify-between gap-4 px-6 py-3">
      <div className="flex items-center gap-3">
        <span className="animate-floaty text-4xl drop-shadow-lg">
          <PartyPopper className="h-10 w-10 text-yellow-300" />
        </span>
        <h1 className="text-3xl font-extrabold tracking-tight drop-shadow-md md:text-4xl">
          {t('app.title')}
        </h1>
        <Sparkles className="h-7 w-7 animate-twinkle text-pink-200" />
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden items-center gap-3 sm:flex">
          <Badge label={t('header.participants')} value={total} />
          <Badge label={t('header.remaining')} value={remaining} accent />
        </div>
        <button
          onClick={onOpenSettings}
          title={t('header.settings')}
          className="glass rounded-2xl p-3 transition hover:scale-105 hover:bg-white/25 active:scale-95"
        >
          <Settings className="h-7 w-7" />
        </button>
      </div>
    </header>
  )
}

function Badge({ label, value, accent }) {
  return (
    <div
      className={`glass rounded-2xl px-4 py-2 text-center ${
        accent ? 'ring-2 ring-yellow-300/60' : ''
      }`}
    >
      <div className="text-2xl font-bold leading-none">{value}</div>
      <div className="text-xs uppercase tracking-wide text-white/80">{label}</div>
    </div>
  )
}
