import type { AppStore } from '../state/appStore';
import type { SoundEngine } from '../audio/soundEngine';
import type { GalleryStorage } from '../state/galleryStorage';
import { ICONS } from './icons';
import { openArtworkViewerModal, sanitizeFilename, triggerPngDownload } from './modals';

export function renderMyArtView(
  container: HTMLElement,
  store: AppStore,
  sound: SoundEngine,
  storage: GalleryStorage
): () => void {
  document.body.classList.remove('studio-locked');
  const state = store.getState();
  const artworks = state.savedArtworks;

  container.innerHTML = `
    <main class="my-art-shell" data-testid="my-art-view">
      <header class="my-art-header">
        <div class="home-header-left">
          <button type="button" id="btn-back-home" class="toy-btn toy-btn--cream back-pill-btn">
            ${ICONS.backArrow}
            <span>Critters</span>
          </button>
        </div>

        <h1 class="my-art-title">
          <span>My Art Gallery</span>
          <span style="width:42px;height:42px;display:inline-flex;">${ICONS.palette}</span>
        </h1>

        <div class="home-header-right">
          <button
            type="button"
            id="btn-gallery-sound"
            class="toy-btn toy-btn--coral sound-round-btn"
            aria-label="${state.soundEnabled ? 'Mute sound' : 'Turn sound on'}"
          >
            ${state.soundEnabled ? ICONS.soundOn : ICONS.soundOff}
          </button>
        </div>
      </header>

      ${
        artworks.length === 0
          ? `
        <section class="empty-gallery-card" data-testid="empty-gallery">
          <div style="width:82px;height:82px;">${ICONS.starGold}</div>
          <h2>Your Art Wall is Ready!</h2>
          <p>Color any Smiling Critter, Nightmare Critter, Prototype, or Big Scene and tap the gold <strong>Done!</strong> star to hang your masterpiece here.</p>
          <button type="button" id="btn-empty-pick" class="toy-btn toy-btn--orange modal-pill-btn">
            ${ICONS.brush}
            <span>Pick a Picture!</span>
          </button>
        </section>
      `
          : `
        <section class="saved-grid" aria-label="Saved drawings" data-testid="saved-artworks-grid">
          ${artworks
            .map(
              (art) => `
            <article class="saved-frame" data-artwork-id="${art.id}">
              <button type="button" class="saved-frame-img-btn" data-view-id="${art.id}" aria-label="View ${art.pageName}">
                <img class="saved-frame-img" src="${art.previewDataUrl}" alt="${art.pageName}" />
                ${art.variant === 'nightmare' ? `<span class="char-card-badge">NIGHTMARE</span>` : ''}
              </button>
              <div class="saved-frame-footer">
                <span class="saved-frame-name">${art.pageName}</span>
                <div class="saved-frame-actions">
                  <button type="button" class="mini-action-btn" data-view-id="${art.id}" aria-label="View ${art.pageName}" title="View & Keep Coloring">
                    ${ICONS.eye}
                  </button>
                  <button type="button" class="mini-action-btn" data-download-id="${art.id}" aria-label="Download ${art.pageName}" title="Save PNG">
                    ${ICONS.download}
                  </button>
                </div>
              </div>
            </article>
          `
            )
            .join('')}
        </section>
      `
      }
    </main>
  `;

  container.querySelector('#btn-back-home')?.addEventListener('click', () => {
    sound.playButtonClick();
    store.openHome();
  });

  container.querySelector('#btn-empty-pick')?.addEventListener('click', () => {
    sound.playButtonClick();
    store.openHome();
  });

  container.querySelector('#btn-gallery-sound')?.addEventListener('click', () => {
    const next = !store.getState().soundEnabled;
    sound.setEnabled(next);
    if (next) sound.playButtonClick();
    store.setState({ soundEnabled: next });
    storage.savePreferences({
      soundEnabled: next,
      showColorGuide: store.getState().showColorGuide,
    });
  });

  const openViewerById = (id: string) => {
    const art = store.getState().savedArtworks.find((a) => a.id === id);
    if (!art) return;
    sound.playButtonClick();
    openArtworkViewerModal({
      artwork: art,
      onKeepColoring: (selected) => {
        sound.playButtonClick();
        store.openStudio(selected.baseId, {
          variant: selected.variant,
          editingArtworkId: selected.id,
        });
      },
      onDelete: async (selected) => {
        sound.playUndoBoing();
        await storage.deleteArtwork(selected.id);
        const refreshed = await storage.listArtworks();
        store.setState({ savedArtworks: refreshed });
      },
    });
  };

  container.querySelectorAll<HTMLButtonElement>('[data-view-id]').forEach((btn) => {
    btn.addEventListener('click', () => openViewerById(btn.dataset.viewId!));
  });

  container.querySelectorAll<HTMLButtonElement>('[data-download-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const art = store.getState().savedArtworks.find((a) => a.id === btn.dataset.downloadId);
      if (!art) return;
      sound.playButtonClick();
      triggerPngDownload(art.previewDataUrl, sanitizeFilename(art.pageName));
    });
  });

  return () => {};
}
