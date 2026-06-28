import { Star } from 'lucide-react'

export default function BackgroundDecorations() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-pink-400/30 blur-3xl animate-floaty" />
      <div className="absolute right-[-10%] top-1/4 h-[28rem] w-[28rem] rounded-full bg-blue-300/30 blur-3xl animate-floaty" />
      <div className="absolute bottom-[-15%] left-1/3 h-[26rem] w-[26rem] rounded-full bg-fuchsia-400/30 blur-3xl animate-floaty" />

      <div className="absolute left-10 top-1/3 h-40 w-40 rounded-full border-4 border-white/15 animate-spin-slow" />
      <div className="absolute bottom-10 right-1/4 h-56 w-56 rounded-full border-4 border-white/10 animate-spin-slow" />

      {STARS.map((s, i) => (
        <Star
          key={i}
          className="absolute animate-twinkle fill-yellow-200 text-yellow-200"
          style={{
            left: s.left,
            top: s.top,
            width: s.size,
            height: s.size,
            animationDelay: s.delay,
          }}
        />
      ))}
    </div>
  )
}

const STARS = [
  { left: '8%', top: '12%', size: 26, delay: '0s' },
  { left: '22%', top: '70%', size: 18, delay: '0.6s' },
  { left: '48%', top: '8%', size: 22, delay: '1.1s' },
  { left: '70%', top: '60%', size: 28, delay: '0.3s' },
  { left: '85%', top: '18%', size: 20, delay: '1.4s' },
  { left: '60%', top: '85%', size: 16, delay: '0.9s' },
  { left: '35%', top: '40%', size: 14, delay: '1.8s' },
  { left: '92%', top: '75%', size: 24, delay: '0.5s' },
]
