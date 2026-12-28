/**
 * VACATION View — Countdown & Photo Slideshow
 */
import { getEl, setText } from '../utils/dom.js';

let vacPhotos = [];
let vacPhotoIdx = 0;
let vacPhotoTimer = null;

function updateVacSlideshow() {
  const bg = getEl('vacationPhotoBg');
  const clearBtn = getEl('vacationClearPhotosBtn');
  if (!vacPhotos.length) {
    if (bg) bg.classList.add('hidden');
    if (clearBtn) clearBtn.classList.add('hidden');
    setText('vacationPhotoCount', '');
    if (vacPhotoTimer) clearInterval(vacPhotoTimer);
    return;
  }
  if (clearBtn) clearBtn.classList.remove('hidden');
  setText('vacationPhotoCount', `${vacPhotos.length} photo${vacPhotos.length > 1 ? 's' : ''} active`);
  if (bg) {
    bg.style.backgroundImage = `url('${vacPhotos[vacPhotoIdx]}')`;
    bg.classList.remove('hidden');
  }
  if (vacPhotoTimer) clearInterval(vacPhotoTimer);
  if (vacPhotos.length > 1 && bg) {
    vacPhotoTimer = setInterval(() => {
      vacPhotoIdx = (vacPhotoIdx + 1) % vacPhotos.length;
      bg.style.backgroundImage = `url('${vacPhotos[vacPhotoIdx]}')`;
    }, 6000);
  }
}

export function initVacationView() {
  getEl('vacationPhotoInput')?.addEventListener('change', (e) => {
    Array.from(e.target.files || []).forEach((f) => vacPhotos.push(URL.createObjectURL(f)));
    vacPhotoIdx = 0;
    updateVacSlideshow();
  });

  getEl('vacationClearPhotosBtn')?.addEventListener('click', () => {
    vacPhotos.forEach((u) => URL.revokeObjectURL(u));
    vacPhotos = [];
    updateVacSlideshow();
  });
}
