import {
  CANVAS_HEIGHT,
  CANVAS_WIDTH,
  type BrushSize,
  type CharacterPage,
  type PlacedSticker,
  type ToolType,
} from '../art/types';
import { getStickerById } from '../art/stickers';
import {
  buildRegionMask,
  compileCharacterPage,
  FREE_DRAW_REGION_ID,
  hitTestRegion,
  renderLineArt,
  type CompiledPage,
} from './regionMaskEngine';
import { distanceBetween, renderStrokeSegment, type StrokePoint } from './strokeRenderer';
import { HistoryManager } from './historyManager';
import { ParticleFxController } from './confetti';

export interface StudioToolState {
  tool: ToolType;
  color: string;
  size: BrushSize;
  stickerId: string;
}

export interface CanvasStudioCallbacks {
  getToolState: () => StudioToolState;
  onHistoryChange: (canUndo: boolean, canRedo: boolean) => void;
  onStrokeSound: (tool: ToolType) => void;
  onStickerSound: () => void;
  onAutoSave?: () => void;
}

function createOffscreenCanvas(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = CANVAS_WIDTH;
  c.height = CANVAS_HEIGHT;
  return c;
}

export class CanvasStudioEngine {
  private readonly displayCanvas: HTMLCanvasElement;
  private readonly displayCtx: CanvasRenderingContext2D;
  private readonly paintCanvas: HTMLCanvasElement;
  private readonly paintCtx: CanvasRenderingContext2D;
  private readonly strokeBufferCanvas: HTMLCanvasElement;
  private readonly strokeBufferCtx: CanvasRenderingContext2D;
  private readonly activeMaskCanvas: HTMLCanvasElement;
  private readonly activeMaskCtx: CanvasRenderingContext2D;
  private readonly maskedScratchCanvas: HTMLCanvasElement;
  private readonly maskedScratchCtx: CanvasRenderingContext2D;
  private readonly lineArtCanvas: HTMLCanvasElement;
  private readonly lineArtCtx: CanvasRenderingContext2D;
  private readonly fxController: ParticleFxController | null;

  private readonly history = new HistoryManager(25);
  private readonly callbacks: CanvasStudioCallbacks;

  private compiledPage: CompiledPage;
  private stickers: PlacedSticker[] = [];
  private activePointerId: number | null = null;
  private activeRegionId: string = FREE_DRAW_REGION_ID;
  private strokePoints: StrokePoint[] = [];
  private strokeTravel = 0;
  private strokeStep = 0;
  private hasDrawnOnCanvas = false;
  private lastSoundAt = 0;

  constructor(
    displayCanvas: HTMLCanvasElement,
    fxCanvas: HTMLCanvasElement | null,
    initialPage: CharacterPage,
    callbacks: CanvasStudioCallbacks
  ) {
    this.displayCanvas = displayCanvas;
    this.displayCanvas.width = CANVAS_WIDTH;
    this.displayCanvas.height = CANVAS_HEIGHT;

    const dCtx = displayCanvas.getContext('2d');
    if (!dCtx) throw new Error('2D context unavailable');
    this.displayCtx = dCtx;

    this.paintCanvas = createOffscreenCanvas();
    this.paintCtx = this.paintCanvas.getContext('2d')!;
    this.strokeBufferCanvas = createOffscreenCanvas();
    this.strokeBufferCtx = this.strokeBufferCanvas.getContext('2d')!;
    this.activeMaskCanvas = createOffscreenCanvas();
    this.activeMaskCtx = this.activeMaskCanvas.getContext('2d')!;
    this.maskedScratchCanvas = createOffscreenCanvas();
    this.maskedScratchCtx = this.maskedScratchCanvas.getContext('2d')!;
    this.lineArtCanvas = createOffscreenCanvas();
    this.lineArtCtx = this.lineArtCanvas.getContext('2d')!;

    if (fxCanvas) {
      fxCanvas.width = CANVAS_WIDTH;
      fxCanvas.height = CANVAS_HEIGHT;
      this.fxController = new ParticleFxController(fxCanvas);
    } else {
      this.fxController = null;
    }

    this.callbacks = callbacks;
    this.compiledPage = compileCharacterPage(initialPage);
    renderLineArt(this.lineArtCtx, this.compiledPage);
    this.compositeFrame();
    this.resetHistory();
    this.attachEvents();
  }

