/**
 * IndexedDB Persistence
 * 1) Port Orleans – Riverside MP3 (ResortTVAudioDB — untouched schema for backwards compatibility)
 * 2) Vacation Slideshow Photos (ResortTVPhotosDB — downscaled TV-safe JPEG blobs)
 */
const POR_DB = 'ResortTVAudioDB';
const POR_STORE = 'audioFiles';
const POR_KEY = 'port_orleans_riverside_mp3';

const PHOTO_DB = 'ResortTVPhotosDB';
const PHOTO_STORE = 'photos';
const MAX_STORED_PHOTOS = 24;

function openPorDB() {
  return new Promise((res, rej) => {
    if (!window.indexedDB) return rej(new Error('No IndexedDB'));
    const r = indexedDB.open(POR_DB, 1);
    r.onupgradeneeded = () => {
      if (!r.result.objectStoreNames.contains(POR_STORE)) {
        r.result.createObjectStore(POR_STORE);
      }
    };
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
}

export async function savePorMp3ToDB(blob, fileName) {
  try {
    const db = await openPorDB();
    return await new Promise((res, rej) => {
      const tx = db.transaction(POR_STORE, 'readwrite');
      tx.objectStore(POR_STORE).put({ blob, fileName }, POR_KEY);
      tx.oncomplete = () => res();
      tx.onerror = () => rej(tx.error);
    });
  } catch {}
}

export async function loadPorMp3FromDB() {
  try {
    const db = await openPorDB();
    return await new Promise((res) => {
      const r = db.transaction(POR_STORE, 'readonly').objectStore(POR_STORE).get(POR_KEY);
      r.onsuccess = () => res(r.result || null);
      r.onerror = () => res(null);
    });
  } catch {
    return null;
  }
}

export async function clearPorMp3FromDB() {
  try {
    const db = await openPorDB();
    const tx = db.transaction(POR_STORE, 'readwrite');
    tx.objectStore(POR_STORE).delete(POR_KEY);
  } catch {}
}

// ============================================================================
// VACATION PHOTO SLIDESHOW PERSISTENCE (TV-SAFE MAX 1280px JPEG COMPRESSION)
// ============================================================================
function openPhotoDB() {
  return new Promise((res, rej) => {
    if (!window.indexedDB) return rej(new Error('No IndexedDB'));
    const r = indexedDB.open(PHOTO_DB, 1);
    r.onupgradeneeded = () => {
      if (!r.result.objectStoreNames.contains(PHOTO_STORE)) {
        r.result.createObjectStore(PHOTO_STORE, { keyPath: 'id', autoIncrement: true });
      }
    };
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
}

export function downscaleImageFile(file, maxDim = 1280, quality = 0.82) {
  return new Promise((resolve) => {
    try {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        URL.revokeObjectURL(url);
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          const ratio = Math.min(maxDim / width, maxDim / height);
          width = Math.max(1, Math.round(width * ratio));
          height = Math.max(1, Math.round(height * ratio));
        }
        const c = document.createElement('canvas');
        c.width = width;
        c.height = height;
        const ctx = c.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        c.toBlob(
          (blob) => resolve(blob || file),
          'image/jpeg',
          quality
        );
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        resolve(file);
      };
      img.src = url;
    } catch {
      resolve(file);
    }
  });
}

export async function saveVacationPhotosToDB(files) {
  try {
    const existing = await loadVacationPhotosFromDB();
    const slotsLeft = Math.max(0, MAX_STORED_PHOTOS - existing.length);
    const toProcess = Array.from(files || []).slice(0, slotsLeft);
    if (!toProcess.length) return [];

    const blobs = [];
    for (const f of toProcess) {
      const compact = await downscaleImageFile(f);
      blobs.push({ blob: compact, name: f.name || 'photo.jpg', addedAt: Date.now() });
    }

    const db = await openPhotoDB();
    await new Promise((res, rej) => {
      const tx = db.transaction(PHOTO_STORE, 'readwrite');
      const store = tx.objectStore(PHOTO_STORE);
      blobs.forEach((item) => store.add(item));
      tx.oncomplete = () => res();
      tx.onerror = () => rej(tx.error);
    });
    return blobs;
  } catch {
    return [];
  }
}

export async function loadVacationPhotosFromDB() {
  try {
    const db = await openPhotoDB();
    return await new Promise((res) => {
      const r = db.transaction(PHOTO_STORE, 'readonly').objectStore(PHOTO_STORE).getAll();
      r.onsuccess = () => res(Array.isArray(r.result) ? r.result : []);
      r.onerror = () => res([]);
    });
  } catch {
    return [];
  }
}

export async function clearVacationPhotosFromDB() {
  try {
    const db = await openPhotoDB();
    await new Promise((res) => {
      const tx = db.transaction(PHOTO_STORE, 'readwrite');
      tx.objectStore(PHOTO_STORE).clear();
      tx.oncomplete = () => res();
      tx.onerror = () => res();
    });
  } catch {}
}
