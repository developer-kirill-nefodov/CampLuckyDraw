import { Crown } from 'lucide-react'
import { CARD } from '../../utils/sliderConfig'

export default function SliderCard({ participant, isWinner }) {
  return (
    <div
      className={`relative shrink-0 overflow-hidden rounded-2xl border-4 shadow-xl transition-all duration-300 ${
        isWinner
          ? 'z-10 scale-105 border-yellow-300 shadow-[0_0_45px_14px_rgba(250,204,21,0.85)]'
          : 'border-white/25'
      }`}
      style={{ width: CARD, height: CARD }}
    >
      <img
        src={participant.imageUrl}
        alt={participant.name}
        draggable={false}
        className="h-full w-full object-cover"
      />

      {isWinner && (
        <div className="absolute left-1/2 top-2 -translate-x-1/2 rounded-full bg-yellow-400 p-2 text-indigo-900 shadow-lg">
          <Crown className="h-6 w-6" />
        </div>
      )}

      <div
        className={`absolute inset-x-0 bottom-0 truncate px-2 py-2 text-center font-semibold text-white ${
          isWinner
            ? 'bg-gradient-to-t from-yellow-500/90 to-transparent text-xl'
            : 'bg-gradient-to-t from-black/85 to-transparent text-lg'
        }`}
      >
        {participant.name}
      </div>
    </div>
  )
}
