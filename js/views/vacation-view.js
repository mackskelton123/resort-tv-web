/**
 * VACATION View — Persistent IndexedDB Photo Slideshow (Dual-Layer Cross-Fade)
 */
import { getEl, setText } from '../utils/dom.js?v=20261228v11';
import {
  saveVacationPhotosToDB,
  loadVacationPhotosFromDB,
  clearVacationPhotosFromDB
} from '../services/storage.js?v=20261228v11';

let vacPhotos = [];
let vacPhotoIdx = 0;
let vacPhotoTimer = null;
let activeLayer = 'A';

function showPhotoInCrossfade(url) {
  const layerA = getEl('vacationPhotoBg');
  const layerB = getEl('vacationPhotoBgB');
  if (!layerA) return;

  if (!layerB) {
    layerA.style.backgroundImage = `url('${url}')`;
    layerA.classList.remove('hidden');
    layerA.style.opacity = '0.38';
    return;
  }

  const incoming = activeLayer === 'A' ? layerB : layerA;
  const outgoing = activeLayer === 'A' ? layerA : layerB;
  activeLayer = activeLayer === 'A' ? 'B' : 'A';

  incoming.style.backgroundImage = `url('${url}')`;
  incoming.classList.remove('hidden');
  requestAnimationFrame(() => {
    incoming.style.opacity = '0.38';
    outgoing.style.opacity = '0';
  });
}

function updateVacSlideshow() {
  const layerA = getEl('vacationPhotoBg');
  const layerB = getEl('vacationPhotoBgB');
  const clearBtn = getEl('vacationClearPhotosBtn');

  if (!vacPhotos.length) {
    if (layerA) { layerA.style.opacity = '0'; layerA.classList.add('hidden'); }
    if (layerB) { layerB.style.opacity = '0'; layerB.classList.add('hidden'); }
    if (clearBtn) clearBtn.classList.add('hidden');
    setText('vacationPhotoCount', '');
    if (vacPhotoTimer) clearInterval(vacPhotoTimer);
    return;
  }

  if (clearBtn) clearBtn.classList.remove('hidden');
  setText('vacationPhotoCount', `${vacPhotos.length} saved photo${vacPhotos.length > 1 ? 's' : ''} • persisted`);
  showPhotoInCrossfade(vacPhotos[vacPhotoIdx]);

  if (vacPhotoTimer) clearInterval(vacPhotoTimer);
  if (vacPhotos.length > 1) {
    vacPhotoTimer = setInterval(() => {
      vacPhotoIdx = (vacPhotoIdx + 1) % vacPhotos.length;
      showPhotoInCrossfade(vacPhotos[vacPhotoIdx]);
    }, 6500);
  }
}

export async function hydrateSavedVacationPhotos() {
  const rows = await loadVacationPhotosFromDB();
  if (!rows.length) return;
  vacPhotos.forEach((u) => URL.revokeObjectURL(u));
  vacPhotos = rows
    .filter((r) => r && r.blob)
    .map((r) => URL.createObjectURL(r.blob));
  vacPhotoIdx = 0;
  updateVacSlideshow();
}

export function initVacationView() {
  getEl('vacationPhotoInput')?.addEventListener('change', async (e) => {
    const files = e.target.files;
    if (!files?.length) return;
    setText('vacationPhotoCount', 'Optimizing & saving photos...');
    const saved = await saveVacationPhotosToDB(files);
    if (saved.length) {
      saved.forEach((item) => vacPhotos.push(URL.createObjectURL(item.blob)));
      vacPhotoIdx = Math.max(0, vacPhotos.length - saved.length);
      updateVacSlideshow();
    } else {
      // Fallback in-memory if IndexedDB unavailable
      Array.from(files).forEach((f) => vacPhotos.push(URL.createObjectURL(f)));
      vacPhotoIdx = 0;
      updateVacSlideshow();
    }
    e.target.value = '';
  });

  getEl('vacationClearPhotosBtn')?.addEventListener('click', async () => {
    await clearVacationPhotosFromDB();
    vacPhotos.forEach((u) => URL.revokeObjectURL(u));
    vacPhotos = [];
    updateVacSlideshow();
  });

  hydrateSavedVacationPhotos().catch(() => {});
}
