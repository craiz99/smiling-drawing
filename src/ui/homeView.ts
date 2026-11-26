import type { CharacterCategory, CharacterVariant } from '../art/types';
import { FREE_DRAW_ENTRY, getEntriesByCategory } from '../art/index';
import { renderPreviewToCanvas } from '../engine/regionMaskEngine';
import type { AppStore } from '../state/appStore';
import type { SoundEngine } from '../audio/soundEngine';
import type { GalleryStorage } from '../state/galleryStorage';
import { ICONS } from './icons';

interface CategoryTabDef {
  id: CharacterCategory;
  label: string;
  btnClass: string;
  icon: string;
}

const CATEGORY_TABS: CategoryTabDef[] = [
  { id: 'smiling', label: 'Smiling', btnClass: 'toy-btn--orange', icon: ICONS.tabSmiling },
  { id: 'nightmare', label: 'Nightmare', btnClass: 'toy-btn--purple', icon: ICONS.nightmareFace },
  { id: 'playtime', label: 'Prototype', btnClass: 'toy-btn--teal', icon: ICONS.tabPrototype },
  { id: 'scenes', label: 'Big Scenes', btnClass: 'toy-btn--coral', icon: ICONS.tabScenes },
  { id: 'free', label: 'Free Draw', btnClass: 'toy-btn--rainbow', icon: ICONS.tabFreeDraw },
];

export function renderHomeView(
  container: HTMLElement,
  store: AppStore,
  sound: SoundEngine,
  storage: GalleryStorage
): () => void {
  document.body.classList.remove('studio-locked');
  const state = store.getState();
  const isNM = state.variant === 'nightmare';
  const savedCount = state.savedArtworks.length;
  const activeCategory: CharacterCategory = state.activeCategory === 'free' ? 'scenes' : state.activeCategory;
  const entries = getEntriesByCategory(activeCategory);

  container.innerHTML = `
    <main class="home-shell" data-testid="home-view">
      <header class="home-header">
        <div class="home-header-left">
          <button type="button" id="btn-my-art" class="toy-btn toy-btn--coral my-art-btn" data-testid="my-art-btn">
            ${ICONS.myArtFrame}
            <span>My Art</span>
            <span class="my-art-badge" data-testid="my-art-count">${savedCount}</span>
          </button>
        </div>

        <h1 class="brand-title">
          <span class="brand-sun">${ICONS.sunBrand}</span>
          <span>Smiling Drawing</span>
        </h1>

        <div class="home-header-right">
          <div class="variant-switch" role="group" aria-label="Cartoon or Nightmare mode">
            <button
              type="button"
              id="btn-mode-cartoon"
              class="variant-option ${!isNM ? 'is-active' : ''}"
              data-mode="cartoon"
              aria-pressed="${!isNM}"
            >
              ${ICONS.cartoonSun}
              <span>Cartoon</span>
            </button>
            <button
              type="button"
              id="btn-mode-nightmare"
              class="variant-option ${isNM ? 'is-active' : ''}"
              data-mode="nightmare"
              aria-pressed="${isNM}"
            >
              ${ICONS.nightmareFace}
              <span>Nightmare</span>
            </button>
          </div>
          <button
            type="button"
            id="btn-home-sound"
            class="toy-btn toy-btn--coral sound-round-btn"
            aria-label="${state.soundEnabled ? 'Mute sound' : 'Turn sound on'}"
            aria-pressed="${state.soundEnabled}"
          >
            ${state.soundEnabled ? ICONS.soundOn : ICONS.soundOff}
          </button>
        </div>
      </header>

      <nav class="category-bar" aria-label="Character categories">
        ${CATEGORY_TABS.map(
          (tab) => `
          <button
            type="button"
            id="tab-${tab.id}"
            class="toy-btn ${tab.btnClass} category-tile ${activeCategory === tab.id ? 'is-active' : ''}"
            data-category="${tab.id}"
            aria-pressed="${activeCategory === tab.id}"
          >
            ${tab.icon}
            <span>${tab.label}</span>
          </button>
        `
        ).join('')}
      </nav>

      <section
        class="cards-grid ${activeCategory === 'scenes' ? 'cards-grid--scenes' : ''}"
        aria-label="Coloring pages"
        data-testid="character-grid"
      >
        ${entries
          .map(
            (entry) => `
          <button
            type="button"
            class="char-card"
            id="card-${entry.baseId}"
            data-base-id="${entry.baseId}"
            style="--card-tab: ${entry.tabColor}"
          >
            <div class="char-card-preview">
              <canvas class="char-card-canvas" width="400" height="300" data-preview-for="${entry.baseId}"></canvas>
              ${isNM ? `<span class="char-card-badge">NIGHTMARE</span>` : ''}
            </div>
            <div class="char-card-label">${isNM ? `Nightmare ${entry.name}` : entry.name}</div>
          </button>
        `
          )
          .join('')}
      </section>
    </main>
  `;

  // Render crisp live vector coloring outlines into every card preview canvas
  for (const entry of entries) {
    const previewCanvas = container.querySelector<HTMLCanvasElement>(`[data-preview-for="${entry.baseId}"]`);
    if (previewCanvas) {
      renderPreviewToCanvas(previewCanvas, entry.build(state.variant), false);
    }
  }

  // Event wiring
  container.querySelector('#btn-my-art')?.addEventListener('click', () => {
    sound.playButtonClick();
    store.openMyArt();
  });

  const switchVariant = (nextVariant: CharacterVariant) => {
    if (store.getState().variant === nextVariant) return;
    sound.playModeShimmer(nextVariant === 'nightmare');
    store.setState({ variant: nextVariant });
  };

  container.querySelector('#btn-mode-cartoon')?.addEventListener('click', () => switchVariant('cartoon'));
  container.querySelector('#btn-mode-nightmare')?.addEventListener('click', () => switchVariant('nightmare'));

  container.querySelector('#btn-home-sound')?.addEventListener('click', () => {
    const next = !store.getState().soundEnabled;
    sound.setEnabled(next);
    if (next) sound.playButtonClick();
    store.setState({ soundEnabled: next });
    storage.savePreferences({
      soundEnabled: next,
      showColorGuide: store.getState().showColorGuide,
    });
  });

  container.querySelectorAll<HTMLButtonElement>('[data-category]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.category as CharacterCategory;
      sound.playButtonClick();
      if (cat === 'free') {
        store.openStudio(FREE_DRAW_ENTRY.baseId);
        return;
      }
      store.setState({ activeCategory: cat });
    });
  });

  container.querySelectorAll<HTMLButtonElement>('[data-base-id]').forEach((card) => {
    card.addEventListener('click', () => {
      const baseId = card.dataset.baseId!;
      sound.playButtonClick();
      store.openStudio(baseId);
    });
  });

  return () => {};
}