  setPage(page: CharacterPage, preservePaint = false): void {
    this.compiledPage = compileCharacterPage(page);
    renderLineArt(this.lineArtCtx, this.compiledPage);
    if (!preservePaint) {
      this.paintCtx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
      this.stickers = [];
      this.hasDrawnOnCanvas = false;
      this.resetHistory();
    }
    this.compositeFrame();
  }

  async restoreState(paintDataUrl: string, stickers: PlacedSticker[]): Promise<void> {
    this.stickers = stickers.map((s) => ({ ...s }));
    this.paintCtx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    if (paintDataUrl) {
      await this.drawDataUrlToPaint(paintDataUrl);
      this.hasDrawnOnCanvas = true;
    } else {
      this.hasDrawnOnCanvas = this.stickers.length > 0;
    }
    this.compositeFrame();
    this.resetHistory();
  }

  clearArtwork(): void {
    this.paintCtx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    this.strokeBufferCtx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    this.stickers = [];
    this.hasDrawnOnCanvas = false;
    this.compositeFrame();
    this.pushHistorySnapshot();
    this.callbacks.onAutoSave?.();
  }

  async undo(): Promise<boolean> {
    const snap = this.history.undo();
    if (!snap) return false;
    await this.applySnapshot(snap);
    this.notifyHistory();
    this.callbacks.onAutoSave?.();
    return true;
  }

  async redo(): Promise<boolean> {
    const snap = this.history.redo();
    if (!snap) return false;
    await this.applySnapshot(snap);
    this.notifyHistory();
    this.callbacks.onAutoSave?.();
    return true;
  }

  canUndo(): boolean {
    return this.history.canUndo();
  }

  canRedo(): boolean {
    return this.history.canRedo();
  }

  hasUserContent(): boolean {
    return this.hasDrawnOnCanvas || this.stickers.length > 0;
  }

  getPlacedStickers(): PlacedSticker[] {
    return this.stickers.map((s) => ({ ...s }));
  }

  exportPaintLayerPng(): string {
    return this.paintCanvas.toDataURL('image/png');
  }

  exportCompositePng(): string {
    this.compositeFrame(false);
    return this.displayCanvas.toDataURL('image/png');
  }

  destroy(): void {
    this.detachEvents();
    this.fxController?.stop();
  }

