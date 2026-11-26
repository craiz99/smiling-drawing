import { describe, expect, it, vi } from 'vitest';
import { getCharacterPage } from '../../src/art/index';
import {
  BACKGROUND_REGION_ID,
  buildRegionMask,
  compileCharacterPage,
  FREE_DRAW_REGION_ID,
  hitTestRegion,
  renderLineArt,
  renderPreviewToCanvas,
} from '../../src/engine/regionMaskEngine';
import {
  distanceBetween,
  drawSparkleStar,
  generateGlitterDots,
  getBrushRadius,
  getMidpoint,
  getRainbowColor,
  renderStrokeSegment,
} from '../../src/engine/strokeRenderer';
import { HistoryManager } from '../../src/engine/historyManager';
import { ParticleFxController } from '../../src/engine/confetti';
import { CanvasStudioEngine } from '../../src/engine/canvasStudio';

describe('Region Mask Engine', () => {
  it('hit-tests top-most zIndex first, falls back to background, and passes through Free Draw', () => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d')!;
    const dogday = compileCharacterPage(getCharacterPage('dogday', 'cartoon'));

    // Mock hit on top-most region only
    const topRegion = dogday.regionsDesc[0];
    vi.mocked(ctx.isPointInPath).mockImplementation((p) => p === topRegion.path2d);
    expect(hitTestRegion(ctx, dogday, 600, 350)).toBe(topRegion.region.id);

    // No region hit -> background
    vi.mocked(ctx.isPointInPath).mockReturnValue(false);
    expect(hitTestRegion(ctx, dogday, 5, 5)).toBe(BACKGROUND_REGION_ID);

    // Free draw always returns __free__
    const free = compileCharacterPage(getCharacterPage('free-draw', 'cartoon'));
    expect(hitTestRegion(ctx, free, 500, 500)).toBe(FREE_DRAW_REGION_ID);
  });

  it('builds punch-out region masks for specific regions, background, and Free Draw', () => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d')!;
    const dogday = compileCharacterPage(getCharacterPage('dogday', 'cartoon'));

    vi.mocked(ctx.fill).mockClear();
    buildRegionMask(ctx, dogday, 'torso');
    expect(ctx.fill).toHaveBeenCalled();

    vi.mocked(ctx.fillRect).mockClear();
    buildRegionMask(ctx, dogday, BACKGROUND_REGION_ID);
    expect(ctx.fillRect).toHaveBeenCalledWith(0, 0, 1200, 900);

    vi.mocked(ctx.fillRect).mockClear();
    buildRegionMask(ctx, dogday, FREE_DRAW_REGION_ID);
    expect(ctx.fillRect).toHaveBeenCalledWith(0, 0, 1200, 900);

    // Unknown region falls back cleanly
    vi.mocked(ctx.fillRect).mockClear();
    buildRegionMask(ctx, dogday, 'nonexistent');
    expect(ctx.fillRect).toHaveBeenCalledWith(0, 0, 1200, 900);
  });

  it('renders crisp line art and preview/Color Guide canvases for both critters and Free Draw', () => {
    const canvas = document.createElement('canvas');
    canvas.width = 400;
    canvas.height = 300;
    const ctx = canvas.getContext('2d')!;

    const picnic = getCharacterPage('critters-picnic', 'cartoon');
    const compiled = compileCharacterPage(picnic);
    renderLineArt(ctx, compiled);
    expect(ctx.stroke).toHaveBeenCalled();

    renderPreviewToCanvas(canvas, picnic, true);
    renderPreviewToCanvas(canvas, picnic, false);
    renderPreviewToCanvas(canvas, getCharacterPage('free-draw', 'cartoon'), false);
    expect(ctx.fillRect).toHaveBeenCalled();
  });
});

describe('Stroke & Glitter Renderer', () => {
  it('computes brush radii, midpoints, distances, rainbow colors, and sparkles', () => {
    expect(getBrushRadius('big', 'marker')).toBeGreaterThan(getBrushRadius('medium', 'marker'));
    expect(getBrushRadius('big', 'eraser')).toBeGreaterThan(getBrushRadius('medium', 'eraser'));
    expect(getMidpoint({ x: 0, y: 0 }, { x: 10, y: 20 })).toEqual({ x: 5, y: 10 });
    expect(distanceBetween({ x: 0, y: 0 }, { x: 3, y: 4 })).toBe(5);
    expect(getRainbowColor(0)).toBe('hsl(0, 94%, 56%)');
    expect(getRainbowColor(200)).toBe('hsl(90, 94%, 56%)');

    const dots = generateGlitterDots({ x: 100, y: 100 }, 24, 5);
    expect(dots).toHaveLength(3);
  });

  it('renders tap dots, 2-point lines, 3-point Bezier curves, glitter, and eraser strokes', () => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d')!;

    renderStrokeSegment({ ctx, points: [], tool: 'marker', color: '#EF3E4A', size: 'medium', travelDistance: 0, stepIndex: 0 });
    renderStrokeSegment({ ctx, points: [{ x: 10, y: 10 }], tool: 'marker', color: '#EF3E4A', size: 'medium', travelDistance: 0, stepIndex: 0 });
    renderStrokeSegment({ ctx, points: [{ x: 10, y: 10 }, { x: 30, y: 30 }], tool: 'glitter', color: '#EF3E4A', size: 'big', travelDistance: 28, stepIndex: 1 });
    renderStrokeSegment({ ctx, points: [{ x: 10, y: 10 }, { x: 30, y: 30 }, { x: 60, y: 45 }], tool: 'eraser', color: '#EF3E4A', size: 'medium', travelDistance: 60, stepIndex: 2 });
    drawSparkleStar(ctx, 50, 50, 6, '#FFFFFF');

    expect(ctx.arc).toHaveBeenCalled();
    expect(ctx.lineTo).toHaveBeenCalled();
    expect(ctx.quadraticCurveTo).toHaveBeenCalled();
  });
});

