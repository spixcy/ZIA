/**
 * IndexedDB storage utility for Zia's Birthday Memory Book photos.
 * Stores multiple high-resolution image data URLs per month and album year (2025, 2026)
 * locally on the device, guaranteeing photos persist across browser refreshes with no
 * 5MB localStorage quota limit. Backward-compatible with legacy single-photo and 2025 records.
 */

const DB_NAME = 'zia_memory_book_db'
const DB_VERSION = 1
const STORE_NAME = 'month_photos'

export const ALBUM_YEARS = [2025, 2026]
export const DEFAULT_ALBUM_YEAR = 2025
const MONTH_IDS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec']

let dbPromise = null

function getDB() {
  if (!dbPromise) {
    dbPromise = new Promise((resolve, reject) => {
      if (typeof window === 'undefined' || !window.indexedDB) {
        reject(new Error('IndexedDB not supported in this environment'))
        return
      }

      const request = window.indexedDB.open(DB_NAME, DB_VERSION)

      request.onupgradeneeded = (event) => {
        const db = event.target.result
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, { keyPath: 'monthId' })
        }
      }

      request.onsuccess = (event) => {
        resolve(event.target.result)
      }

      request.onerror = (event) => {
        console.error('IndexedDB error:', event.target.error)
        reject(event.target.error)
      }
    })
  }
  return dbPromise
}

function getStorageKey(year = DEFAULT_ALBUM_YEAR, monthId) {
  const numYear = Number(year) || DEFAULT_ALBUM_YEAR
  return numYear === DEFAULT_ALBUM_YEAR ? monthId : `${numYear}-${monthId}`
}

function parseStorageKey(storageKey) {
  if (typeof storageKey !== 'string') return null
  if (MONTH_IDS.includes(storageKey)) {
    return { year: DEFAULT_ALBUM_YEAR, monthId: storageKey }
  }
  const match = storageKey.match(/^(\d{4})-(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)$/)
  if (match) {
    return { year: Number(match[1]), monthId: match[2] }
  }
  return null
}

