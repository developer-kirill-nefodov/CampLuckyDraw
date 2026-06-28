const DB_NAME = 'camp-randomizer'
const DB_VERSION = 1
const STORE_PARTICIPANTS = 'participants'
const STORE_KV = 'kv'

let dbPromise = null

function openDB() {
  if (dbPromise) return dbPromise
  dbPromise = new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION)
    req.onupgradeneeded = () => {
      const db = req.result
      if (!db.objectStoreNames.contains(STORE_PARTICIPANTS)) {
        db.createObjectStore(STORE_PARTICIPANTS, { keyPath: 'id' })
      }
      if (!db.objectStoreNames.contains(STORE_KV)) {
        db.createObjectStore(STORE_KV)
      }
    }
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  })
  return dbPromise
}

function tx(storeName, mode, fn) {
  return openDB().then(
    (db) =>
      new Promise((resolve, reject) => {
        const t = db.transaction(storeName, mode)
        const store = t.objectStore(storeName)
        const result = fn(store)
        t.oncomplete = () => resolve(result?.__value ?? undefined)
        t.onerror = () => reject(t.error)
        t.onabort = () => reject(t.error)
      }),
  )
}

function reqValue(request) {
  const box = { __value: undefined }
  request.onsuccess = () => {
    box.__value = request.result
  }
  return box
}

export function getAllParticipants() {
  return tx(STORE_PARTICIPANTS, 'readonly', (store) => reqValue(store.getAll()))
}

export function putParticipant(p) {
  return tx(STORE_PARTICIPANTS, 'readwrite', (store) => {
    store.put({ id: p.id, name: p.name, fileName: p.fileName, blob: p.blob })
  })
}

export function renameParticipant(id, name) {
  return tx(STORE_PARTICIPANTS, 'readwrite', (store) => {
    const getReq = store.get(id)
    getReq.onsuccess = () => {
      const rec = getReq.result
      if (rec) {
        rec.name = name
        store.put(rec)
      }
    }
  })
}

export function deleteParticipant(id) {
  return tx(STORE_PARTICIPANTS, 'readwrite', (store) => store.delete(id))
}

export function clearParticipants() {
  return tx(STORE_PARTICIPANTS, 'readwrite', (store) => store.clear())
}

export function getWinners() {
  return tx(STORE_KV, 'readonly', (store) => reqValue(store.get('winners'))).then(
    (v) => (Array.isArray(v) ? v : []),
  )
}

export function saveWinners(winners) {
  const slim = winners.map(({ id, name, fileName }) => ({ id, name, fileName }))
  return tx(STORE_KV, 'readwrite', (store) => store.put(slim, 'winners'))
}

export function getRollSettings() {
  return tx(STORE_KV, 'readonly', (store) => reqValue(store.get('rollSettings')))
}

export function saveRollSettings(settings) {
  return tx(STORE_KV, 'readwrite', (store) => store.put(settings, 'rollSettings'))
}
