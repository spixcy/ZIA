/**
 * IndexedDB storage utility for Zia's Birthday Memory Book photos.
 * Stores high-resolution image data URLs / blobs locally on the device,
 * guaranteeing photos persist across browser refreshes with no 5MB localStorage quota limit.
 */

const DB_NAME = 'zia_memory_book_db'
const DB_VERSION = 1
const STORE_NAME = 'month_photos'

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

/**
 * Save or replace a photograph for a specific month
 * @param {string} monthId e.g. 'jan', 'feb'
 * @param {string} dataUrl base64 image data URL
 * @param {string} [fileName] optional original file name
 * @returns {Promise<boolean>}
 */
export async function saveMonthPhoto(monthId, dataUrl, fileName = '') {
  try {
    const db = await getDB()
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(STORE_NAME, 'readwrite')
      const store = transaction.objectStore(STORE_NAME)
      const record = {
        monthId,
        dataUrl,
        fileName,
        updatedAt: Date.now()
      }
      const req = store.put(record)
      req.onsuccess = () => resolve(true)
      req.onerror = (err) => reject(err)
    })
  } catch (err) {
    console.warn('Falling back to localStorage for photo save:', err)
    try {
      localStorage.setItem(`zia_photo_${monthId}`, dataUrl)
      return true
    } catch (lsErr) {
      console.error('localStorage quota exceeded:', lsErr)
      return false
    }
  }
}

/**
 * Retrieve photograph for a single month
 * @param {string} monthId
 * @returns {Promise<{monthId: string, dataUrl: string, fileName?: string}|null>}
 */
export async function getMonthPhoto(monthId) {
  try {
    const db = await getDB()
    return new Promise((resolve) => {
      const transaction = db.transaction(STORE_NAME, 'readonly')
      const store = transaction.objectStore(STORE_NAME)
      const req = store.get(monthId)
      req.onsuccess = () => resolve(req.result || null)
      req.onerror = () => resolve(null)
    })
  } catch {
    const fallback = localStorage.getItem(`zia_photo_${monthId}`)
    return fallback ? { monthId, dataUrl: fallback } : null
  }
}

/**
 * Retrieve all month photos as a key-value dictionary { jan: {...}, feb: {...} }
 * @returns {Promise<Record<string, {dataUrl: string, fileName?: string}>>}
 */
export async function getAllMonthPhotos() {
  try {
    const db = await getDB()
    return new Promise((resolve) => {
      const transaction = db.transaction(STORE_NAME, 'readonly')
      const store = transaction.objectStore(STORE_NAME)
      const req = store.getAll()
      req.onsuccess = () => {
        const result = {}
        const list = req.result || []
        list.forEach((item) => {
          if (item && item.monthId) {
            result[item.monthId] = item
          }
        })
        resolve(result)
      }
      req.onerror = () => resolve({})
    })
  } catch {
    const result = {}
    const months = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec']
    months.forEach((m) => {
      const val = localStorage.getItem(`zia_photo_${m}`)
      if (val) result[m] = { monthId: m, dataUrl: val }
    })
    return result
  }
}

/**
 * Delete photograph for a specific month
 * @param {string} monthId
 * @returns {Promise<boolean>}
 */
export async function deleteMonthPhoto(monthId) {
  try {
    const db = await getDB()
    return new Promise((resolve) => {
      const transaction = db.transaction(STORE_NAME, 'readwrite')
      const store = transaction.objectStore(STORE_NAME)
      const req = store.delete(monthId)
      req.onsuccess = () => resolve(true)
      req.onerror = () => resolve(false)
    })
  } catch {
    localStorage.removeItem(`zia_photo_${monthId}`)
    return true
  }
}
