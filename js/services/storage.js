/**
 * IndexedDB Persistence for Port Orleans – Riverside MP3
 */
const POR_DB = 'ResortTVAudioDB';
const POR_STORE = 'audioFiles';
const POR_KEY = 'port_orleans_riverside_mp3';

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
