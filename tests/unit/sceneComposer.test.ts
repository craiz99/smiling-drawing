import { describe, expect, it } from 'vitest';
import { placeCharacterInScene, transformSvgPath } from '../../src/art/sceneComposer';
import { getCharacterPage } from '../../src/art/index';

describe('SVG Scene Composer', () => {
  it('scales and translates M, L, H, V, C, Q, S, T, A, Z commands accurately', () => {
    const input = 'M 10 20 L 30 40 H 50 V 60 Q 70 80 90 100 C 10 20 30 40 50 60 A 20 10 0 1 0 100 120 Z';
    const out = transformSvgPath(input, 100, 200, 0.5);
    expect(out).toContain('M 105 210');
    expect(out).toContain('L 115 220');
    expect(out).toContain('H 125');
    expect(out).toContain('V 230');
    expect(out).toContain('Q 135 240 145 250');
    expect(out).toContain('A 10 5 0 1 0 150 260');
    expect(out.endsWith('Z')).toBe(true);
  });

  it('scales relative commands without adding translation offset', () => {
    const input = 'm 10 20 l 20 40 h 10 v 30 s 10 10 20 20 t 10 10 z';
    const out = transformSvgPath(input, 500, 500, 0.5);
    expect(out).toBe('m 5 10 l 10 20 h 5 v 15 s 5 5 10 10 t 5 5 z');
  });

  it('handles implicit L coordinates after M and empty input safely', () => {
    expect(transformSvgPath('', 10, 10, 1)).toBe('');
    const out = transformSvgPath('M 10 10 20 20 Z', 100, 200, 1);
    expect(out).toBe('M 110 210 L 120 220 Z');
  });

  it('places a character in a Big Scene filtering out solo-only background props and prefixing IDs', () => {
    const dogday = getCharacterPage('dogday', 'cartoon');
    const soloBgCount = dogday.regions.filter((r) => r.isSceneProp).length;
    expect(soloBgCount).toBeGreaterThan(0);

    const placed = placeCharacterInScene({
      prefix: 'dd_0',
      regions: dogday.regions,
      details: dogday.details,
      centerX: 300,
      centerY: 600,
      scale: 0.5,
      zOffset: 50,
    });

    expect(placed.regions).toHaveLength(dogday.regions.length - soloBgCount);
    expect(placed.regions.every((r) => r.id.startsWith('dd_0__'))).toBe(true);
    expect(placed.regions.every((r) => r.zIndex >= 50)).toBe(true);
    expect(placed.details).toHaveLength(dogday.details.length);
  });
});
