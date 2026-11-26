import './styles/tokens.css';
import './styles/main.css';
import { AppStore } from './state/appStore';
import { GalleryStorage } from './state/galleryStorage';
import { SoundEngine } from './audio/soundEngine';
import { renderHomeView } from './ui/homeView';
import { renderStudioView } from './ui/studioView';
import { renderMyArtView } from './ui/myArtView';

export async function mountApp(root: HTMLElement): Promise<{
  store: AppStore;
  storage: GalleryStorage;
  sound: SoundEngine;
  destroy: () => void;
}> {
  const storage = new GalleryStorage();
  const prefs = storage.loadPreferences();
  const savedArtworks = await storage.listArtworks();

  const sound = new SoundEngine(prefs.soundEnabled);
  const store = new AppStore({
    soundEnabled: prefs.soundEnabled,
    showColorGuide: prefs.showColorGuide,
    savedArtworks,
  });

  let cleanupView: (() => void) | null = null;

  const syncTheme = () => {
    const { variant } = store.getState();
    document.documentElement.dataset.variant = variant;
  };

  const render = () => {
    cleanupView?.();
    cleanupView = null;
    syncTheme();

    const { view } = store.getState();
    if (view === 'studio') {
      cleanupView = renderStudioView(root, store, sound, storage);
    } else if (view === 'my-art') {
      cleanupView = renderMyArtView(root, store, sound, storage);
    } else {
      cleanupView = renderHomeView(root, store, sound, storage);
    }
  };

  const unsubscribe = store.subscribe((next, prev) => {
    syncTheme();
    // Avoid full studio re-render on minor tool/color/guide/sound updates inside Studio
    if (next.view === 'studio' && prev.view === 'studio' && next.activePageBaseId === prev.activePageBaseId) {
      return;
    }
    render();
  });

  render();

  return {
    store,
    storage,
    sound,
    destroy: () => {
      unsubscribe();
      cleanupView?.();
    },
  };
}

const rootEl = document.getElementById('app');
if (rootEl) {
  void mountApp(rootEl);
}
