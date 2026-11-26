import { CANVAS_HEIGHT, CANVAS_WIDTH, type CharacterPage, type ColorRegion } from '../art/types';

export const BACKGROUND_REGION_ID = '__background__';
export const FREE_DRAW_REGION_ID = '__free__';

export interface CompiledRegion {
  region: ColorRegion;
  path2d: Path2D;
}

export interface CompiledPage {
  page: CharacterPage;
  /** Regions sorted ascending by zIndex */
  regionsAsc: CompiledRegion[];
  /** Regions sorted descending by zIndex for top-first hit-testing */
  regionsDesc: CompiledRegion[];
}

export function compileCharacterPage(page: CharacterPage): CompiledPage {
  const compiled: CompiledRegion[] = page.regions.map((region) => ({
    region,
    path2d: new Path2D(region.path),
  }));
  const regionsAsc = [...compiled].sort((a, b) => a.region.zIndex - b.region.zIndex);
  const regionsDesc = [...regionsAsc].reverse();
  return { page, regionsAsc, regionsDesc };
}

/**
 * Hit-tests a logical canvas point (x, y) against all regions from top-most zIndex down.
 * Returns the region ID, '__background__' if outside all regions, or '__free__' on Free Draw.
 */
export function hitTestRegion(
  ctx: CanvasRenderingContext2D,
  compiled: CompiledPage,
  x: number,
  y: number
): string {
  if (compiled.page.isFreeDraw || compiled.regionsDesc.length === 0) {
    return FREE_DRAW_REGION_ID;
  }

  for (const item of compiled.regionsDesc) {
    if (ctx.isPointInPath(item.path2d, x, y)) {
      return item.region.id;
    }
  }

  return BACKGROUND_REGION_ID;
}

/**
 * Builds an exact alpha silhouette mask for `regionId` onto `maskCtx`:
 * - Fills the target region in solid white
 * - Punches out (`destination-out`) every region with a strictly higher zIndex
 *   (or with equal zIndex that comes later in paint order) so lower regions NEVER bleed over
 *   higher elements like pendants, snouts, or front characters in Big Scenes!
 */
export function buildRegionMask(
  maskCtx: CanvasRenderingContext2D,
  compiled: CompiledPage,
  regionId: string
): void {
  maskCtx.save();
  maskCtx.setTransform(1, 0, 0, 1, 0, 0);
  maskCtx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  maskCtx.globalCompositeOperation = 'source-over';
  maskCtx.fillStyle = '#FFFFFF';

  if (regionId === FREE_DRAW_REGION_ID) {
    maskCtx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    maskCtx.restore();
    return;
  }

  if (regionId === BACKGROUND_REGION_ID) {
    maskCtx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    maskCtx.globalCompositeOperation = 'destination-out';
    for (const item of compiled.regionsAsc) {
      maskCtx.fill(item.path2d);
    }
    maskCtx.restore();
    return;
  }

  const targetIndex = compiled.regionsAsc.findIndex((item) => item.region.id === regionId);
  if (targetIndex === -1) {
    maskCtx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    maskCtx.restore();
    return;
  }

  const target = compiled.regionsAsc[targetIndex];
  maskCtx.fill(target.path2d);

  // Punch out every region painted above this one in stacking order
  maskCtx.globalCompositeOperation = 'destination-out';
  for (let i = targetIndex + 1; i < compiled.regionsAsc.length; i++) {
    maskCtx.fill(compiled.regionsAsc[i].path2d);
  }

  maskCtx.restore();
}

/**
 * Renders the crisp dark ink line-art overlay (transparent fills inside regions so paint shines through,
 * plus solid dark facial details like eyes, smiles, teeth, zippers, and stitches).
 * Note: Because higher-z regions sit visually in front of lower-z regions, we punch out lower region
 * outlines beneath higher regions using destination-out before stroking each region in ascending order!
 */
export function renderLineArt(
  ctx: CanvasRenderingContext2D,
  compiled: CompiledPage,
  inkColor = '#231B26'
): void {
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  if (compiled.page.isFreeDraw) {
    ctx.restore();
    return;
  }

  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  for (const { region, path2d } of compiled.regionsAsc) {
    // Clear any underlying outlines from lower-z regions inside this region's interior
    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = '#000000';
    ctx.fill(path2d);
    ctx.restore();

    ctx.strokeStyle = inkColor;
    ctx.lineWidth = region.strokeWidth ?? 9;
    ctx.stroke(path2d);
  }

  // Render facial & decorative ink details on top
  for (const det of compiled.page.details) {
    const p = new Path2D(det.path);
    ctx.save();
    if (det.dash) {
      ctx.setLineDash(det.dash);
    }
    if (det.fill) {
      ctx.fillStyle = det.fill;
      ctx.fill(p);
    }
    if (det.stroke || !det.fill) {
      ctx.strokeStyle = det.stroke ?? inkColor;
      ctx.lineWidth = det.strokeWidth ?? 6;
      ctx.stroke(p);
    }
    ctx.restore();
  }

  ctx.restore();
}

/**
 * Renders either a crisp black-and-white card preview (colored = false) or a vibrant
 * Color Guide reference preview (colored = true) onto any target canvas.
 */
export function renderPreviewToCanvas(
  canvas: HTMLCanvasElement,
  page: CharacterPage,
  colored: boolean
): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const w = canvas.width;
  const h = canvas.height;
  const scaleX = w / CANVAS_WIDTH;
  const scaleY = h / CANVAS_HEIGHT;

  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = colored && page.guideBackdrop ? page.guideBackdrop : '#FFFFFF';
  ctx.fillRect(0, 0, w, h);
  ctx.scale(scaleX, scaleY);

  if (page.isFreeDraw) {
    // Draw a cheerful rainbow + crayons emblem for the Free Draw card
    const bands = ['#FF6B7B', '#FFB63D', '#FFE64D', '#56DC74', '#47B5FF', '#A76BFF'];
    bands.forEach((col, i) => {
      ctx.beginPath();
      ctx.arc(600, 690, 400 - i * 44, Math.PI, 0);
      ctx.strokeStyle = col;
      ctx.lineWidth = 42;
      ctx.lineCap = 'round';
      ctx.stroke();
    });
    ctx.restore();
    return;
  }

  const compiled = compileCharacterPage(page);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  for (const { region, path2d } of compiled.regionsAsc) {
    ctx.fillStyle = colored ? region.suggestedColor : '#FFFFFF';
    ctx.fill(path2d);
    ctx.strokeStyle = '#231B26';
    ctx.lineWidth = region.strokeWidth ?? 9.5;
    ctx.stroke(path2d);
  }

  for (const det of page.details) {
    const p = new Path2D(det.path);
    ctx.save();
    if (det.dash) ctx.setLineDash(det.dash);
    if (det.fill) {
      ctx.fillStyle = det.fill;
      ctx.fill(p);
    }
    if (det.stroke || !det.fill) {
      ctx.strokeStyle = det.stroke ?? '#231B26';
      ctx.lineWidth = det.strokeWidth ?? 6;
      ctx.stroke(p);
    }
    ctx.restore();
  }

  ctx.restore();
}
