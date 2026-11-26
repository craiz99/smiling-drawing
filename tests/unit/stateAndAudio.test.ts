import { beforeEach, describe, expect, it, vi } from 'vitest';
import { GalleryStorage } from '../../src/state/galleryStorage';
import { AppStore } from '../../src/state/appStore';
import { SoundEngine } from '../../src/audio/soundEngine';
import type { SavedArtwork } from '../../src/art/types';

function makeArtwork(id: string, updatedAt: number): SavedArtwork {
  return {
    id,
    baseId: 'dogday',
    variant: 'cartoon',
    pageName: 'DogDay',
    createdAt: updatedAt - 1000,
    updatedAt,
    previewDataUrl: 'data:image/png;base64,PREVIEW',
    paintLayerDataUrl: 'data:image/png;base64,PAINT',
    stickers: [],
  };
}

describe('GalleryStorage (IndexedDB + localStorage fallback)', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('saves, lists newest-first, updates, and deletes artworks in IndexedDB', async () => {
    const storage = new GalleryStorage();
    await storage.saveArtwork(makeArtwork('a1', 1000));
    await storage.saveArtwork(makeArtwork('a2', 2000));

    let list = await storage.listArtworks();
    expect(list.map((x) => x.id)).toEqual(['a2', 'a1']);

    await storage.saveArtwork({ ...makeArtwork('a1', 3000), pageName: 'Nightmare DogDay' });
    list = await storage.listArtworks();
    expect(list[0].id).toBe('a1');
    expect(list[0].pageName).toBe('Nightmare DogDay');

    await storage.deleteArtwork('a1');
    await storage.deleteArtwork('a2');
    expect(await storage.listArtworks()).toHaveLength(0);
  });

  it('falls back seamlessly to localStorage when IndexedDB is unavailable', async () => {
    const originalIdb = globalThis.indexedDB;
    Object.defineProperty(globalThis, 'indexedDB', { configurable: true, value: undefined });

    try {
      const storage = new GalleryStorage();
      await storage.saveArtwork(makeArtwork('ls-1', 5000));
      await storage.saveArtwork(makeArtwork('ls-2', 6000));

      const freshStorage = new GalleryStorage();
      const loaded = await freshStorage.listArtworks();
      expect(loaded.map((x) => x.id)).toEqual(['ls-2', 'ls-1']);

      await freshStorage.deleteArtwork('ls-2');
      expect((await freshStorage.listArtworks()).map((x) => x.id)).toEqual(['ls-1']);
    } finally {
      Object.defineProperty(globalThis, 'indexedDB', { configurable: true, value: originalIdb });
    }
  });

  it('persists preferences and template drafts cleanly', () => {
    const storage = new GalleryStorage();
    expect(storage.loadPreferences()).toEqual({ soundEnabled: true, showColorGuide: true });

    storage.savePreferences({ soundEnabled: false, showColorGuide: false });
    expect(storage.loadPreferences()).toEqual({ soundEnabled: false, showColorGuide: false });

    storage.saveDraft('dogday-cartoon', { paintLayerDataUrl: 'data:image/png;base64,X', stickers: [] });
    expect(storage.loadDraft('dogday-cartoon')?.paintLayerDataUrl).toBe('data:image/png;base64,X');

    storage.clearDraft('dogday-cartoon');
    expect(storage.loadDraft('dogday-cartoon')).toBeNull();
  });
});

describe('AppStore', () => {
  it('manages state transitions and notifies subscribers', () => {
    const store = new AppStore();
    const listener = vi.fn();
    const unsub = store.subscribe(listener);

    store.openStudio('prototype', { variant: 'nightmare' });
    expect(store.getState().view).toBe('studio');
    expect(store.getState().activePageBaseId).toBe('prototype');
    expect(store.getState().variant).toBe('nightmare');

    store.openMyArt();
    expect(store.getState().view).toBe('my-art');

    store.openHome();
    expect(store.getState().view).toBe('home');
    expect(listener).toHaveBeenCalledTimes(3);

    unsub();
    store.setState({ soundEnabled: false });
    expect(listener).toHaveBeenCalledTimes(3);
  });
});

describe('SoundEngine', () => {
  it('synthesizes all playful sound effects when enabled and no-ops cleanly when muted or unsupported', () => {
    const startMock = vi.fn();
    const stopMock = vi.fn();
    const connectMock = vi.fn();

    class MockAudioContext {
      currentTime = 0;
      state = 'running';
      destination = {};
      resume = vi.fn().mockResolvedValue(undefined);
      createOscillator() {
        return {
          type: 'sine',
          frequency: { setValueAtTime: vi.fn(), exponentialRampToValueAtTime: vi.fn() },
          connect: connectMock,
          start: startMock,
          stop: stopMock,
        };
      }
      createGain() {
        return {
          gain: { setValueAtTime: vi.fn(), exponentialRampToValueAtTime: vi.fn() },
          connect: connectMock,
        };
      }
    }

    const originalAC = globalThis.AudioContext;
    (globalThis as unknown as { AudioContext: typeof MockAudioContext }).AudioContext = MockAudioContext;

    try {
      const sound = new SoundEngine(true);
      expect(sound.isEnabled()).toBe(true);
      sound.playButtonClick();
      sound.playMarkerSwish();
      sound.playGlitterTwinkle();
      sound.playStickerPop();
      sound.playUndoBoing();
      sound.playModeShimmer(true);
      sound.playModeShimmer(false);
      sound.playCelebrationFanfare();
      expect(startMock).toHaveBeenCalled();

      startMock.mockClear();
      sound.setEnabled(false);
      sound.playButtonClick();
      expect(startMock).not.toHaveBeenCalled();
    } finally {
      (globalThis as unknown as { AudioContext: typeof AudioContext }).AudioContext = originalAC;
    }
  });
});
