export function pickRandom(list) {
  if (!list || list.length === 0) return null
  return list[Math.floor(Math.random() * list.length)]
}