  private readonly handlePointerDown = (e: PointerEvent): void => {
    if (this.activePointerId !== null && this.activePointerId !== e.pointerId) return;
    e.preventDefault();
    if (typeof this.displayCanvas.setPointerCapture === 'function') {
      try {
        this.displayCanvas.setPointerCapture(e.pointerId);
      } catch {
        // Ignore capture failure in synthetic test events
      }
    }

    const pt = this.clientToLogical(e.clientX, e.clientY);
    const state = this.callbacks.getToolState();

    if (state.tool === 'sticker') {
      const stickerSize = state.size === 'big' ? 132 : 96;
      const rotation = (Math.random() - 0.5) * 0.24;
      this.stickers.push({
        id: `stk-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        stickerId: state.stickerId,
        x: pt.x,
        y: pt.y,
        size: stickerSize,
        rotation,
      });
      this.hasDrawnOnCanvas = true;
      this.fxController?.emitSparkles(pt.x, pt.y, 8);
      this.callbacks.onStickerSound();
      this.compositeFrame();
      this.pushHistorySnapshot();
      this.callbacks.onAutoSave?.();
      return;
    }

    this.activePointerId = e.pointerId;
    this.strokePoints = [pt];
    this.strokeTravel = 0;
    this.strokeStep = 0;

    if (state.tool === 'eraser') {
      // If tapping right on a sticker, remove the top-most sticker cleanly!
      const hitIdx = this.findStickerAt(pt.x, pt.y);
      if (hitIdx !== -1) {
        this.stickers.splice(hitIdx, 1);
      }
      renderStrokeSegment({
        ctx: this.paintCtx,
        points: this.strokePoints,
        tool: 'eraser',
        color: state.color,
        size: state.size,
        travelDistance: 0,
        stepIndex: 0,
      });
      this.compositeFrame(false);
      this.maybePlayStrokeSound('eraser');
      return;
    }

    // Magic Stay-in-the-Lines lock!
    this.activeRegionId = hitTestRegion(this.activeMaskCtx, this.compiledPage, pt.x, pt.y);
    buildRegionMask(this.activeMaskCtx, this.compiledPage, this.activeRegionId);
    this.strokeBufferCtx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    renderStrokeSegment({
      ctx: this.strokeBufferCtx,
      points: this.strokePoints,
      tool: state.tool,
      color: state.color,
      size: state.size,
      travelDistance: 0,
      stepIndex: 0,
    });

    this.hasDrawnOnCanvas = true;
    this.fxController?.emitSparkles(pt.x, pt.y, state.tool === 'glitter' ? 6 : 2);
    this.maybePlayStrokeSound(state.tool);
    this.compositeFrame(true);
  };

  private readonly handlePointerMove = (e: PointerEvent): void => {
    if (this.activePointerId !== e.pointerId) return;
    e.preventDefault();

    const pt = this.clientToLogical(e.clientX, e.clientY);
    const prev = this.strokePoints[this.strokePoints.length - 1];
    const dist = prev ? distanceBetween(prev, pt) : 0;
    if (dist < 2) return;

    this.strokeTravel += dist;
    this.strokeStep += 1;
    this.strokePoints.push(pt);
    const state = this.callbacks.getToolState();

    if (state.tool === 'eraser') {
      renderStrokeSegment({
        ctx: this.paintCtx,
        points: this.strokePoints,
        tool: 'eraser',
        color: state.color,
        size: state.size,
        travelDistance: this.strokeTravel,
        stepIndex: this.strokeStep,
      });
      this.compositeFrame(false);
      this.maybePlayStrokeSound('eraser');
      return;
    }

    renderStrokeSegment({
      ctx: this.strokeBufferCtx,
      points: this.strokePoints,
      tool: state.tool,
      color: state.color,
      size: state.size,
      travelDistance: this.strokeTravel,
      stepIndex: this.strokeStep,
    });

    if (state.tool === 'glitter' && this.strokeStep % 2 === 0) {
      this.fxController?.emitSparkles(pt.x, pt.y, 3);
    } else if (state.tool === 'marker' && this.strokeStep % 10 === 0) {
      this.fxController?.emitSparkles(pt.x, pt.y, 1);
    }

    this.maybePlayStrokeSound(state.tool);
    this.compositeFrame(true);
  };

  private readonly handlePointerUp = (e: PointerEvent): void => {
    if (this.activePointerId !== e.pointerId) return;
    this.activePointerId = null;

    const state = this.callbacks.getToolState();
    if (state.tool !== 'eraser' && state.tool !== 'sticker') {
      // Commit the cleanly masked active stroke onto the permanent paint layer!
      this.drawMaskedStrokeBufferOnto(this.paintCtx);
      this.strokeBufferCtx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    }

    this.strokePoints = [];
    this.compositeFrame(false);
    this.pushHistorySnapshot();
    this.callbacks.onAutoSave?.();
  };

  private drawMaskedStrokeBufferOnto(targetCtx: CanvasRenderingContext2D): void {
    if (this.activeRegionId === FREE_DRAW_REGION_ID) {
      targetCtx.drawImage(this.strokeBufferCanvas, 0, 0);
      return;
    }

    const sCtx = this.maskedScratchCtx;
    sCtx.save();
    sCtx.setTransform(1, 0, 0, 1, 0, 0);
    sCtx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    sCtx.globalCompositeOperation = 'source-over';
    sCtx.drawImage(this.strokeBufferCanvas, 0, 0);
    sCtx.globalCompositeOperation = 'destination-in';
    sCtx.drawImage(this.activeMaskCanvas, 0, 0);
    sCtx.restore();

    targetCtx.drawImage(this.maskedScratchCanvas, 0, 0);
  }

  private compositeFrame(includeLiveStroke = false): void {
    const ctx = this.displayCtx;
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);

    // 1. Crisp bright white art paper
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    // 2. Committed paint layer
    ctx.drawImage(this.paintCanvas, 0, 0);

    // 3. Live masked stroke (if actively dragging)
    if (includeLiveStroke) {
      this.drawMaskedStrokeBufferOnto(ctx);
    }

    // 4. Crisp bold dark outlines & details ALWAYS on top of paint
    ctx.drawImage(this.lineArtCanvas, 0, 0);

    // 5. Stickers on top of ink!
    for (const placed of this.stickers) {
      const def = getStickerById(placed.stickerId);
      ctx.save();
      ctx.translate(placed.x, placed.y);
      ctx.rotate(placed.rotation);
      def.draw(ctx, 0, 0, placed.size);
      ctx.restore();
    }

    ctx.restore();
  }

  private findStickerAt(x: number, y: number): number {
    for (let i = this.stickers.length - 1; i >= 0; i--) {
      const s = this.stickers[i];
      if (Math.hypot(x - s.x, y - s.y) <= s.size * 0.5) {
        return i;
      }
    }
    return -1;
  }

  private clientToLogical(clientX: number, clientY: number): StrokePoint {
    const rect = this.displayCanvas.getBoundingClientRect();
    const w = rect.width || CANVAS_WIDTH;
    const h = rect.height || CANVAS_HEIGHT;
    return {
      x: ((clientX - rect.left) / w) * CANVAS_WIDTH,
      y: ((clientY - rect.top) / h) * CANVAS_HEIGHT,
    };
  }

  private maybePlayStrokeSound(tool: ToolType): void {
    const now = Date.now();
    const cooldown = tool === 'glitter' ? 110 : 150;
    if (now - this.lastSoundAt >= cooldown) {
      this.lastSoundAt = now;
      this.callbacks.onStrokeSound(tool);
    }
  }

  private resetHistory(): void {
    this.history.reset({
      paintDataUrl: this.paintCanvas.toDataURL('image/png'),
      stickers: this.stickers,
    });
    this.notifyHistory();
  }

  private pushHistorySnapshot(): void {
    this.history.push({
      paintDataUrl: this.paintCanvas.toDataURL('image/png'),
      stickers: this.stickers,
    });
    this.notifyHistory();
  }

  private notifyHistory(): void {
    this.callbacks.onHistoryChange(this.history.canUndo(), this.history.canRedo());
  }

  private async applySnapshot(snap: { paintDataUrl: string; stickers: PlacedSticker[] }): Promise<void> {
    this.stickers = snap.stickers.map((s) => ({ ...s }));
    this.paintCtx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    if (snap.paintDataUrl) {
      await this.drawDataUrlToPaint(snap.paintDataUrl);
    }
    this.compositeFrame(false);
  }

  private drawDataUrlToPaint(dataUrl: string): Promise<void> {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        this.paintCtx.drawImage(img, 0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
        resolve();
      };
      img.onerror = () => resolve();
      img.src = dataUrl;
    });
  }

  private attachEvents(): void {
    this.displayCanvas.addEventListener('pointerdown', this.handlePointerDown);
    this.displayCanvas.addEventListener('pointermove', this.handlePointerMove);
    this.displayCanvas.addEventListener('pointerup', this.handlePointerUp);
    this.displayCanvas.addEventListener('pointercancel', this.handlePointerUp);
  }

  private detachEvents(): void {
    this.displayCanvas.removeEventListener('pointerdown', this.handlePointerDown);
    this.displayCanvas.removeEventListener('pointermove', this.handlePointerMove);
    this.displayCanvas.removeEventListener('pointerup', this.handlePointerUp);
    this.displayCanvas.removeEventListener('pointercancel', this.handlePointerUp);
  }
}
