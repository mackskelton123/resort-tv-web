/**
 * RIVERSIDE View — Port Orleans – Riverside Scenic Mount & MP3 Drop/Upload
 */
import { getEl } from '../utils/dom.js';
import { buildRiversideSceneSVG } from '../scenes/riverside-scene.js';
import { handlePorMp3File, clearPorMp3 } from '../audio/audio-manager.js';

export function mountRiversideScene() {
  const stage = getEl('riversideSceneStage');
  if (!stage) return;
  stage.innerHTML = buildRiversideSceneSVG();
}

export function initRiversideView() {
  mountRiversideScene();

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
