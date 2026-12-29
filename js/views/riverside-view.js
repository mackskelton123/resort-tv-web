/**
 * RIVERSIDE View — Port Orleans – Riverside Scenic Mount, Volume Slider & MP3 Drop/Upload
 */
import { getEl, setText } from '../utils/dom.js?v=20261228v14';
import { buildRiversideSceneSVG } from '../scenes/riverside-scene.js?v=20261228v14';
import {
  handlePorMp3File,
  clearPorMp3,
  getRiversideVolume,
  setRiversideVolume
} from '../audio/audio-manager.js?v=20261228v14';

export function mountRiversideScene() {
  const stage = getEl('riversideSceneStage');
  if (!stage) return;
  stage.innerHTML = buildRiversideSceneSVG();
}

export function initRiversideView() {
  mountRiversideScene();

  const vol = getRiversideVolume();
  const volSlider = getEl('porVolSlider');
  if (volSlider) {
    volSlider.value = String(vol);
    setText('porVolVal', `${Math.round(vol * 100)}%`);
    volSlider.addEventListener('input', (e) => setRiversideVolume(Number(e.target.value)));
  }

  getEl('porMp3Input')?.addEventListener('change', (e) => {
    if (e.target.files?.[0]) handlePorMp3File(e.target.files[0]);
  });

  const dropZone = getEl('riversideDropZone');
  if (dropZone) {
    dropZone.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropZone.classList.add('ring-2', 'ring-amber-300');
    });
    dropZone.addEventListener('dragleave', () => {
      dropZone.classList.remove('ring-2', 'ring-amber-300');
    });
    dropZone.addEventListener('drop', (e) => {
      e.preventDefault();
      dropZone.classList.remove('ring-2', 'ring-amber-300');
      if (e.dataTransfer.files?.[0]) handlePorMp3File(e.dataTransfer.files[0]);
    });
  }

  getEl('porClearMp3Btn')?.addEventListener('click', clearPorMp3);
}
