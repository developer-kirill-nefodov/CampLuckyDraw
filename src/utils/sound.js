let ctx = null

function getCtx() {
  if (!ctx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext
    if (!AudioCtx) return null
    ctx = new AudioCtx()
  }
  return ctx
}

export function unlockAudio() {
  const c = getCtx()
  if (c && c.state === 'suspended') c.resume()
}

export function playTick() {
  const c = getCtx()
  if (!c) return
  const now = c.currentTime
  const osc = c.createOscillator()
  const gain = c.createGain()
  osc.type = 'square'
  osc.frequency.setValueAtTime(820, now)
  gain.gain.setValueAtTime(0.0001, now)
  gain.gain.exponentialRampToValueAtTime(0.12, now + 0.005)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.08)
  osc.connect(gain).connect(c.destination)
  osc.start(now)
  osc.stop(now + 0.09)
}

export function playFanfare() {
  const c = getCtx()
  if (!c) return
  const now = c.currentTime

  const notes = [523.25, 659.25, 783.99, 1046.5]
  notes.forEach((freq, i) => {
    const t = now + i * 0.14
    const osc = c.createOscillator()
    const gain = c.createGain()
    osc.type = 'triangle'
    osc.frequency.setValueAtTime(freq, t)
    gain.gain.setValueAtTime(0.0001, t)
    gain.gain.exponentialRampToValueAtTime(0.22, t + 0.03)
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.45)
    osc.connect(gain).connect(c.destination)
    osc.start(t)
    osc.stop(t + 0.5)
  })

  const chordTime = now + notes.length * 0.14
  ;[523.25, 659.25, 783.99].forEach((freq) => {
    const osc = c.createOscillator()
    const gain = c.createGain()
    osc.type = 'triangle'
    osc.frequency.setValueAtTime(freq, chordTime)
    gain.gain.setValueAtTime(0.0001, chordTime)
    gain.gain.exponentialRampToValueAtTime(0.18, chordTime + 0.04)
    gain.gain.exponentialRampToValueAtTime(0.0001, chordTime + 0.9)
    osc.connect(gain).connect(c.destination)
    osc.start(chordTime)
    osc.stop(chordTime + 1)
  })
}
