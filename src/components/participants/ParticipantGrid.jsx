import { Users, ImagePlus } from 'lucide-react'
import ParticipantCard from './ParticipantCard'
import { useI18n } from '../../i18n'

export default function ParticipantGrid({ participants, winnerIds }) {
  const { t } = useI18n()

  const loop = participants.length ? [...participants, ...participants] : []
  const duration = Math.max(14, participants.length * 3.5)

  return (
    <section className="glass flex w-full flex-col rounded-3xl p-3">
      <div className="mb-2 flex items-center gap-2 px-1">
        <Users className="h-5 w-5 text-yellow-200" />
        <h2 className="text-base font-bold">{t('participants.title')}</h2>
        <span className="ml-2 rounded-full bg-white/20 px-2.5 py-0.5 text-xs font-semibold">
          {participants.length}
        </span>
      </div>

      {participants.length === 0 ? (
        <div className="flex h-32 items-center justify-center gap-3 text-white/80 sm:h-40">
          <ImagePlus className="h-7 w-7" />
          <p className="font-semibold">{t('participants.empty')}</p>
        </div>
      ) : (
        <div className="marquee-mask overflow-hidden">
          <div
            className="marquee-track flex gap-4"
            style={{ animationDuration: `${duration}s` }}
          >
            {loop.map((p, i) => (
              <div key={`${p.id}-${i}`} className="h-32 w-32 shrink-0 sm:h-40 sm:w-40">
                <ParticipantCard participant={p} won={winnerIds.has(p.id)} />
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
