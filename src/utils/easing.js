export const easeOutQuint = (t) => 1 - Math.pow(1 - t, 5)
export const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3)
export const easeOutExpo = (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t))

export const SLIDER_EASINGS = {
  smooth: easeOutQuint,
  gentle: easeOutCubic,
  sharp: easeOutExpo,
}

export function buildIntrigueEase(r, tj = 0.5) {
  const c = (r * tj) / ((1 - tj) * (1 - r))
  const m = r / (1 - tj)
  return (t) => {
    if (t <= tj) {
      const s = t / tj
      const f = c * s + (1 - c) * (2 * s - s * s)
      return (1 - r) * f
    }
    return 1 - r + m * (t - tj)
  }
}
