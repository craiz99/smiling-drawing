import 'fake-indexeddb/auto';
import { vi } from 'vitest';

class MockPath2D {
  readonly d: string;
  constructor(d = '') {
    this.d = d;
  }
}

if (typeof globalThis.Path2D === 'undefined') {
  (globalThis as unknown as { Path2D: typeof MockPath2D }).Path2D = MockPath2D;
}

if (typeof globalThis.PointerEvent === 'undefined') {
  class MockPointerEvent extends MouseEvent {
    readonly pointerId: number;
    constructor(type: string, params: PointerEventInit = {}) {
      super(type, params);
      this.pointerId = params.pointerId ?? 1;
    }
  }
  (globalThis as unknown as { PointerEvent: typeof MockPointerEvent }).PointerEvent = MockPointerEvent;
}

if (typeof globalThis.requestAnimationFrame === 'undefined') {
  globalThis.requestAnimationFrame = ((cb: FrameRequestCallback) =>
    setTimeout(() => cb(Date.now()), 0) as unknown as number) as typeof requestAnimationFrame;
  globalThis.cancelAnimationFrame = ((id: number) => clearTimeout(id)) as typeof cancelAnimationFrame;
}

// Lightweight 2D Canvas mock for jsdom unit tests
function createMockCtx(canvas: HTMLCanvasElement): CanvasRenderingContext2D {
  const ctx = {
    canvas,
    fillStyle: '#000000',
    strokeStyle: '#000000',
    lineWidth: 1,
    lineCap: 'butt',
    lineJoin: 'miter',
    globalAlpha: 1,
    globalCompositeOperation: 'source-over',
    save: vi.fn(),
    restore: vi.fn(),
    setTransform: vi.fn(),
    scale: vi.fn(),
    translate: vi.fn(),
    rotate: vi.fn(),
    clearRect: vi.fn(),
    fillRect: vi.fn(),
    beginPath: vi.fn(),
    closePath: vi.fn(),
    moveTo: vi.fn(),
    lineTo: vi.fn(),
    quadraticCurveTo: vi.fn(),
    bezierCurveTo: vi.fn(),
    arc: vi.fn(),
    ellipse: vi.fn(),
    fill: vi.fn(),
    stroke: vi.fn(),
    setLineDash: vi.fn(),
    drawImage: vi.fn(),
    isPointInPath: vi.fn(() => false),
  };
  return ctx as unknown as CanvasRenderingContext2D;
}

const ctxMap = new WeakMap<HTMLCanvasElement, CanvasRenderingContext2D>();

Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', {
  configurable: true,
  value(this: HTMLCanvasElement, kind: string) {
    if (kind !== '2d') return null;
    let ctx = ctxMap.get(this);
    if (!ctx) {
      ctx = createMockCtx(this);
      ctxMap.set(this, ctx);
    }
    return ctx;
  },
});

Object.defineProperty(HTMLCanvasElement.prototype, 'toDataURL', {
  configurable: true,
  value() {
    return 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
  },
});

// Trigger Image.onload synchronously in jsdom so canvas restore tests complete immediately
Object.defineProperty(globalThis.Image.prototype, 'src', {
  configurable: true,
  set(this: HTMLImageElement, val: string) {
    this.setAttribute('src', val);
    setTimeout(() => {
      this.onload?.(new Event('load'));
    }, 0);
  },
  get(this: HTMLImageElement) {
    return this.getAttribute('src') ?? '';
  },
});
