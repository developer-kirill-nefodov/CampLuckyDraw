import { ChevronDown, ChevronUp } from 'lucide-react'

export default function SliderMarker() {
  return (
    <>
      <div className="pointer-events-none absolute left-1/2 top-0 z-20 h-full w-1 -translate-x-1/2 bg-yellow-300 shadow-[0_0_24px_6px_rgba(250,204,21,0.85)]" />
      <ChevronDown className="pointer-events-none absolute left-1/2 top-1 z-20 h-8 w-8 -translate-x-1/2 text-yellow-300 drop-shadow" />
      <ChevronUp className="pointer-events-none absolute bottom-1 left-1/2 z-20 h-8 w-8 -translate-x-1/2 text-yellow-300 drop-shadow" />
    </>
  )
}
