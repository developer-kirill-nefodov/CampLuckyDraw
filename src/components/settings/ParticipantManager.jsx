import { Users } from 'lucide-react'
import ParticipantRow from './ParticipantRow'
import { useI18n } from '../../i18n'

export default function ParticipantManager({
  participants,
  winnerIds,
  isRolling,
  onToggleWinner,
  onDeleteParticipant,
  onRename,
}) {
  const { t } = useI18n()

  return (
    <section className="mt-1 flex min-h-0 flex-1 flex-col rounded-2xl border border-white/10 bg-black/25 p-3 shadow-inner">
      <div className="mb-3 flex shrink-0 items-center gap-2">
        <Users className="h-5 w-5 text-yellow-200" />
        <h3 className="text-lg font-bold">{t('settings.manage')}</h3>
        <span className="ml-auto rounded-full bg-white/20 px-2.5 py-0.5 text-xs font-semibold">
          {participants.length}
        </span>
      </div>

      {participants.length === 0 ? (
        <p className="text-sm text-white/60">{t('settings.empty')}</p>
      ) : (
        <ul className="thin-scroll flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto pr-1">
          {participants.map((p) => (
            <ParticipantRow
              key={p.id}
              participant={p}
              won={winnerIds?.has(p.id)}
              isRolling={isRolling}
              onToggleWinner={onToggleWinner}
              onDeleteParticipant={onDeleteParticipant}
              onRename={onRename}
            />
          ))}
        </ul>
      )}
    </section>
  )
}
