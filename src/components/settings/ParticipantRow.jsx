import { useEffect, useRef, useState } from 'react'
import { Undo2, Trophy, Crown, Pencil, Check, Trash2, MoreVertical } from 'lucide-react'
import { useI18n } from '../../i18n'

export default function ParticipantRow({
  participant,
  won,
  isRolling,
  onToggleWinner,
  onDeleteParticipant,
  onRename,
}) {
  const { t } = useI18n()
  const [editing, setEditing] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [value, setValue] = useState(participant.name)
  const inputRef = useRef(null)

  useEffect(() => {
    if (editing) {
      inputRef.current?.focus()
      inputRef.current?.select()
    }
  }, [editing])

  useEffect(() => {
    if (!editing) setValue(participant.name)
  }, [participant.name, editing])

  const commit = () => {
    setEditing(false)
    const next = value.trim()
    if (next && next !== participant.name) onRename(participant.id, next)
    else setValue(participant.name)
  }

  return (
    <li
      className={`rounded-xl p-2 ${
        won ? 'bg-yellow-400/20 ring-1 ring-yellow-300/60' : 'bg-white/5'
      }`}
    >
      <div className="flex items-center gap-2">
        <img
          src={participant.imageUrl}
          alt={participant.name}
          className="h-10 w-10 shrink-0 rounded-lg object-cover"
          draggable={false}
        />

        {editing ? (
          <>
            <input
              ref={inputRef}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') commit()
                if (e.key === 'Escape') {
                  setValue(participant.name)
                  setEditing(false)
                }
              }}
              className="min-w-0 flex-1 rounded bg-white/95 px-2 py-1 text-sm font-semibold text-indigo-900 outline-none"
            />
            <button
              onClick={commit}
              title={t('row.saveName')}
              className="shrink-0 rounded-lg bg-yellow-400 p-2 text-indigo-900 transition hover:bg-yellow-300"
            >
              <Check className="h-4 w-4" />
            </button>
          </>
        ) : (
          <>
            <span className="flex min-w-0 flex-1 items-center gap-1 truncate text-sm font-semibold">
              {won && <Crown className="h-4 w-4 shrink-0 text-yellow-300" />}
              <span className="truncate">{participant.name}</span>
            </span>

            <button
              onClick={() => setMenuOpen((o) => !o)}
              title={t('row.actions')}
              className={`shrink-0 rounded-lg p-2 transition ${
                menuOpen ? 'bg-white/30' : 'bg-white/15 hover:bg-white/30'
              }`}
            >
              <MoreVertical className="h-4 w-4" />
            </button>
          </>
        )}
      </div>

      {menuOpen && !editing && (
        <div className="mt-2 flex flex-col gap-1 border-t border-white/10 pt-2">
          <RowAction
            onClick={() => {
              setMenuOpen(false)
              setEditing(true)
            }}
          >
            <Pencil className="h-4 w-4" />
            {t('row.editName')}
          </RowAction>

          <RowAction
            disabled={isRolling}
            onClick={() => {
              setMenuOpen(false)
              onToggleWinner(participant.id)
            }}
          >
            {won ? <Undo2 className="h-4 w-4" /> : <Trophy className="h-4 w-4" />}
            {won ? t('row.returnToGame') : t('row.markWinner')}
          </RowAction>

          <RowAction
            danger
            disabled={isRolling}
            onClick={() => {
              setMenuOpen(false)
              onDeleteParticipant(participant.id)
            }}
          >
            <Trash2 className="h-4 w-4" />
            {t('row.delete')}
          </RowAction>
        </div>
      )}
    </li>
  )
}

function RowAction({ children, danger, className = '', ...props }) {
  return (
    <button
      {...props}
      className={`flex items-center gap-2 rounded-lg px-3 py-2 text-left text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-40 ${
        danger ? 'text-red-200 hover:bg-red-500/30' : 'text-white hover:bg-white/15'
      } ${className}`}
    >
      {children}
    </button>
  )
}
