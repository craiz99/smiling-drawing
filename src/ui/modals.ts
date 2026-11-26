import type { SavedArtwork } from '../art/types';
import { ParticleFxController } from '../engine/confetti';
import { ICONS } from './icons';

export function triggerPngDownload(dataUrl: string, filename: string): void {
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function sanitizeFilename(name: string): string {
  return `${name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'drawing'}-smiling-drawing.png`;
}

export function openConfirmModal(opts: {
  title: string;
  message: string;
  confirmLabel: string;
  onConfirm: () => void;
  onCancel?: () => void;
}): () => void {
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  backdrop.setAttribute('role', 'dialog');
  backdrop.setAttribute('aria-modal', 'true');
  backdrop.dataset.testid = 'confirm-modal';

  backdrop.innerHTML = `
    <div class="modal-card">
      <h2 class="modal-title">${opts.title}</h2>
      <p style="margin:0;font-family:var(--font-body);font-size:1.1rem;color:var(--ink-secondary);">${opts.message}</p>
      <div class="modal-actions">
        <button type="button" class="toy-btn toy-btn--coral modal-pill-btn" data-action="cancel">
          ${ICONS.cross}
          <span>No, Keep It</span>
        </button>
        <button type="button" class="toy-btn toy-btn--mint modal-pill-btn" data-action="confirm">
          ${ICONS.check}
          <span>${opts.confirmLabel}</span>
        </button>
      </div>
    </div>
  `;

  const close = () => backdrop.remove();

  backdrop.querySelector('[data-action="cancel"]')?.addEventListener('click', () => {
    close();
    opts.onCancel?.();
  });
  backdrop.querySelector('[data-action="confirm"]')?.addEventListener('click', () => {
    close();
    opts.onConfirm();
  });
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) {
      close();
      opts.onCancel?.();
    }
  });

  document.body.appendChild(backdrop);
  return close;
}

export function openCelebrationModal(opts: {
  artwork: SavedArtwork;
  onOpenGallery: () => void;
  onDrawAnother: () => void;
  onClose: () => void;
}): () => void {
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  backdrop.setAttribute('role', 'dialog');
  backdrop.setAttribute('aria-modal', 'true');
  backdrop.dataset.testid = 'celebration-modal';

  const confettiCanvas = document.createElement('canvas');
  confettiCanvas.className = 'confetti-canvas';
  confettiCanvas.width = window.innerWidth || 1024;
  confettiCanvas.height = window.innerHeight || 768;
  backdrop.appendChild(confettiCanvas);

  const fx = new ParticleFxController(confettiCanvas);
  fx.launchConfetti(110);

  const card = document.createElement('div');
  card.className = 'modal-card';
  card.innerHTML = `
    <button type="button" class="toy-btn toy-btn--cream modal-close-x" aria-label="Close" data-action="close">
      ${ICONS.cross}
    </button>
    <div class="celebration-stars" aria-hidden="true">
      <div style="width:46px;height:46px;">${ICONS.starGold}</div>
      <div style="width:66px;height:66px;margin-bottom:8px;">${ICONS.starGold}</div>
      <div style="width:46px;height:46px;">${ICONS.starGold}</div>
    </div>
    <h2 class="modal-title">Amazing Job!</h2>
    <div class="saved-badge-pill" data-testid="saved-badge">✓ Saved to My Art!</div>
    <div class="modal-artwork-frame">
      <img class="modal-artwork-img" src="${opts.artwork.previewDataUrl}" alt="${opts.artwork.pageName}" />
    </div>
    <div class="modal-actions">
      <button type="button" class="toy-btn toy-btn--coral modal-pill-btn" data-action="gallery">
        ${ICONS.myArtFrame}
        <span>My Gallery</span>
      </button>
      <button type="button" class="toy-btn toy-btn--mint modal-pill-btn" data-action="save-png">
        ${ICONS.download}
        <span>Save PNG</span>
      </button>
      <button type="button" class="toy-btn toy-btn--orange modal-pill-btn" data-action="another">
        ${ICONS.brush}
        <span>Draw Another!</span>
      </button>
    </div>
  `;
  backdrop.appendChild(card);

  const close = () => {
    fx.stop();
    backdrop.remove();
  };

  card.querySelector('[data-action="close"]')?.addEventListener('click', () => {
    close();
    opts.onClose();
  });
  card.querySelector('[data-action="gallery"]')?.addEventListener('click', () => {
    close();
    opts.onOpenGallery();
  });
  card.querySelector('[data-action="save-png"]')?.addEventListener('click', () => {
    triggerPngDownload(opts.artwork.previewDataUrl, sanitizeFilename(opts.artwork.pageName));
  });
  card.querySelector('[data-action="another"]')?.addEventListener('click', () => {
    close();
    opts.onDrawAnother();
  });

  document.body.appendChild(backdrop);
  return close;
}

export function openArtworkViewerModal(opts: {
  artwork: SavedArtwork;
  onKeepColoring: (artwork: SavedArtwork) => void;
  onDelete: (artwork: SavedArtwork) => void;
}): () => void {
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  backdrop.setAttribute('role', 'dialog');
  backdrop.setAttribute('aria-modal', 'true');
  backdrop.dataset.testid = 'artwork-viewer-modal';

  const card = document.createElement('div');
  card.className = 'modal-card modal-card--viewer';
  card.innerHTML = `
    <button type="button" class="toy-btn toy-btn--cream modal-close-x" aria-label="Close" data-action="close">
      ${ICONS.cross}
    </button>
    <h2 class="modal-title">${opts.artwork.pageName}</h2>
    <div class="modal-artwork-frame">
      <img class="modal-artwork-img" src="${opts.artwork.previewDataUrl}" alt="${opts.artwork.pageName}" />
    </div>
    <div class="modal-actions">
      <button type="button" class="toy-btn toy-btn--orange modal-pill-btn" data-action="keep">
        ${ICONS.brush}
        <span>Keep Coloring</span>
      </button>
      <button type="button" class="toy-btn toy-btn--mint modal-pill-btn" data-action="download">
        ${ICONS.download}
        <span>Save PNG</span>
      </button>
      <button type="button" class="toy-btn toy-btn--coral modal-pill-btn" data-action="delete">
        ${ICONS.trash}
        <span>Delete</span>
      </button>
    </div>
  `;
  backdrop.appendChild(card);

  const close = () => backdrop.remove();

  card.querySelector('[data-action="close"]')?.addEventListener('click', close);
  card.querySelector('[data-action="keep"]')?.addEventListener('click', () => {
    close();
    opts.onKeepColoring(opts.artwork);
  });
  card.querySelector('[data-action="download"]')?.addEventListener('click', () => {
    triggerPngDownload(opts.artwork.previewDataUrl, sanitizeFilename(opts.artwork.pageName));
  });
  card.querySelector('[data-action="delete"]')?.addEventListener('click', () => {
    openConfirmModal({
      title: 'Delete Drawing?',
      message: 'This will remove it from My Art Gallery.',
      confirmLabel: 'Yes, Delete',
      onConfirm: () => {
        close();
        opts.onDelete(opts.artwork);
      },
    });
  });

  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) close();
  });

  document.body.appendChild(backdrop);
  return close;
}
