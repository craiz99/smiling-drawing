import type { BrushSize, ToolType } from '../art/types';

export interface StrokePoint {
  x: number;
  y: number;
}

export interface SparkleDot {
  x: number;
  y: number;
  radius: number;
  color: string;
}

export function getBrushRadius(size: BrushSize, tool: ToolType): number {
  if (tool === 'eraser') {
    return size === 'big' ? 42 : 24;
  }
  return size === 'big' ? 32 : 17;
}

export function getMidpoint(a: StrokePoint, b: StrokePoint): StrokePoint {
  return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
}

export function distanceBetween(a: StrokePoint, b: StrokePoint): number {
  return Math.hypot(b.x - a.x, b.y - a.y);
}

/** Smooth HSL rainbow color based on cumulative stroke travel distance */
export function getRainbowColor(distancePx: number): string {
  const hue = Math.round((distancePx * 0.45) % 360);
  return `hsl(${hue}, 94%, 56%)`;
}

/** Generate twinkling glitter specks around a stroke segment */
export function generateGlitterDots(
  point: StrokePoint,
  brushRadius: number,
  seed: number
): SparkleDot[] {
  const dots: SparkleDot[] = [];
  const palette = ['#FFFFFF', '#FFF4A3', '#FFE066', '#E5F7FF'];
  const count = 3;
  for (let i = 0; i < count; i++) {
    const angle = ((seed * 137.5 + i * 119.3) % 360) * (Math.PI / 180);
    const dist = (((seed * 31 + i * 17) % 100) / 100) * brushRadius * 0.85;
    dots.push({
      x: point.x + Math.cos(angle) * dist,
      y: point.y + Math.sin(angle) * dist,
      radius: 2.2 + ((seed + i) % 3) * 1.3,
      color: palette[(seed + i) % palette.length],
    });
  }
  return dots;
}

/** Draw a tiny crisp 4-point sparkle star onto a canvas */
export function drawSparkleStar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  color: string
): void {
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x, y - r * 1.5);
  ctx.quadraticCurveTo(x + r * 0.25, y - r * 0.25, x + r * 1.5, y);
  ctx.quadraticCurveTo(x + r * 0.25, y + r * 0.25, x, y + r * 1.5);
  ctx.quadraticCurveTo(x - r * 0.25, y + r * 0.25, x - r * 1.5, y);
  ctx.quadraticCurveTo(x - r * 0.25, y - r * 0.25, x, y - r * 1.5);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

/**
 * Draws a silky-smooth stroke dot (for taps) or quadratic Bézier segment (for drags)
 * onto the given canvas context.
 */
export function renderStrokeSegment(opts: {
  ctx: CanvasRenderingContext2D;
  points: StrokePoint[];
  tool: ToolType;
  color: string;
  size: BrushSize;
  travelDistance: number;
  stepIndex: number;
}): void {
  const { ctx, points, tool, color, size, travelDistance, stepIndex } = opts;
  if (points.length === 0) return;

  const radius = getBrushRadius(size, tool);
  const strokeColor = tool === 'glitter' ? getRainbowColor(travelDistance) : color;

  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.lineWidth = radius * 2;

  if (tool === 'eraser') {
    ctx.globalCompositeOperation = 'destination-out';
    ctx.strokeStyle = 'rgba(0,0,0,1)';
    ctx.fillStyle = 'rgba(0,0,0,1)';
  } else {
    ctx.globalCompositeOperation = 'source-over';
    ctx.strokeStyle = strokeColor;
    ctx.fillStyle = strokeColor;
  }

  if (points.length === 1) {
    ctx.beginPath();
    ctx.arc(points[0].x, points[0].y, radius, 0, Math.PI * 2);
    ctx.fill();
  } else if (points.length === 2) {
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    ctx.lineTo(points[1].x, points[1].y);
    ctx.stroke();
  } else {
    const p0 = points[points.length - 3];
    const p1 = points[points.length - 2];
    const p2 = points[points.length - 1];
    const m1 = getMidpoint(p0, p1);
    const m2 = getMidpoint(p1, p2);
    ctx.beginPath();
    ctx.moveTo(m1.x, m1.y);
    ctx.quadraticCurveTo(p1.x, p1.y, m2.x, m2.y);
    ctx.stroke();
  }

  if (tool === 'glitter') {
    const latest = points[points.length - 1];
    const sparkles = generateGlitterDots(latest, radius, stepIndex);
    for (const dot of sparkles) {
      drawSparkleStar(ctx, dot.x, dot.y, dot.radius, dot.color);
    }
  }

  ctx.restore();
}
