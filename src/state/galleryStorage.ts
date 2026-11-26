import type { PlacedSticker, SavedArtwork, SavedPreferences } from '../art/types';

const DB_NAME = 'smiling-drawing-db';
const DB_VERSION = 1;
const STORE_NAME = 'artworks';
const LS_GALLERY_KEY = 'smiling-drawing:gallery:v1';
const LS_PREFS_KEY = 'smiling-drawing:prefs:v1';
const LS_DRAFT_PREFIX = 'smiling-drawing:draft:';

export interface DraftData {
  paintLayerDataUrl: string;
  stickers: PlacedSticker[];
}

export class GalleryStorage {
  private memoryArtworks = new Map<string, SavedArtwork>();
  private dbPromise: Promise<IDBDatabase | null> | null = null;

  private openDb(): Promise<IDBDatabase | null> {
    if (this.dbPromise) return this.dbPromise;
    if (typeof indexedDB === 'undefined') {
      this.dbPromise = Promise.resolve(null);
      return this.dbPromise;
    }

    this.dbPromise = new Promise((resolve) => {
      try {
        const req = indexedDB.open(DB_NAME, DB_VERSION);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(STORE_NAME)) {
            db.createObjectStore(STORE_NAME, { keyPath: 'id' });
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
    return this.dbPromise;
  }

  async listArtworks(): Promise<SavedArtwork[]> {
    const db = await this.openDb();
    if (db) {
      try {
        const items = await new Promise<SavedArtwork[]>((resolve, reject) => {
          const tx = db.transaction(STORE_NAME, 'readonly');
          const store = tx.objectStore(STORE_NAME);
          const req = store.getAll();
          req.onsuccess = () => resolve((req.result as SavedArtwork[]) ?? []);
          req.onerror = () => reject(req.error);
        });
        return items.sort((a, b) => b.updatedAt - a.updatedAt);
      } catch {
        // Fall through to localStorage
      }
    }

    const lsItems = this.readLocalStorageGallery();
    if (lsItems) {
      return lsItems.sort((a, b) => b.updatedAt - a.updatedAt);
    }

    return Array.from(this.memoryArtworks.values()).sort((a, b) => b.updatedAt - a.updatedAt);
  }

  async saveArtwork(artwork: SavedArtwork): Promise<SavedArtwork> {
    this.memoryArtworks.set(artwork.id, artwork);

    const db = await this.openDb();
    if (db) {
      try {
        await new Promise<void>((resolve, reject) => {
          const tx = db.transaction(STORE_NAME, 'readwrite');
          tx.objectStore(STORE_NAME).put(artwork);
          tx.oncomplete = () => resolve();
          tx.onerror = () => reject(tx.error);
        });
        return artwork;
      } catch {
        // Fall through to localStorage
      }
    }

    const existing = this.readLocalStorageGallery() ?? [];
    const next = [artwork, ...existing.filter((item) => item.id !== artwork.id)];
    this.writeLocalStorageGallery(next);
    return artwork;
  }

  async deleteArtwork(id: string): Promise<void> {
    this.memoryArtworks.delete(id);

    const db = await this.openDb();
    if (db) {
      try {
        await new Promise<void>((resolve, reject) => {
          const tx = db.transaction(STORE_NAME, 'readwrite');
          tx.objectStore(STORE_NAME).delete(id);
          tx.oncomplete = () => resolve();
          tx.onerror = () => reject(tx.error);
        });
        return;
      } catch {
        // Fall through to localStorage
      }
    }

    const existing = this.readLocalStorageGallery();
    if (existing) {
      this.writeLocalStorageGallery(existing.filter((item) => item.id !== id));
    }
  }

  loadPreferences(): SavedPreferences {
    try {
      const raw = localStorage.getItem(LS_PREFS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<SavedPreferences>;
        return {
          soundEnabled: parsed.soundEnabled ?? true,
          showColorGuide: parsed.showColorGuide ?? true,
        };
      }
    } catch {
      // Ignore storage errors
    }
    return { soundEnabled: true, showColorGuide: true };
  }

  savePreferences(prefs: SavedPreferences): void {
    try {
      localStorage.setItem(LS_PREFS_KEY, JSON.stringify(prefs));
    } catch {
      // Ignore quota/private mode errors
    }
  }

  saveDraft(pageId: string, draft: DraftData): void {
    try {
      localStorage.setItem(`${LS_DRAFT_PREFIX}${pageId}`, JSON.stringify(draft));
    } catch {
      // Gracefully ignore quota errors for large drafts
    }
  }

  loadDraft(pageId: string): DraftData | null {
    try {
      const raw = localStorage.getItem(`${LS_DRAFT_PREFIX}${pageId}`);
      if (!raw) return null;
      return JSON.parse(raw) as DraftData;
    } catch {
      return null;
    }
  }

  clearDraft(pageId: string): void {
    try {
      localStorage.removeItem(`${LS_DRAFT_PREFIX}${pageId}`);
    } catch {
      // Ignore errors
    }
  }

  private readLocalStorageGallery(): SavedArtwork[] | null {
    try {
      const raw = localStorage.getItem(LS_GALLERY_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? (parsed as SavedArtwork[]) : null;
    } catch {
      return null;
    }
  }

  private writeLocalStorageGallery(items: SavedArtwork[]): void {
    try {
      localStorage.setItem(LS_GALLERY_KEY, JSON.stringify(items));
    } catch {
      // If quota exceeded, keep the newest entries that fit
      let trimmed = [...items];
      while (trimmed.length > 1) {
        trimmed = trimmed.slice(0, -1);
        try {
          localStorage.setItem(LS_GALLERY_KEY, JSON.stringify(trimmed));
          return;
        } catch {
          // Continue trimming
        }
      }
    }
  }
}
