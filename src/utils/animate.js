export function tween({ from, to, duration, ease, onUpdate }) {
  let raf = 0
  let cancelled = false

  const promise = new Promise((resolve) => {
    let start = null
    const frame = (ts) => {
      if (cancelled) return
      if (start === null) start = ts
      const t = Math.min(1, (ts - start) / duration)
      onUpdate(from + (to - from) * ease(t), t)
      if (t < 1) raf = requestAnimationFrame(frame)
      else resolve()
    }
    raf = requestAnimationFrame(frame)
  })

  const cancel = () => {
    cancelled = true
    cancelAnimationFrame(raf)
  }

  return { promise, cancel }
}