describe('HistoryManager', () => {
  it('supports push, undo, redo, branch truncation, and maxDepth eviction', () => {
    const history = new HistoryManager(3);
    history.reset({ paintDataUrl: 'p0', stickers: [] });
    expect(history.canUndo()).toBe(false);
    expect(history.canRedo()).toBe(false);
    expect(history.undo()).toBeNull();
    expect(history.redo()).toBeNull();

    history.push({ paintDataUrl: 'p1', stickers: [] });
    history.push({ paintDataUrl: 'p2', stickers: [] });
    expect(history.getDepth()).toBe(3);
    expect(history.canUndo()).toBe(true);

    const u1 = history.undo();
    expect(u1?.paintDataUrl).toBe('p1');
    expect(history.canRedo()).toBe(true);

    // Pushing after undo truncates redo branch
    history.push({ paintDataUrl: 'p2-alt', stickers: [] });
    expect(history.canRedo()).toBe(false);

    // Exceeding maxDepth evicts oldest snapshot
    history.push({ paintDataUrl: 'p3', stickers: [] });
    expect(history.getDepth()).toBe(3);

    const u2 = history.undo();
    expect(u2?.paintDataUrl).toBe('p2-alt');
    const r1 = history.redo();
    expect(r1?.paintDataUrl).toBe('p3');
  });
});

describe('ParticleFxController & CanvasStudioEngine', () => {
  it('emits sparkles, launches confetti, and stops cleanly', async () => {
    const fxCanvas = document.createElement('canvas');
    fxCanvas.width = 400;
    fxCanvas.height = 300;
    const fx = new ParticleFxController(fxCanvas);
    fx.emitSparkles(100, 100, 3);
    fx.launchConfetti(10);
    await new Promise((r) => setTimeout(r, 25));
    fx.stop();
  });

  it('handles marker drags, sticker stamps, eraser, undo/redo, clear, restore, and PNG export', async () => {
    const display = document.createElement('canvas');
    const fx = document.createElement('canvas');
    const onHistoryChange = vi.fn();
    const onStrokeSound = vi.fn();
    const onStickerSound = vi.fn();
    const onAutoSave = vi.fn();

    let toolState: { tool: 'marker' | 'glitter' | 'sticker' | 'eraser'; color: string; size: 'medium' | 'big'; stickerId: string } = {
      tool: 'marker',
      color: '#FF7A1A',
      size: 'medium',
      stickerId: 'star',
    };

    const studio = new CanvasStudioEngine(display, fx, getCharacterPage('dogday', 'cartoon'), {
      getToolState: () => toolState,
      onHistoryChange,
      onStrokeSound,
      onStickerSound,
      onAutoSave,
    });

    // Simulate marker stroke
    display.dispatchEvent(new PointerEvent('pointerdown', { pointerId: 1, clientX: 100, clientY: 100 }));
    display.dispatchEvent(new PointerEvent('pointermove', { pointerId: 1, clientX: 140, clientY: 130 }));
    display.dispatchEvent(new PointerEvent('pointerup', { pointerId: 1, clientX: 140, clientY: 130 }));

    expect(studio.hasUserContent()).toBe(true);
    expect(studio.canUndo()).toBe(true);
    expect(onStrokeSound).toHaveBeenCalled();
    expect(onAutoSave).toHaveBeenCalled();

    // Stamp a sticker
    toolState = { tool: 'sticker', color: '#FF7A1A', size: 'big', stickerId: 'heart' };
    display.dispatchEvent(new PointerEvent('pointerdown', { pointerId: 2, clientX: 200, clientY: 200 }));
    expect(studio.getPlacedStickers()).toHaveLength(1);
    expect(onStickerSound).toHaveBeenCalled();

    // Erase over sticker
    toolState = { tool: 'eraser', color: '#FF7A1A', size: 'big', stickerId: 'heart' };
    display.dispatchEvent(new PointerEvent('pointerdown', { pointerId: 3, clientX: 200, clientY: 200 }));
    display.dispatchEvent(new PointerEvent('pointermove', { pointerId: 3, clientX: 215, clientY: 215 }));
    display.dispatchEvent(new PointerEvent('pointerup', { pointerId: 3, clientX: 215, clientY: 215 }));

    // Undo and Redo
    expect(await studio.undo()).toBe(true);
    expect(await studio.redo()).toBe(true);

    // Export PNGs
    expect(studio.exportCompositePng()).toContain('data:image/png');
    expect(studio.exportPaintLayerPng()).toContain('data:image/png');

    // Switch page, restore, clear, destroy
    studio.setPage(getCharacterPage('dogday', 'nightmare'));
    await studio.restoreState('data:image/png;base64,AA==', [
      { id: 's1', stickerId: 'star', x: 300, y: 300, size: 96, rotation: 0 },
    ]);
    expect(studio.getPlacedStickers()).toHaveLength(1);

    studio.clearArtwork();
    expect(studio.getPlacedStickers()).toHaveLength(0);
    studio.destroy();
  });
});
