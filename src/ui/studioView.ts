import type { BrushSize, SavedArtwork, ToolType } from '../art/types';
import { getCharacterPage } from '../art/index';
import { MARKER_PALETTE } from '../art/palette';
import { STICKERS } from '../art/stickers';
import { CanvasStudioEngine } from '../engine/canvasStudio';
import { renderPreviewToCanvas } from '../engine/regionMaskEngine';
import type { AppStore } from '../state/appStore';
import type { SoundEngine } from '../audio/soundEngine';
import type { GalleryStorage } from '../state/galleryStorage';
import { ICONS, renderStandingMarkerSvg } from './icons';
import { openCelebrationModal, openConfirmModal } from './modals';

export function renderStudioView(
  container: HTMLElement,
  store: AppStore,
  sound: SoundEngine,
  storage: GalleryStorage
): () => void {
  document.body.classList.add('studio-locked');
  const state = store.getState();
  let page = getCharacterPage(state.activePageBaseId, state.variant);
  const isFree = Boolean(page.isFreeDraw);

  container.innerHTML = `
    <div class="studio-shell" data-testid="studio-view">
      <header class="studio-topbar">
        <div class="topbar-group">
          <div class="topbar-action">
            <button type="button" id="btn-studio-home" class="toy-btn toy-btn--orange topbar-icon-btn" aria-label="Home">
              ${ICONS.home}
            </button>
            <span class="topbar-label">Home</span>
          </div>
          <div class="topbar-action">
            <button type="button" id="btn-undo" class="toy-btn toy-btn--blue topbar-icon-btn" aria-label="Undo" disabled>
              ${ICONS.undo}
            </button>
            <span class="topbar-label">Undo</span>
          </div>
          <div class="topbar-action">
            <button type="button" id="btn-redo" class="toy-btn toy-btn--blue topbar-icon-btn" aria-label="Redo" disabled>
              ${ICONS.redo}
            </button>
            <span class="topbar-label">Redo</span>
          </div>
        </div>

        <div class="topbar-group">
          ${
            !isFree
              ? `
          <div class="topbar-action">
            <button
              type="button"
              id="btn-studio-variant"
              class="topbar-toggle-pill"
              aria-label="Switch Cartoon or Nightmare mode"
              aria-pressed="${state.variant === 'nightmare'}"
            >
              <span class="pill-switch-track ${state.variant === 'nightmare' ? 'is-nightmare is-on' : ''}">
                <span class="pill-switch-knob"></span>
                <span class="pill-switch-icons">
                  ${ICONS.cartoonSun}
                  ${ICONS.nightmareFace}
                </span>
              </span>
            </button>
            <span class="topbar-label">Cartoon / Nightmare</span>
          </div>

          <div class="topbar-action">
            <button
              type="button"
              id="btn-color-guide"
              class="topbar-toggle-pill"
              aria-label="Toggle Color Guide"
              aria-pressed="${state.showColorGuide}"
            >
              <span class="pill-switch-track ${state.showColorGuide ? 'is-guide-on is-on' : 'is-guide-off'}">
                <span class="pill-switch-knob"></span>
                <span class="pill-switch-icons">
                  ${ICONS.colorWheel}
                  <span></span>
                </span>
              </span>
            </button>
            <span class="topbar-label">Color Guide</span>
          </div>
          `
              : ''
          }
        </div>

        <div class="topbar-group">
          <div class="topbar-action">
            <button
              type="button"
              id="btn-studio-sound"
              class="toy-btn toy-btn--teal topbar-icon-btn"
              aria-label="${state.soundEnabled ? 'Mute sound' : 'Turn sound on'}"
            >
              ${state.soundEnabled ? ICONS.soundOn : ICONS.soundOff}
            </button>
            <span class="topbar-label">Sound</span>
          </div>
          <div class="topbar-action">
            <button type="button" id="btn-clear" class="toy-btn toy-btn--cream topbar-icon-btn" aria-label="Clear page">
              ${ICONS.clearBroom}
            </button>
            <span class="topbar-label">Clear</span>
          </div>
          <div class="topbar-action">
            <button type="button" id="btn-done" class="toy-btn toy-btn--gold topbar-icon-btn" aria-label="Done and save">
              ${ICONS.starDone}
            </button>
            <span class="topbar-label">Done!</span>
          </div>
        </div>
      </header>

      <div class="studio-workspace">
        <aside class="tool-rail" aria-label="Drawing tools">
          <button
            type="button"
            id="tool-marker"
            class="toy-btn toy-btn--orange tool-btn ${state.activeTool === 'marker' ? 'is-active' : ''}"
            data-tool="marker"
            aria-label="Magic Marker"
            title="Magic Marker"
          >
            ${ICONS.toolMarker}
          </button>
          <button
            type="button"
            id="tool-glitter"
            class="toy-btn toy-btn--blue tool-btn ${state.activeTool === 'glitter' ? 'is-active' : ''}"
            data-tool="glitter"
            aria-label="Rainbow Glitter Brush"
            title="Rainbow Glitter"
          >
            ${ICONS.toolGlitter}
          </button>
          <button
            type="button"
            id="tool-sticker"
            class="toy-btn toy-btn--pink tool-btn ${state.activeTool === 'sticker' ? 'is-active' : ''}"
            data-tool="sticker"
            aria-label="Cute Stickers"
            title="Stickers"
          >
            ${ICONS.toolStickers}
          </button>
          <button
            type="button"
            id="tool-eraser"
            class="toy-btn toy-btn--teal tool-btn ${state.activeTool === 'eraser' ? 'is-active' : ''}"
            data-tool="eraser"
            aria-label="Soft Pink Eraser"
            title="Eraser"
          >
            ${ICONS.toolEraser}
          </button>

          <div class="tool-divider" aria-hidden="true"></div>

          <button
            type="button"
            id="size-medium"
            class="toy-btn toy-btn--cream size-btn ${state.brushSize === 'medium' ? 'is-active' : ''}"
            data-size="medium"
            aria-label="Medium tip"
          >
            <span class="size-dot size-dot--medium"></span>
            <span>Med</span>
          </button>
          <button
            type="button"
            id="size-big"
            class="toy-btn toy-btn--cream size-btn ${state.brushSize === 'big' ? 'is-active' : ''}"
            data-size="big"
            aria-label="Big tip"
          >
            <span class="size-dot size-dot--big"></span>
            <span>Big</span>
          </button>

          <div id="sticker-popover" class="sticker-popover" hidden role="listbox" aria-label="Choose a sticker">
            ${STICKERS.map(
              (stk) => `
              <button
                type="button"
                class="sticker-choice ${state.activeStickerId === stk.id ? 'is-active' : ''}"
                data-sticker-id="${stk.id}"
                aria-label="${stk.name}"
                title="${stk.name}"
              >
                ${stk.svg}
              </button>
            `
            ).join('')}
          </div>
        </aside>

        <div class="canvas-stage">
          <div class="paper-frame">
            <canvas id="drawing-canvas" class="drawing-canvas" data-testid="drawing-canvas"></canvas>
            <canvas id="fx-canvas" class="fx-canvas"></canvas>
            ${
              !isFree
                ? `
            <div
              id="color-guide-card"
              class="color-guide-card ${state.showColorGuide ? '' : 'is-hidden'}"
              data-testid="color-guide-card"
              title="Tap to hide or show Color Guide"
            >
              <canvas id="color-guide-canvas" class="color-guide-canvas" width="320" height="240"></canvas>
              <div class="color-guide-caption">Color Guide</div>
            </div>
            `
                : ''
            }
          </div>
        </div>
      </div>

      <footer class="marker-tray-wrap">
        <div class="marker-tray" role="radiogroup" aria-label="Marker colors">
          ${MARKER_PALETTE.map(
            (m) => `
            <button
              type="button"
              class="marker-btn ${state.activeColor === m.hex && state.activeTool === 'marker' ? 'is-active' : ''}"
              data-marker-hex="${m.hex}"
              style="--marker-glow: ${m.hex}"
              aria-label="${m.name}"
              title="${m.name}"
              aria-checked="${state.activeColor === m.hex}"
              role="radio"
            >
              ${renderStandingMarkerSvg(m)}
            </button>
          `
          ).join('')}
        </div>
      </footer>
    </div>
  `;

  const drawingCanvas = container.querySelector<HTMLCanvasElement>('#drawing-canvas')!;
  const fxCanvas = container.querySelector<HTMLCanvasElement>('#fx-canvas');
  const guideCanvas = container.querySelector<HTMLCanvasElement>('#color-guide-canvas');
  const guideCard = container.querySelector<HTMLElement>('#color-guide-card');
  const undoBtn = container.querySelector<HTMLButtonElement>('#btn-undo')!;
  const redoBtn = container.querySelector<HTMLButtonElement>('#btn-redo')!;
  const stickerPopover = container.querySelector<HTMLElement>('#sticker-popover')!;

  if (guideCanvas && !isFree) {
    renderPreviewToCanvas(guideCanvas, page, true);
  }

  const saveCurrentDraft = () => {
    if (store.getState().editingArtworkId) return; // Don't overwrite template draft when editing a gallery piece
    storage.saveDraft(page.id, {
      paintLayerDataUrl: engine.exportPaintLayerPng(),
      stickers: engine.getPlacedStickers(),
    });
  };

  const engine = new CanvasStudioEngine(drawingCanvas, fxCanvas, page, {
    getToolState: () => {
      const s = store.getState();
      return {
        tool: s.activeTool,
        color: s.activeColor,
        size: s.brushSize,
        stickerId: s.activeStickerId,
      };
    },
    onHistoryChange: (canUndo, canRedo) => {
      undoBtn.disabled = !canUndo;
      redoBtn.disabled = !canRedo;
    },
    onStrokeSound: (tool) => {
      if (tool === 'glitter') sound.playGlitterTwinkle();
      else sound.playMarkerSwish();
    },
    onStickerSound: () => sound.playStickerPop(),
    onAutoSave: saveCurrentDraft,
  });

  // Hydrate either the reopened saved gallery artwork OR existing in-progress draft
  const editingArt = state.editingArtworkId
    ? state.savedArtworks.find((a) => a.id === state.editingArtworkId)
    : undefined;
  if (editingArt) {
    void engine.restoreState(editingArt.paintLayerDataUrl, editingArt.stickers);
  } else {
    const draft = storage.loadDraft(page.id);
    if (draft) {
      void engine.restoreState(draft.paintLayerDataUrl, draft.stickers);
    }
  }

  const syncToolVisuals = () => {
    const s = store.getState();
    container.querySelectorAll<HTMLButtonElement>('[data-tool]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.tool === s.activeTool);
    });
    container.querySelectorAll<HTMLButtonElement>('[data-size]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.size === s.brushSize);
    });
    container.querySelectorAll<HTMLButtonElement>('[data-marker-hex]').forEach((btn) => {
      const isSelected = btn.dataset.markerHex === s.activeColor && s.activeTool === 'marker';
      btn.classList.toggle('is-active', isSelected);
      btn.setAttribute('aria-checked', String(isSelected));
    });
    container.querySelectorAll<HTMLButtonElement>('[data-sticker-id]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.stickerId === s.activeStickerId);
    });
  };

  // Top Bar actions
  container.querySelector('#btn-studio-home')?.addEventListener('click', () => {
    sound.playButtonClick();
    saveCurrentDraft();
    store.openHome();
  });

  undoBtn.addEventListener('click', () => {
    sound.playUndoBoing();
    void engine.undo();
  });

  redoBtn.addEventListener('click', () => {
    sound.playButtonClick();
    void engine.redo();
  });

  // In-studio Cartoon <-> Nightmare switch (preserves independent drafts for each mode!)
  const variantBtn = container.querySelector<HTMLButtonElement>('#btn-studio-variant');
  variantBtn?.addEventListener('click', () => {
    saveCurrentDraft();
    const nextVariant = store.getState().variant === 'cartoon' ? 'nightmare' : 'cartoon';
    sound.playModeShimmer(nextVariant === 'nightmare');
    store.setState({ variant: nextVariant, editingArtworkId: null });
    page = getCharacterPage(store.getState().activePageBaseId, nextVariant);
    engine.setPage(page, false);

    const draft = storage.loadDraft(page.id);
    if (draft) {
      void engine.restoreState(draft.paintLayerDataUrl, draft.stickers);
    }

    if (guideCanvas) {
      renderPreviewToCanvas(guideCanvas, page, true);
    }
    const track = variantBtn.querySelector('.pill-switch-track');
    track?.classList.toggle('is-nightmare', nextVariant === 'nightmare');
    track?.classList.toggle('is-on', nextVariant === 'nightmare');
    variantBtn.setAttribute('aria-pressed', String(nextVariant === 'nightmare'));
  });

  // Color Guide Toggle
  const toggleColorGuide = () => {
    const next = !store.getState().showColorGuide;
    sound.playButtonClick();
    store.setState({ showColorGuide: next });
    storage.savePreferences({
      soundEnabled: store.getState().soundEnabled,
      showColorGuide: next,
    });
    guideCard?.classList.toggle('is-hidden', !next);
    const guideBtn = container.querySelector<HTMLButtonElement>('#btn-color-guide');
    if (guideBtn) {
      guideBtn.setAttribute('aria-pressed', String(next));
      const track = guideBtn.querySelector('.pill-switch-track');
      track?.classList.toggle('is-guide-on', next);
      track?.classList.toggle('is-on', next);
      track?.classList.toggle('is-guide-off', !next);
    }
  };
  container.querySelector('#btn-color-guide')?.addEventListener('click', toggleColorGuide);

  // Sound toggle
  const soundBtn = container.querySelector<HTMLButtonElement>('#btn-studio-sound');
  soundBtn?.addEventListener('click', () => {
    const next = !store.getState().soundEnabled;
    sound.setEnabled(next);
    if (next) sound.playButtonClick();
    store.setState({ soundEnabled: next });
    storage.savePreferences({
      soundEnabled: next,
      showColorGuide: store.getState().showColorGuide,
    });
    soundBtn.innerHTML = next ? ICONS.soundOn : ICONS.soundOff;
  });

  // Safe Clear with 2-step kid confirmation
  container.querySelector('#btn-clear')?.addEventListener('click', () => {
    sound.playButtonClick();
    openConfirmModal({
      title: 'Start Fresh?',
      message: 'This will wipe the paper clean so you can color again!',
      confirmLabel: 'Yes, Clear It',
      onConfirm: () => {
        sound.playUndoBoing();
        engine.clearArtwork();
        storage.clearDraft(page.id);
      },
    });
  });

  // Done! -> Auto-Save to Local My Art Gallery + Celebration Modal!
  container.querySelector('#btn-done')?.addEventListener('click', async () => {
    sound.playCelebrationFanfare();
    const now = Date.now();
    const currentEditingId = store.getState().editingArtworkId;
    const existing = currentEditingId
      ? store.getState().savedArtworks.find((a) => a.id === currentEditingId)
      : undefined;

    const artwork: SavedArtwork = {
      id: existing ? existing.id : `art-${now}-${Math.random().toString(36).slice(2, 6)}`,
      baseId: page.baseId,
      variant: page.variant,
      pageName: page.name,
      createdAt: existing ? existing.createdAt : now,
      updatedAt: now,
      previewDataUrl: engine.exportCompositePng(),
      paintLayerDataUrl: engine.exportPaintLayerPng(),
      stickers: engine.getPlacedStickers(),
    };

    await storage.saveArtwork(artwork);
    const updatedList = await storage.listArtworks();
    store.setState({ savedArtworks: updatedList, editingArtworkId: artwork.id });

    openCelebrationModal({
      artwork,
      onOpenGallery: () => store.openMyArt(),
      onDrawAnother: () => store.openHome(),
      onClose: () => {},
    });
  });

  // Left Tool Rail clicks
  container.querySelectorAll<HTMLButtonElement>('[data-tool]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const tool = btn.dataset.tool as ToolType;
      sound.playButtonClick();
      if (tool === 'sticker') {
        const wasSticker = store.getState().activeTool === 'sticker';
        store.setState({ activeTool: 'sticker' });
        stickerPopover.hidden = wasSticker ? !stickerPopover.hidden : false;
      } else {
        store.setState({ activeTool: tool });
        stickerPopover.hidden = true;
      }
      syncToolVisuals();
    });
  });

  container.querySelectorAll<HTMLButtonElement>('[data-size]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sound.playButtonClick();
      store.setState({ brushSize: btn.dataset.size as BrushSize });
      syncToolVisuals();
    });
  });

  container.querySelectorAll<HTMLButtonElement>('[data-sticker-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sound.playStickerPop();
      store.setState({
        activeTool: 'sticker',
        activeStickerId: btn.dataset.stickerId!,
      });
      stickerPopover.hidden = true;
      syncToolVisuals();
    });
  });

  // Standing 14-Marker Tray clicks (tapping a color switches back to Magic Marker automatically!)
  container.querySelectorAll<HTMLButtonElement>('[data-marker-hex]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sound.playButtonClick();
      store.setState({
        activeTool: 'marker',
        activeColor: btn.dataset.markerHex!,
      });
      stickerPopover.hidden = true;
      syncToolVisuals();
    });
  });

  // Close sticker popover when clicking canvas
  const onCanvasClick = () => {
    if (!stickerPopover.hidden) {
      stickerPopover.hidden = true;
    }
  };
  drawingCanvas.addEventListener('pointerdown', onCanvasClick);

  // Desktop keyboard shortcuts (Ctrl/Cmd+Z, Ctrl/Cmd+Shift+Z)
  const onKeyDown = (e: KeyboardEvent) => {
    if (!(e.metaKey || e.ctrlKey)) return;
    if (e.key.toLowerCase() === 'z' && !e.shiftKey) {
      e.preventDefault();
      if (engine.canUndo()) {
        sound.playUndoBoing();
        void engine.undo();
      }
    } else if ((e.key.toLowerCase() === 'z' && e.shiftKey) || e.key.toLowerCase() === 'y') {
      e.preventDefault();
      if (engine.canRedo()) {
        sound.playButtonClick();
        void engine.redo();
      }
    }
  };
  window.addEventListener('keydown', onKeyDown);

  return () => {
    window.removeEventListener('keydown', onKeyDown);
    drawingCanvas.removeEventListener('pointerdown', onCanvasClick);
    engine.destroy();
  };
}
