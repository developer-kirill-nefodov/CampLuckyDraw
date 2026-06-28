import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  getAllParticipants,
  putParticipant,
  renameParticipant as renameInDb,
  deleteParticipant as deleteInDb,
  clearParticipants,
  getWinners,
  saveWinners,
} from '../utils/storage'
import { filesToParticipants, participantFromRecord } from '../utils/fileHelpers'

export function useParticipants() {
  const [participants, setParticipants] = useState([])
  const [winners, setWinners] = useState([])
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    let cancelled = false
    Promise.all([getAllParticipants(), getWinners()])
      .then(([recs, savedWinners]) => {
        if (cancelled) return
        setParticipants(recs.map(participantFromRecord))
        setWinners(savedWinners)
      })
      .catch((e) => console.warn(e))
      .finally(() => !cancelled && setLoaded(true))
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    if (loaded) saveWinners(winners)
  }, [winners, loaded])

  const winnerIds = useMemo(() => new Set(winners.map((w) => w.id)), [winners])

  const activeParticipants = useMemo(
    () => participants.filter((p) => !winnerIds.has(p.id)),
    [participants, winnerIds],
  )

  const addParticipants = useCallback((fileList) => {
    const incoming = filesToParticipants(fileList)
    setParticipants((prev) => {
      const seen = new Set(prev.map((p) => p.id))
      const added = []
      for (const p of incoming) {
        if (!seen.has(p.id)) {
          added.push(p)
          seen.add(p.id)
        }
      }
      added.forEach((p) => putParticipant(p))
      return added.length ? [...prev, ...added] : prev
    })
  }, [])

  const renameParticipant = useCallback((id, newName) => {
    const name = newName.trim()
    if (!name) return
    setParticipants((prev) => prev.map((p) => (p.id === id ? { ...p, name } : p)))
    setWinners((prev) => prev.map((w) => (w.id === id ? { ...w, name } : w)))
    renameInDb(id, name)
  }, [])

  const toggleWinner = useCallback(
    (id) => {
      setWinners((prev) => {
        if (prev.some((w) => w.id === id)) {
          return prev.filter((w) => w.id !== id)
        }
        const p = participants.find((x) => x.id === id)
        return p
          ? [...prev, { id: p.id, name: p.name, fileName: p.fileName, imageUrl: p.imageUrl }]
          : prev
      })
    },
    [participants],
  )

  const removeParticipant = useCallback((id) => {
    setParticipants((prev) => prev.filter((p) => p.id !== id))
    setWinners((prev) => prev.filter((w) => w.id !== id))
    deleteInDb(id)
  }, [])

  const addWinner = useCallback((winner) => {
    setWinners((prev) => [...prev, winner])
  }, [])

  const resetWinners = useCallback(() => setWinners([]), [])

  const clearAll = useCallback(() => {
    clearParticipants()
    setParticipants([])
    setWinners([])
  }, [])

  return {
    participants,
    winners,
    winnerIds,
    activeParticipants,
    addParticipants,
    renameParticipant,
    toggleWinner,
    removeParticipant,
    addWinner,
    resetWinners,
    clearAll,
  }
}
