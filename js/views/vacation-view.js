/**
 * VACATION View â€” Persistent IndexedDB Photo Slideshow (Dual-Layer Cross-Fade)
 */
import { appState, toggleChecklistItem, addChecklistItem, removeChecklistItem } from '../state.js?v=20261228v41';
import { getEl, setText, escapeHtml } from '../utils/dom.js?v=20261228v41';
import { showResortToast } from '../ui/alerts.js?v=20261228v41';
import {
  saveVacationPhotosToDB,
  loadVacationPhotosFromDB,
  clearVacationPhotosFromDB
} from '../services/storage.js?v=20261228v41';

const WALT_QUOTES = [
  'â€œAll our dreams can come true, if we have the courage to pursue them.â€ â€” Walt Disney',
  'â€œTo all who come to this happy place: Welcome.â€ â€” Walt Disney',
  'â€œLaughter is timeless, imagination has no age, and dreams are forever.â€ â€” Walt Disney',
  'â€œDisneyland will never be completed. It will continue to grow as long as there is imagination left in the world.â€ â€” Walt Disney',
  'â€œItâ€™s kind of fun to do the impossible.â€ â€” Walt Disney'
];

function renderTripChecklist() {
  const listEl = getEl('vacChecklistItems');
  if (!listEl) return;
  const items = appState.settings.tripChecklist || [];
  const doneCount = items.filter((i) => i.done).length;
  setText('vacChecklistProgress', `${doneCount} / ${items.length} Ready`);

  listEl.innerHTML = items.map((item) => `
    <div class="flex items-center justify-between gap-2 px-3 py-2 rounded-xl border ${
      item.done ? 'bg-emerald-500/10 border-emerald-400/30' : 'bg-white/5 border-white/10'
    }">
      <button type="button" data-toggle-check="${escapeHtml(item.id)}" class="tv-focusable flex items-center gap-2.5 text-left flex-1 min-w-0 cursor-pointer">
        <span class="shrink-0 w-5 h-5 rounded-md flex items-center justify-center text-xs font-black ${
          item.done ? 'bg-emerald-400 text-[#050d24]' : 'border border-white/35 text-transparent'
        }">âœ“</span>
        <span class="text-xs sm:text-sm font-semibold truncate ${item.done ? 'line-through text-blue-200/55' : 'text-white'}">${escapeHtml(item.text)}</span>
      </button>
      <button type="button" data-del-check="${escapeHtml(item.id)}" class="tv-focusable shrink-0 text-[11px] px-1.5 py-0.5 rounded text-blue-200/50 hover:text-rose-300 hover:bg-rose-500/15 cursor-pointer" title="Remove item" aria-label="Remove item">âœ•</button>
    </div>
  `).join('');

  listEl.querySelectorAll('[data-toggle-check]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const updated = toggleChecklistItem(btn.dataset.toggleCheck);
      renderTripChecklist();
      const allDone = updated.length > 0 && updated.every((i) => i.done);
      if (allDone) {
        showResortToast('ðŸ§³ TRIP CHECKLIST COMPLETE!', 'Every Disney essential is checked off â€” have a magical trip!', 6000);
      }
    });
  });

  listEl.querySelectorAll('[data-del-check]').forEach((btn) => {
    btn.addEventListener('click', () => {
      removeChecklistItem(btn.dataset.delCheck);
      renderTripChecklist();
    });
  });
}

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
  setText('vacationPhotoCount', `${vacPhotos.length} saved photo${vacPhotos.length > 1 ? 's' : ''} â€¢ persisted`);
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

  // Walt Disney Quote of the Day & Persistent Trip Prep Checklist
  const quoteIdx = Math.floor(Date.now() / 86400000) % WALT_QUOTES.length;
  setText('vacQuoteText', WALT_QUOTES[quoteIdx]);
  renderTripChecklist();

  getEl('vacChecklistForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const inp = getEl('vacChecklistInput');
    if (!inp) return;
    if (inp.value.trim()) {
      addChecklistItem(inp.value);
      inp.value = '';
      renderTripChecklist();
    }
  });
}
