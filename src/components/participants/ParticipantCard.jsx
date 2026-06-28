import { Trophy } from 'lucide-react'

export default function ParticipantCard({ participant, won }) {
  return (
    <div
      className={`relative h-full w-full overflow-hidden rounded-2xl border-2 shadow-md ${
        won ? 'border-yellow-300/80 opacity-60 grayscale' : 'border-white/30'
      }`}
      title={participant.name}
    >
      <img
        src={participant.imageUrl}
        alt={participant.name}
        className="h-full w-full object-cover"
        draggable={false}
      />

      {won && (
        <div className="absolute right-1 top-1 rounded-full bg-yellow-400 p-1 text-indigo-900 shadow">
          <Trophy className="h-4 w-4" />
        </div>
      )}

      <div className="absolute inset-x-0 bottom-0 truncate bg-gradient-to-t from-black/80 to-transparent px-2 py-1 text-center text-sm font-semibold text-white">
        {participant.name}
      </div>
    </div>
  )
}
