import type { MarkerColor } from './types';

export const MARKER_PALETTE: MarkerColor[] = [
  { id: 'red', name: 'Cherry Red', hex: '#EF3E4A', capHex: '#C52430' },
  { id: 'orange', name: 'DogDay Orange', hex: '#FF7A1A', capHex: '#D85A00' },
  { id: 'yellow', name: 'Kickin Yellow', hex: '#FFD426', capHex: '#DCA800' },
  { id: 'lime', name: 'Gator Lime', hex: '#8CE02C', capHex: '#63B00E' },
  { id: 'green', name: 'Hoppy Green', hex: '#2CC352', capHex: '#199439' },
  { id: 'teal', name: 'Maggie Teal', hex: '#1EC8D8', capHex: '#0E97A6' },
  { id: 'blue', name: 'Bubba Blue', hex: '#2B7FFF', capHex: '#1559CC' },
  { id: 'indigo', name: 'Poe Indigo', hex: '#504AE0', capHex: '#332EB3' },
  { id: 'purple', name: 'CatNap Purple', hex: '#944BF0', capHex: '#6D28C7' },
  { id: 'pink', name: 'Picky Pink', hex: '#FF5EB2', capHex: '#D13286' },
  { id: 'peach', name: 'Warm Peach', hex: '#FFBE94', capHex: '#DF9263' },
  { id: 'brown', name: 'Cocoa Brown', hex: '#935939', capHex: '#6E3D22' },
  { id: 'gray', name: 'Prototype Silver', hex: '#9AA3B5', capHex: '#717B8E' },
  { id: 'black', name: 'Charcoal Black', hex: '#2B2330', capHex: '#16111A' },
];

export const DEFAULT_MARKER_COLOR = MARKER_PALETTE[1].hex; // DogDay Orange

/** Shift a hex color into a deeper, more dramatic Nightmare-mode suggested color */
export function toNightmareShade(hex: string): string {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return hex;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  // Deepen warm tones and subtly boost violet/crimson mood while staying vivid for kids
  const nr = Math.max(22, Math.min(255, Math.round(r * 0.78 + 18)));
  const ng = Math.max(18, Math.min(255, Math.round(g * 0.64)));
  const nb = Math.max(30, Math.min(255, Math.round(b * 0.84 + 28)));
  return `#${nr.toString(16).padStart(2, '0')}${ng.toString(16).padStart(2, '0')}${nb.toString(16).padStart(2, '0')}`;
}
