import type { StickerDef } from './types';

function drawStar(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, fill: string): void {
  ctx.save();
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.48;
    const a = (Math.PI * i) / 5 - Math.PI / 2;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.lineWidth = Math.max(3, r * 0.14);
  ctx.strokeStyle = '#231B26';
  ctx.lineJoin = 'round';
  ctx.stroke();
  ctx.restore();
}

function drawHeart(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, fill: string): void {
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x, y + r * 0.85);
  ctx.bezierCurveTo(x - r * 1.15, y + r * 0.2, x - r * 1.1, y - r * 0.8, x, y - r * 0.2);
  ctx.bezierCurveTo(x + r * 1.1, y - r * 0.8, x + r * 1.15, y + r * 0.2, x, y + r * 0.85);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.lineWidth = Math.max(3, r * 0.14);
  ctx.strokeStyle = '#231B26';
  ctx.lineJoin = 'round';
  ctx.stroke();
  ctx.restore();
}

export const STICKERS: StickerDef[] = [
  {
    id: 'star',
    name: 'Gold Star',
    svg: `<svg viewBox="0 0 64 64"><path d="M32 6 L39 22 L57 24 L43 36 L47 54 L32 45 L17 54 L21 36 L7 24 L25 22 Z" fill="#FFD426" stroke="#231B26" stroke-width="4" stroke-linejoin="round"/></svg>`,
    draw: (ctx, x, y, size) => drawStar(ctx, x, y, size * 0.5, '#FFD426'),
  },
  {
    id: 'heart',
    name: 'Pink Heart',
    svg: `<svg viewBox="0 0 64 64"><path d="M32 54 C10 38 8 18 22 14 C28 12 32 18 32 22 C32 18 36 12 42 14 C56 18 54 38 32 54 Z" fill="#FF5EB2" stroke="#231B26" stroke-width="4" stroke-linejoin="round"/></svg>`,
    draw: (ctx, x, y, size) => drawHeart(ctx, x, y, size * 0.48, '#FF5EB2'),
  },
  {
    id: 'rainbow',
    name: 'Rainbow',
    svg: `<svg viewBox="0 0 64 64"><path d="M10 44 A22 22 0 0 1 54 44" fill="none" stroke="#EF3E4A" stroke-width="8" stroke-linecap="round"/><path d="M16 44 A16 16 0 0 1 48 44" fill="none" stroke="#FFD426" stroke-width="7" stroke-linecap="round"/><path d="M22 44 A10 10 0 0 1 42 44" fill="none" stroke="#2B7FFF" stroke-width="6" stroke-linecap="round"/><circle cx="13" cy="46" r="7" fill="#fff" stroke="#231B26" stroke-width="3"/><circle cx="51" cy="46" r="7" fill="#fff" stroke="#231B26" stroke-width="3"/></svg>`,
    draw: (ctx, x, y, size) => {
      const r = size * 0.45;
      const colors = ['#EF3E4A', '#FF7A1A', '#FFD426', '#2CC352', '#2B7FFF'];
      ctx.save();
      colors.forEach((c, idx) => {
        ctx.beginPath();
        ctx.arc(x, y + r * 0.35, r - idx * (r * 0.14), Math.PI, 0);
        ctx.strokeStyle = c;
        ctx.lineWidth = r * 0.16;
        ctx.lineCap = 'round';
        ctx.stroke();
      });
      // Mini clouds
      for (const cx of [x - r * 0.82, x + r * 0.82]) {
        ctx.beginPath();
        ctx.arc(cx, y + r * 0.38, r * 0.24, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();
        ctx.lineWidth = 3;
        ctx.strokeStyle = '#231B26';
        ctx.stroke();
      }
      ctx.restore();
    },
  },
  {
    id: 'crown',
    name: 'Royal Crown',
    svg: `<svg viewBox="0 0 64 64"><path d="M10 48 L14 20 L25 32 L32 14 L39 32 L50 20 L54 48 Z" fill="#FFD426" stroke="#231B26" stroke-width="4" stroke-linejoin="round"/><circle cx="32" cy="39" r="4" fill="#EF3E4A"/></svg>`,
    draw: (ctx, x, y, size) => {
      const s = size * 0.44;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(x - s, y + s * 0.65);
      ctx.lineTo(x - s * 0.85, y - s * 0.55);
      ctx.lineTo(x - s * 0.35, y + s * 0.05);
      ctx.lineTo(x, y - s * 0.78);
      ctx.lineTo(x + s * 0.35, y + s * 0.05);
      ctx.lineTo(x + s * 0.85, y - s * 0.55);
      ctx.lineTo(x + s, y + s * 0.65);
      ctx.closePath();
      ctx.fillStyle = '#FFD426';
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = '#231B26';
      ctx.lineJoin = 'round';
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x, y + s * 0.32, s * 0.16, 0, Math.PI * 2);
      ctx.fillStyle = '#EF3E4A';
      ctx.fill();
      ctx.restore();
    },
  },
  {
    id: 'flower',
    name: 'Flower',
    svg: `<svg viewBox="0 0 64 64"><circle cx="32" cy="17" r="10" fill="#FF79C6" stroke="#231B26" stroke-width="3"/><circle cx="46" cy="27" r="10" fill="#FF79C6" stroke="#231B26" stroke-width="3"/><circle cx="41" cy="44" r="10" fill="#FF79C6" stroke="#231B26" stroke-width="3"/><circle cx="23" cy="44" r="10" fill="#FF79C6" stroke="#231B26" stroke-width="3"/><circle cx="18" cy="27" r="10" fill="#FF79C6" stroke="#231B26" stroke-width="3"/><circle cx="32" cy="32" r="10" fill="#FFD426" stroke="#231B26" stroke-width="3"/></svg>`,
    draw: (ctx, x, y, size) => {
      const r = size * 0.2;
      ctx.save();
      for (let i = 0; i < 5; i++) {
        const a = (i * Math.PI * 2) / 5 - Math.PI / 2;
        ctx.beginPath();
        ctx.arc(x + Math.cos(a) * r * 1.2, y + Math.sin(a) * r * 1.2, r, 0, Math.PI * 2);
        ctx.fillStyle = '#FF79C6';
        ctx.fill();
        ctx.lineWidth = 3.5;
        ctx.strokeStyle = '#231B26';
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(x, y, r * 0.9, 0, Math.PI * 2);
      ctx.fillStyle = '#FFD426';
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    },
  },
  {
    id: 'sun',
    name: 'Happy Sun',
    svg: `<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="18" fill="#FFD426" stroke="#231B26" stroke-width="4"/><circle cx="26" cy="29" r="2.5" fill="#231B26"/><circle cx="38" cy="29" r="2.5" fill="#231B26"/><path d="M25 36 Q32 42 39 36" fill="none" stroke="#231B26" stroke-width="3.5" stroke-linecap="round"/></svg>`,
    draw: (ctx, x, y, size) => {
      const r = size * 0.34;
      ctx.save();
      drawStar(ctx, x, y, size * 0.5, '#FFAE19');
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = '#FFD426';
      ctx.fill();
      ctx.lineWidth = 3.5;
      ctx.strokeStyle = '#231B26';
      ctx.stroke();
      ctx.fillStyle = '#231B26';
      ctx.beginPath();
      ctx.arc(x - r * 0.34, y - r * 0.12, r * 0.12, 0, Math.PI * 2);
      ctx.arc(x + r * 0.34, y - r * 0.12, r * 0.12, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x, y + r * 0.08, r * 0.36, 0.2, Math.PI - 0.2);
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.restore();
    },
  },
  {
    id: 'moon',
    name: 'Sleepy Moon',
    svg: `<svg viewBox="0 0 64 64"><path d="M38 10 A22 22 0 1 0 54 44 A17 17 0 1 1 38 10 Z" fill="#C59BFF" stroke="#231B26" stroke-width="4" stroke-linejoin="round"/></svg>`,
    draw: (ctx, x, y, size) => {
      const r = size * 0.42;
      ctx.save();
      ctx.beginPath();
      ctx.arc(x, y, r, 0.5, Math.PI * 1.85);
      ctx.arc(x + r * 0.42, y - r * 0.22, r * 0.78, Math.PI * 1.55, 0.8, true);
      ctx.closePath();
      ctx.fillStyle = '#C59BFF';
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = '#231B26';
      ctx.lineJoin = 'round';
      ctx.stroke();
      ctx.restore();
    },
  },
  {
    id: 'lightning',
    name: 'Lightning',
    svg: `<svg viewBox="0 0 64 64"><path d="M36 8 L16 35 L30 35 L26 56 L48 28 L34 28 Z" fill="#FFE63B" stroke="#231B26" stroke-width="4" stroke-linejoin="round"/></svg>`,
    draw: (ctx, x, y, size) => {
      const s = size * 0.46;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(x + s * 0.18, y - s);
      ctx.lineTo(x - s * 0.6, y + s * 0.1);
      ctx.lineTo(x - s * 0.05, y + s * 0.1);
      ctx.lineTo(x - s * 0.25, y + s);
      ctx.lineTo(x + s * 0.6, y - s * 0.12);
      ctx.lineTo(x + s * 0.05, y - s * 0.12);
      ctx.closePath();
      ctx.fillStyle = '#FFE63B';
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = '#231B26';
      ctx.lineJoin = 'round';
      ctx.stroke();
      ctx.restore();
    },
  },
  {
    id: 'sparkle',
    name: 'Magic Sparkle',
    svg: `<svg viewBox="0 0 64 64"><path d="M32 6 Q36 28 58 32 Q36 36 32 58 Q28 36 6 32 Q28 28 32 6 Z" fill="#5CE1FF" stroke="#231B26" stroke-width="4" stroke-linejoin="round"/></svg>`,
    draw: (ctx, x, y, size) => {
      const r = size * 0.48;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(x, y - r);
      ctx.quadraticCurveTo(x + r * 0.15, y - r * 0.15, x + r, y);
      ctx.quadraticCurveTo(x + r * 0.15, y + r * 0.15, x, y + r);
      ctx.quadraticCurveTo(x - r * 0.15, y + r * 0.15, x - r, y);
      ctx.quadraticCurveTo(x - r * 0.15, y - r * 0.15, x, y - r);
      ctx.closePath();
      ctx.fillStyle = '#5CE1FF';
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = '#231B26';
      ctx.stroke();
      ctx.restore();
    },
  },
  {
    id: 'paw',
    name: 'Critter Paw',
    svg: `<svg viewBox="0 0 64 64"><ellipse cx="32" cy="40" rx="14" ry="11" fill="#FF9248" stroke="#231B26" stroke-width="3.5"/><circle cx="17" cy="26" r="6.5" fill="#FF9248" stroke="#231B26" stroke-width="3.5"/><circle cx="32" cy="19" r="7" fill="#FF9248" stroke="#231B26" stroke-width="3.5"/><circle cx="47" cy="26" r="6.5" fill="#FF9248" stroke="#231B26" stroke-width="3.5"/></svg>`,
    draw: (ctx, x, y, size) => {
      const s = size * 0.44;
      ctx.save();
      ctx.fillStyle = '#FF9248';
      ctx.strokeStyle = '#231B26';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.ellipse(x, y + s * 0.3, s * 0.55, s * 0.42, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      for (const [dx, dy, tr] of [
        [-0.58, -0.25, 0.25],
        [0, -0.5, 0.27],
        [0.58, -0.25, 0.25],
      ]) {
        ctx.beginPath();
        ctx.arc(x + dx * s, y + dy * s, tr * s, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
    },
  },
  {
    id: 'flame',
    name: 'Dragon Flame',
    svg: `<svg viewBox="0 0 64 64"><path d="M32 8 C46 24 52 36 46 48 C41 56 23 56 18 48 C12 36 22 24 32 8 Z" fill="#FF6B2B" stroke="#231B26" stroke-width="4" stroke-linejoin="round"/><path d="M32 28 C38 36 40 44 36 49 C34 52 30 52 28 49 C24 44 26 36 32 28 Z" fill="#FFD426"/></svg>`,
    draw: (ctx, x, y, size) => {
      const s = size * 0.46;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(x, y - s);
      ctx.bezierCurveTo(x + s * 0.75, y - s * 0.2, x + s * 0.9, y + s * 0.55, x + s * 0.52, y + s * 0.85);
      ctx.bezierCurveTo(x + s * 0.2, y + s, x - s * 0.2, y + s, x - s * 0.52, y + s * 0.85);
      ctx.bezierCurveTo(x - s * 0.9, y + s * 0.55, x - s * 0.75, y - s * 0.2, x, y - s);
      ctx.closePath();
      ctx.fillStyle = '#FF6B2B';
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = '#231B26';
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x, y + s * 0.35, s * 0.3, 0, Math.PI * 2);
      ctx.fillStyle = '#FFD426';
      ctx.fill();
      ctx.restore();
    },
  },
  {
    id: 'music',
    name: 'Music Note',
    svg: `<svg viewBox="0 0 64 64"><path d="M26 45 L26 16 L50 11 L50 40" fill="none" stroke="#231B26" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="20" cy="46" r="8" fill="#47B5FF" stroke="#231B26" stroke-width="4"/><circle cx="44" cy="41" r="8" fill="#944BF0" stroke="#231B26" stroke-width="4"/></svg>`,
    draw: (ctx, x, y, size) => {
      const s = size * 0.42;
      ctx.save();
      ctx.strokeStyle = '#231B26';
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(x - s * 0.35, y + s * 0.52);
      ctx.lineTo(x - s * 0.35, y - s * 0.65);
      ctx.lineTo(x + s * 0.58, y - s * 0.85);
      ctx.lineTo(x + s * 0.58, y + s * 0.32);
      ctx.stroke();
      ctx.lineWidth = 4;
      ctx.fillStyle = '#47B5FF';
      ctx.beginPath();
      ctx.arc(x - s * 0.55, y + s * 0.55, s * 0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#944BF0';
      ctx.beginPath();
      ctx.arc(x + s * 0.38, y + s * 0.35, s * 0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    },
  },
];

export function getStickerById(id: string): StickerDef {
  return STICKERS.find((s) => s.id === id) ?? STICKERS[0];
}
