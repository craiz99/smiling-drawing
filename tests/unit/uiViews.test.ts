import { beforeEach, describe, expect, it } from 'vitest';
import { AppStore } from '../../src/state/appStore';
import { GalleryStorage } from '../../src/state/galleryStorage';
import { SoundEngine } from '../../src/audio/soundEngine';
import { renderHomeView } from '../../src/ui/homeView';
import { renderStudioView } from '../../src/ui/studioView';
import { renderMyArtView } from '../../src/ui/myArtView';
import { sanitizeFilename } from '../../src/ui/modals';

describe('UI Views & Modals Integration', () => {
  let root: HTMLElement;
  let storage: GalleryStorage;
  let sound: SoundEngine;
  let store: AppStore;

  beforeEach(async () => {
    document.body.innerHTML = '<div id="root"></div>';
    root = document.getElementById('root')!;
    localStorage.clear();
    storage = new GalleryStorage();
    for (const existing of await storage.listArtworks()) {
      await storage.deleteArtwork(existing.id);
    }
    sound = new SoundEngine(false);
    store = new AppStore();
  });

  it('renders Home view with 5 category tabs, Nightmare toggle, and My Art badge', () => {
    renderHomeView(root, store, sound, storage);

    expect(root.querySelector('[data-testid="my-art-count"]')?.textContent).toBe('0');
    expect(root.querySelectorAll('[data-category]')).toHaveLength(5);
    expect(root.querySelectorAll('.char-card')).toHaveLength(8); // Big Scenes default

    // Switch to Prototype tab
    root.querySelector<HTMLButtonElement>('#tab-playtime')!.click();
    expect(store.getState().activeCategory).toBe('playtime');
    renderHomeView(root, store, sound, storage);
    expect(root.querySelector('#card-prototype')).not.toBeNull();

    // Switch to Nightmare mode
    root.querySelector<HTMLButtonElement>('#btn-mode-nightmare')!.click();
    expect(store.getState().variant).toBe('nightmare');
    renderHomeView(root, store, sound, storage);
    expect(root.querySelector('.char-card-badge')?.textContent).toBe('NIGHTMARE');

    // Click Free Draw tab opens studio directly
    root.querySelector<HTMLButtonElement>('#tab-free')!.click();
    expect(store.getState().view).toBe('studio');
    expect(store.getState().activePageBaseId).toBe('free-draw');
  });

  it('renders Studio view, toggles tools/markers/guide/variant, confirms clear, and saves on Done!', async () => {
    store.openStudio('critters-picnic', { variant: 'cartoon' });
    const cleanup = renderStudioView(root, store, sound, storage);

    // 14 standing markers
    expect(root.querySelectorAll('.marker-btn')).toHaveLength(14);
    expect(root.querySelector('#color-guide-card')).not.toBeNull();

    // Toggle Color Guide off & on
    root.querySelector<HTMLButtonElement>('#btn-color-guide')!.click();
    expect(store.getState().showColorGuide).toBe(false);
    expect(root.querySelector('#color-guide-card')?.classList.contains('is-hidden')).toBe(true);

    // Switch to Stickers -> popover opens -> pick a sticker
    root.querySelector<HTMLButtonElement>('#tool-sticker')!.click();
    expect(root.querySelector<HTMLElement>('#sticker-popover')!.hidden).toBe(false);
    root.querySelector<HTMLButtonElement>('[data-sticker-id="rainbow"]')!.click();
    expect(store.getState().activeStickerId).toBe('rainbow');
    expect(root.querySelector<HTMLElement>('#sticker-popover')!.hidden).toBe(true);

    // Pick a marker color switches back to marker tool
    root.querySelector<HTMLButtonElement>('[data-marker-hex="#2CC352"]')!.click();
    expect(store.getState().activeTool).toBe('marker');
    expect(store.getState().activeColor).toBe('#2CC352');

    // Switch Cartoon -> Nightmare in studio
    root.querySelector<HTMLButtonElement>('#btn-studio-variant')!.click();
    expect(store.getState().variant).toBe('nightmare');

    // Safe Clear modal cancel & confirm
    root.querySelector<HTMLButtonElement>('#btn-clear')!.click();
    expect(document.querySelector('[data-testid="confirm-modal"]')).not.toBeNull();
    document.querySelector<HTMLButtonElement>('[data-action="cancel"]')!.click();
    expect(document.querySelector('[data-testid="confirm-modal"]')).toBeNull();

    // Click Done! -> saves artwork & opens Celebration modal
    root.querySelector<HTMLButtonElement>('#btn-done')!.click();
    await new Promise((r) => setTimeout(r, 30));

    expect(store.getState().savedArtworks.length).toBeGreaterThanOrEqual(1);
    const celebration = document.querySelector('[data-testid="celebration-modal"]');
    expect(celebration).not.toBeNull();
    expect(celebration?.querySelector('[data-testid="saved-badge"]')?.textContent).toContain('Saved to My Art');

    // Click My Gallery from celebration modal
    celebration?.querySelector<HTMLButtonElement>('[data-action="gallery"]')!.click();
    expect(store.getState().view).toBe('my-art');

    cleanup();
  });

  it('renders My Art Gallery empty and populated states, Lightbox Keep Coloring, and Safe Delete', async () => {
    renderMyArtView(root, store, sound, storage);
    expect(root.querySelector('[data-testid="empty-gallery"]')).not.toBeNull();

    const saved = await storage.saveArtwork({
      id: 'gallery-1',
      baseId: 'catnap',
      variant: 'nightmare',
      pageName: 'Nightmare CatNap',
      createdAt: 1000,
      updatedAt: 2000,
      previewDataUrl: 'data:image/png;base64,AA==',
      paintLayerDataUrl: 'data:image/png;base64,BB==',
      stickers: [],
    });
    store.setState({ savedArtworks: [saved] });
    renderMyArtView(root, store, sound, storage);

    expect(root.querySelectorAll('.saved-frame')).toHaveLength(1);
    expect(root.querySelector('.saved-frame-name')?.textContent).toBe('Nightmare CatNap');

    // Open Lightbox Viewer -> Keep Coloring
    root.querySelector<HTMLButtonElement>('[data-view-id="gallery-1"]')!.click();
    const viewer = document.querySelector('[data-testid="artwork-viewer-modal"]');
    expect(viewer).not.toBeNull();
    viewer?.querySelector<HTMLButtonElement>('[data-action="keep"]')!.click();
    expect(store.getState().view).toBe('studio');
    expect(store.getState().editingArtworkId).toBe('gallery-1');
    expect(store.getState().variant).toBe('nightmare');

    // Reopen Lightbox -> Delete with Safe Confirm
    renderMyArtView(root, store, sound, storage);
    root.querySelector<HTMLButtonElement>('[data-view-id="gallery-1"]')!.click();
    document.querySelector<HTMLButtonElement>('[data-action="delete"]')!.click();
    document.querySelector<HTMLButtonElement>('[data-testid="confirm-modal"] [data-action="confirm"]')!.click();
    await new Promise((r) => setTimeout(r, 30));
    expect(store.getState().savedArtworks).toHaveLength(0);

    expect(sanitizeFilename('Nightmare Critters Picnic!')).toBe('nightmare-critters-picnic-smiling-drawing.png');
  });
});
