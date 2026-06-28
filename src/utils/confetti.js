import confetti from 'canvas-confetti'

const COLORS = ['#fde68a', '#f59e0b', '#ec4899', '#7c3aed', '#38bdf8', '#ffffff']

export function fireConfetti() {
  const end = Date.now() + 1200

  ;(function frame() {
    confetti({ particleCount: 5, angle: 60, spread: 70, origin: { x: 0, y: 0.7 }, colors: COLORS })
    confetti({ particleCount: 5, angle: 120, spread: 70, origin: { x: 1, y: 0.7 }, colors: COLORS })
    if (Date.now() < end) requestAnimationFrame(frame)
  })()

  confetti({
    particleCount: 160,
    spread: 100,
    startVelocity: 45,
    origin: { x: 0.5, y: 0.5 },
    colors: COLORS,
  })
}
