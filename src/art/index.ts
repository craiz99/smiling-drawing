import type { CharacterCategory, CharacterEntry, CharacterPage, CharacterVariant } from './types';
import { SMILING_CRITTERS } from './smilingCritters';
import { NIGHTMARE_CRITTERS } from './nightmareCritters';
import { PLAYTIME_CAST } from './playtimeCast';
import { BIG_SCENES } from './bigScenes';

export const FREE_DRAW_ENTRY: CharacterEntry = {
  baseId: 'free-draw',
  name: 'Free Draw',
  category: 'free',
  tabColor: '#E5D4FF',
  accentColor: '#944BF0',
  isFreeDraw: true,
  build: (variant) => ({
    id: `free-draw-${variant}`,
    baseId: 'free-draw',
    name: 'Free Draw',
    category: 'free',
    variant,
    tabColor: '#E5D4FF',
    accentColor: '#944BF0',
    isFreeDraw: true,
    regions: [],
    details: [],
  }),
};

export const ALL_CHARACTER_ENTRIES: CharacterEntry[] = [
  ...SMILING_CRITTERS,
  ...NIGHTMARE_CRITTERS,
  ...PLAYTIME_CAST,
  ...BIG_SCENES,
  FREE_DRAW_ENTRY,
];

const ENTRY_BY_ID = new Map<string, CharacterEntry>(ALL_CHARACTER_ENTRIES.map((e) => [e.baseId, e]));

export function getEntriesByCategory(category: CharacterCategory): CharacterEntry[] {
  return ALL_CHARACTER_ENTRIES.filter((entry) => entry.category === category);
}

export function getCharacterEntry(baseId: string): CharacterEntry | undefined {
  return ENTRY_BY_ID.get(baseId);
}

export function getCharacterPage(baseId: string, variant: CharacterVariant): CharacterPage {
  const entry = ENTRY_BY_ID.get(baseId) ?? SMILING_CRITTERS[0];
  return entry.build(variant);
}

export const TOTAL_PLAYABLE_PAGES = (ALL_CHARACTER_ENTRIES.length - 1) * 2 + 1; // 32 * 2 + 1 = 65
