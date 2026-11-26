import { drawSparkleStar } from './strokeRenderer';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  rotation: number;
  vr: number;
  life: number;
  maxLife: number;
  kind: 'confetti' | 'sparkle';
}

const CONFETTI_COLORS = ['#EF3E4A', '#FF7A1A', '#FFD426', '#2CC352', '#1EC8D8', '#2B7FFF', '#944BF0', '#FF5EB2'];

export class ParticleFxController {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D | null;
  private particles: Particle[] = [];
  private rafId: number | null = null;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
  }

  emitSparkles(x: number, y: number, count = 4): void {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.2 + Math.random() * 2.6;
      this.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.6,
        size: 5 + Math.random() * 5,
        color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
        rotation: 0,
        vr: 0,
        life: 0,
        maxLife: 24 + Math.random() * 16,
        kind: 'sparkle',
      });
    }
    this.ensureLoop();
  }

  launchConfetti(count = 95): void {
    const w = this.canvas.width || window.innerWidth;
    const h = this.canvas.height || window.innerHeight;
    for (let i = 0; i < count; i++) {
      this.particles.push({
        x: Math.random() * w,
        y: -20 - Math.random() * h * 0.35,
        vx: (Math.random() - 0.5) * 4.5,
        vy: 3.2 + Math.random() * 4.8,
        size: 8 + Math.random() * 9,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        rotation: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.22,
        life: 0,
        maxLife: 130 + Math.random() * 80,
        kind: 'confetti',
      });
    }
    this.ensureLoop();
  }

  stop(): void {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.particles = [];
    this.ctx?.clearRect(0, 0, this.canvas.width, this.canvas.height);
  }

  private ensureLoop(): void {
    if (this.rafId !== null) return;
    const tick = () => {
      this.step();
      if (this.particles.length > 0) {
        this.rafId = requestAnimationFrame(tick);
      } else {
        this.rafId = null;
      }
    };
    this.rafId = requestAnimationFrame(tick);
  }

  private step(): void {
    const ctx = this.ctx;
    if (!ctx) return;

    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    const next: Particle[] = [];

    for (const p of this.particles) {
      p.life += 1;
      if (p.life >= p.maxLife) continue;

      p.x += p.vx;
      p.y += p.vy;
      if (p.kind === 'confetti') {
        p.vy += 0.08;
        p.rotation += p.vr;
      }

      const alpha = Math.max(0, 1 - p.life / p.maxLife);
      ctx.save();
      ctx.globalAlpha = alpha;
      if (p.kind === 'sparkle') {
        drawSparkleStar(ctx, p.x, p.y, p.size * (0.6 + alpha * 0.5), p.color);
      } else {
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size * 0.32, p.size, p.size * 0.64);
      }
      ctx.restore();
      next.push(p);
    }

    this.particles = next;
  }
}