function createPhotoId(monthId) {
  return `${monthId}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
}

/**
 * Normalize a stored month record (supports both legacy single-photo and new array format)
 * @param {any} record
 * @param {string} [fallbackMonthId]
 * @returns {Array<{id: string, dataUrl: string, fileName: string, createdAt: number}>}
 */
function normalizeMonthRecord(record, fallbackMonthId = 'photo') {
  if (!record) return []

  if (Array.isArray(record.photos)) {
    return record.photos
      .filter((p) => p && typeof p.dataUrl === 'string' && p.dataUrl.length > 0)
      .map((p, idx) => ({
        id: p.id || `${record.monthId || fallbackMonthId}-${p.createdAt || idx}`,
        dataUrl: p.dataUrl,
        fileName: p.fileName || '',
        createdAt: p.createdAt || record.updatedAt || Date.now()
      }))
  }

  // Legacy single-photo record
  if (typeof record.dataUrl === 'string' && record.dataUrl.length > 0) {
    return [
      {
        id: `${record.monthId || fallbackMonthId}-${record.updatedAt || 'legacy'}`,
        dataUrl: record.dataUrl,
        fileName: record.fileName || '',
        createdAt: record.updatedAt || Date.now()
      }
    ]
  }

  return []
}

function readLocalStorageKey(storageKey) {
  const raw = localStorage.getItem(`zia_photo_${storageKey}`)
  if (!raw) return []
  if (raw.startsWith('data:')) {
    return normalizeMonthRecord({ monthId: storageKey, dataUrl: raw }, storageKey)
  }
  try {
    const parsed = JSON.parse(raw)
    if (Array.isArray(parsed)) {
      return normalizeMonthRecord({ monthId: storageKey, photos: parsed }, storageKey)
    }
    return normalizeMonthRecord(parsed, storageKey)
  } catch {
    return []
  }
}

function writeLocalStorageKey(storageKey, photos) {
  if (!photos || photos.length === 0) {
    localStorage.removeItem(`zia_photo_${storageKey}`)
    return true
  }
  localStorage.setItem(`zia_photo_${storageKey}`, JSON.stringify(photos))
  return true
}

async function putMonthPhotosByKey(storageKey, photos) {
  try {
    const db = await getDB()
    return await new Promise((resolve, reject) => {
      const transaction = db.transaction(STORE_NAME, 'readwrite')
      const store = transaction.objectStore(STORE_NAME)
      if (!photos || photos.length === 0) {
        const req = store.delete(storageKey)
        req.onsuccess = () => resolve(true)
        req.onerror = (err) => reject(err)
        return
      }
      const record = {
        monthId: storageKey,
        photos,
        updatedAt: Date.now()
      }
      const req = store.put(record)
      req.onsuccess = () => resolve(true)
      req.onerror = (err) => reject(err)
    })
  } catch (err) {
    console.warn('Falling back to localStorage for photo save:', err)
    try {
      return writeLocalStorageKey(storageKey, photos)
    } catch (lsErr) {
      console.error('localStorage quota exceeded:', lsErr)
      return false
    }
  }
}

/**
 * Retrieve all photographs for a single month in a specific year
 * @param {string} monthId
 * @param {number} [year=2025]
 * @returns {Promise<Array<{id: string, dataUrl: string, fileName: string, createdAt: number}>>}
 */
export async function getMonthPhotos(monthId, year = DEFAULT_ALBUM_YEAR) {
  const storageKey = getStorageKey(year, monthId)
  try {
    const db = await getDB()
    return await new Promise((resolve) => {
      const transaction = db.transaction(STORE_NAME, 'readonly')
      const store = transaction.objectStore(STORE_NAME)
      const req = store.get(storageKey)
      req.onsuccess = () => resolve(normalizeMonthRecord(req.result, storageKey))
      req.onerror = () => resolve([])
    })
  } catch {
    return readLocalStorageKey(storageKey)
  }
}

/**
 * Retrieve all photos across all album years: { 2025: { jan: [...] }, 2026: { jan: [...] } }
 * @returns {Promise<Record<number, Record<string, Array<{id: string, dataUrl: string, fileName: string, createdAt: number}>>>>}
 */
export async function getAllAlbumPhotos() {
  const emptyAlbums = () => {
    const map = {}
    ALBUM_YEARS.forEach((y) => {
      map[y] = {}
    })
    return map
  }

  try {
    const db = await getDB()
    return await new Promise((resolve) => {
      const transaction = db.transaction(STORE_NAME, 'readonly')
      const store = transaction.objectStore(STORE_NAME)
      const req = store.getAll()
      req.onsuccess = () => {
        const result = emptyAlbums()
        const list = req.result || []
        list.forEach((item) => {
          if (!item || !item.monthId) return
          const parsed = parseStorageKey(item.monthId)
          if (!parsed) return
          const normalized = normalizeMonthRecord(item, item.monthId)
          if (normalized.length > 0) {
            if (!result[parsed.year]) result[parsed.year] = {}
            const existing = result[parsed.year][parsed.monthId] || []
            result[parsed.year][parsed.monthId] = [...existing, ...normalized]
          }
        })
        resolve(result)
      }
      req.onerror = () => resolve(emptyAlbums())
    })
  } catch {
    const result = emptyAlbums()
    ALBUM_YEARS.forEach((y) => {
      MONTH_IDS.forEach((m) => {
        const key = getStorageKey(y, m)
        const list = readLocalStorageKey(key)
        if (list.length > 0) result[y][m] = list
      })
    })
    return result
  }
}

/**
 * Retrieve all month photos for a specific year as a dictionary { jan: [...], feb: [...] }
 * @param {number} [year=2025]
 */
export async function getAllMonthPhotos(year = DEFAULT_ALBUM_YEAR) {
  const all = await getAllAlbumPhotos()
  return all[year] || {}
}

/**
 * Append one or more photographs to a specific month and year
 * @param {string} monthId e.g. 'jan', 'feb'
 * @param {Array<{dataUrl: string, fileName?: string}>} items
 * @param {number} [year=2025]
 * @returns {Promise<Array<{id: string, dataUrl: string, fileName: string, createdAt: number}>|null>}
 */
export async function addMonthPhotos(monthId, items, year = DEFAULT_ALBUM_YEAR) {
  const storageKey = getStorageKey(year, monthId)
  const existing = await getMonthPhotos(monthId, year)
  const now = Date.now()
  const additions = items
    .filter((item) => item && item.dataUrl)
    .map((item, idx) => ({
      id: createPhotoId(storageKey),
      dataUrl: item.dataUrl,
      fileName: item.fileName || '',
      createdAt: now + idx
    }))

  if (additions.length === 0) return null

  const updated = [...existing, ...additions]
  const ok = await putMonthPhotosByKey(storageKey, updated)
  return ok ? updated : null
}

/**
 * Legacy helper: append a single photograph for a specific month
 */
export async function saveMonthPhoto(monthId, dataUrl, fileName = '', year = DEFAULT_ALBUM_YEAR) {
  const updated = await addMonthPhotos(monthId, [{ dataUrl, fileName }], year)
  return Boolean(updated)
}

/**
 * Delete a specific photograph (or all photographs if photoId is omitted) for a month and year
 * @param {string} monthId
 * @param {string} [photoId]
 * @param {number} [year=2025]
 * @returns {Promise<Array<{id: string, dataUrl: string, fileName: string, createdAt: number}>>}
 */
export async function deleteMonthPhoto(monthId, photoId, year = DEFAULT_ALBUM_YEAR) {
  const storageKey = getStorageKey(year, monthId)
  if (!photoId) {
    await putMonthPhotosByKey(storageKey, [])
    return []
  }
  const existing = await getMonthPhotos(monthId, year)
  const updated = existing.filter((p) => p.id !== photoId)
  await putMonthPhotosByKey(storageKey, updated)
  return updated
}
