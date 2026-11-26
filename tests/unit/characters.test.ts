import { describe, expect, it } from 'vitest';
import {
  ALL_CHARACTER_ENTRIES,
  FREE_DRAW_ENTRY,
  getCharacterEntry,
  getCharacterPage,
  getEntriesByCategory,
  TOTAL_PLAYABLE_PAGES,
} from '../../src/art/index';
import { MARKER_PALETTE, toNightmareShade } from '../../src/art/palette';
import { getStickerById, STICKERS } from '../../src/art/stickers';

const HEX_COLOR_RE = /^#[0-9A-Fa-f]{6}$/;

describe('Character, Big Scenes, Palette & Sticker Registries', () => {
  it('provides 65 total playable pages (32 base entries x 2 modes + Free Draw)', () => {
    expect(ALL_CHARACTER_ENTRIES).toHaveLength(33);
    expect(TOTAL_PLAYABLE_PAGES).toBe(65);
    expect(getEntriesByCategory('smiling')).toHaveLength(8);
    expect(getEntriesByCategory('nightmare')).toHaveLength(8);
    expect(getEntriesByCategory('playtime')).toHaveLength(8);
    expect(getEntriesByCategory('scenes')).toHaveLength(8);
    expect(getEntriesByCategory('free')).toHaveLength(1);
  });

  it('includes all iconic Smiling Critters, Nightmare Critters, Prototype, and Big Scenes', () => {
    const ids = new Set(ALL_CHARACTER_ENTRIES.map((e) => e.baseId));
    for (const required of [
      'dogday',
      'catnap',
      'craftycorn',
      'hoppy-hopscotch',
      'bobby-bearhug',
      'bubba-bubbaphant',
      'pickypiggy',
      'kickinchicken',
      'baba-chops',
      'icky-licky',
      'rabie-baby',
      'allister-gator',
      'simon-smoke',
      'poe',
      'touille',
      'maggie-mako',
      'prototype',
      'yarnaby',
      'doey',
      'pianosaurus',
      'lily-lovebraids',
      'huggy-wuggy',
      'kissy-missy',
      'mommy-long-legs',
      'critters-picnic',
      'sun-moon-sky',
      'art-party',
      'nightmare-hangout',
      'swamp-reef-crew',
      'playtime-party',
      'toy-room-trio',
      'prototype-showdown',
      'free-draw',
    ]) {
      expect(ids.has(required)).toBe(true);
      expect(getCharacterEntry(required)).toBeDefined();
    }
  });

  it('builds valid Cartoon and Nightmare versions with unique region IDs and valid hex colors', () => {
    for (const entry of ALL_CHARACTER_ENTRIES) {
      const cartoon = getCharacterPage(entry.baseId, 'cartoon');
      const nightmare = getCharacterPage(entry.baseId, 'nightmare');

      expect(cartoon.baseId).toBe(entry.baseId);
      expect(nightmare.baseId).toBe(entry.baseId);
      expect(HEX_COLOR_RE.test(cartoon.tabColor)).toBe(true);
      expect(HEX_COLOR_RE.test(cartoon.accentColor)).toBe(true);

      if (entry.isFreeDraw) {
        expect(cartoon.regions).toHaveLength(0);
        expect(cartoon.isFreeDraw).toBe(true);
        continue;
      }

      for (const page of [cartoon, nightmare]) {
        expect(page.regions.length).toBeGreaterThanOrEqual(5);
        expect(page.details.length).toBeGreaterThan(0);

        const regionIds = new Set<string>();
        for (const r of page.regions) {
          expect(r.id.length).toBeGreaterThan(0);
          expect(regionIds.has(r.id)).toBe(false);
          regionIds.add(r.id);
          expect(r.path.trim().startsWith('M')).toBe(true);
          expect(HEX_COLOR_RE.test(r.suggestedColor)).toBe(true);
        }
      }

      // Nightmare version should be distinctly labeled and visually transformed
      expect(nightmare.name.toLowerCase()).toContain('nightmare');
      expect(nightmare.details.length).not.toBe(0);
    }
  });

  it('falls back to DogDay when unknown baseId is requested', () => {
    const page = getCharacterPage('does-not-exist', 'cartoon');
    expect(page.baseId).toBe('dogday');
    expect(FREE_DRAW_ENTRY.isFreeDraw).toBe(true);
  });

  it('has 14 valid standing marker colors and Nightmare shader helper', () => {
    expect(MARKER_PALETTE).toHaveLength(14);
    for (const m of MARKER_PALETTE) {
      expect(HEX_COLOR_RE.test(m.hex)).toBe(true);
      expect(HEX_COLOR_RE.test(m.capHex)).toBe(true);
    }
    const shaded = toNightmareShade('#FF7A1A');
    expect(HEX_COLOR_RE.test(shaded)).toBe(true);
    expect(shaded).not.toBe('#FF7A1A');
    expect(toNightmareShade('invalid')).toBe('invalid');
  });

  it('provides 12 vector stickers with working canvas renderers', () => {
    expect(STICKERS).toHaveLength(12);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d')!;
    for (const stk of STICKERS) {
      expect(stk.svg).toContain('<svg');
      expect(() => stk.draw(ctx, 100, 100, 80)).not.toThrow();
    }
    expect(getStickerById('heart').id).toBe('heart');
    expect(getStickerById('missing').id).toBe(STICKERS[0].id);
  });
});
