import type { CharacterEntry, CharacterPage, CharacterVariant, ColorRegion, LineDetail } from './types';
import {
  circlePath,
  cloudPath,
  ellipsePath,
  flowerPath,
  moonPath,
  rainbowBandPath,
  roundRectPath,
  starPath,
  sunPath,
  wispPath,
} from './builder';
import { placeCharacterInScene } from './sceneComposer';
import { SMILING_CRITTERS } from './smilingCritters';
import { NIGHTMARE_CRITTERS } from './nightmareCritters';
import { PLAYTIME_CAST } from './playtimeCast';

const SOLO_MAP = new Map<string, CharacterEntry>(
  [...SMILING_CRITTERS, ...NIGHTMARE_CRITTERS, ...PLAYTIME_CAST].map((c) => [c.baseId, c])
);

function mustSolo(id: string, variant: CharacterVariant): CharacterPage {
  const entry = SOLO_MAP.get(id);
  if (!entry) {
    throw new Error(`Unknown solo character: ${id}`);
  }
  return entry.build(variant);
}

interface SceneMember {
  id: string;
  x: number;
  y: number;
  scale: number;
}

function composeBigScene(opts: {
  baseId: string;
  name: string;
  tabColor: string;
  accentColor: string;
  variant: CharacterVariant;
  backdropRegions: ColorRegion[];
  backdropDetails?: LineDetail[];
  members: SceneMember[];
}): CharacterPage {
  const isNM = opts.variant === 'nightmare';
  const regions: ColorRegion[] = [...opts.backdropRegions];
  const details: LineDetail[] = [...(opts.backdropDetails ?? [])];

  opts.members.forEach((m, index) => {
    const solo = mustSolo(m.id, opts.variant);
    const placed = placeCharacterInScene({
      prefix: `${m.id}_${index}`,
      regions: solo.regions,
      details: solo.details,
      centerX: m.x,
      centerY: m.y,
      scale: m.scale,
      zOffset: 30 + index * 30,
    });
    regions.push(...placed.regions);
    details.push(...placed.details);
  });

  return {
    id: `${opts.baseId}-${opts.variant}`,
    baseId: opts.baseId,
    name: isNM ? `Nightmare ${opts.name}` : opts.name,
    category: 'scenes',
    variant: opts.variant,
    tabColor: opts.tabColor,
    accentColor: opts.accentColor,
    guideBackdrop: isNM ? '#E9DEFF' : '#FFFDF8',
    regions,
    details,
  };
}

export const BIG_SCENES: CharacterEntry[] = [
  // 1. Critters Picnic — mirrors our approved iPad Big Scene Studio Mockup!
  {
    baseId: 'critters-picnic',
    name: 'Critters Picnic',
    category: 'scenes',
    tabColor: '#FFE89E',
    accentColor: '#FF7A1A',
    build: (variant) => {
      const isNM = variant === 'nightmare';
      const rainbowColors = isNM
        ? ['#B81F3B', '#D85A00', '#944BF0', '#504AE0', '#1EC8D8']
        : ['#EF3E4A', '#FF7A1A', '#FFD426', '#2CC352', '#2B7FFF'];
      const backdropRegions: ColorRegion[] = [
        // Giant 5-band Rainbow Arch behind the 4 Critters!
        ...rainbowColors.map((col, idx) => ({
          id: `rainbow_${idx}`,
          label: `Rainbow Band ${idx + 1}`,
          path: rainbowBandPath(600, 680, 520 - idx * 42, 478 - idx * 42),
          suggestedColor: col,
          zIndex: 2 + idx,
        })),
        // Smiling Sun or Nightmare Moon
        {
          id: 'sky_orb',
          label: isNM ? 'Nightmare Moon' : 'Smiling Sun',
          path: isNM ? moonPath(995, 165, 84) : sunPath(995, 165, 82),
          suggestedColor: '#FFD426',
          zIndex: 9,
        },
        // Puffy Clouds
        { id: 'cloud_l', label: 'Left Cloud', path: cloudPath(250, 210, 1.15), suggestedColor: isNM ? '#D9C2FF' : '#FFFFFF', zIndex: 10 },
        { id: 'cloud_r', label: 'Right Cloud', path: cloudPath(965, 315, 0.95), suggestedColor: isNM ? '#D9C2FF' : '#FFFFFF', zIndex: 10 },
        // Rolling Grassy Meadow Hill
        {
          id: 'meadow_hill',
          label: 'Grassy Hill',
          path: 'M 25 885 Q 600 615 1175 885 Z',
          suggestedColor: isNM ? '#4A3678' : '#7EE063',
          zIndex: 12,
        },
        // Picnic Flowers
        { id: 'flower_l', label: 'Left Flower', path: flowerPath(115, 820, 32), suggestedColor: '#FF5EB2', zIndex: 14 },
        { id: 'flower_r', label: 'Right Flower', path: flowerPath(1085, 820, 32), suggestedColor: '#FFD426', zIndex: 14 },
      ];
      const backdropDetails: LineDetail[] = isNM
        ? []
        : [
            { path: circlePath(972, 152, 7), fill: '#231B26' },
            { path: circlePath(1018, 152, 7), fill: '#231B26' },
            { path: 'M 974 178 Q 995 202 1016 178', strokeWidth: 5, stroke: '#231B26' },
          ];
      return composeBigScene({
        baseId: 'critters-picnic',
        name: 'Critters Picnic',
        tabColor: '#FFE89E',
        accentColor: '#FF7A1A',
        variant,
        backdropRegions,
        backdropDetails,
        members: [
          { id: 'dogday', x: 245, y: 610, scale: 0.54 },
          { id: 'bobby-bearhug', x: 485, y: 585, scale: 0.56 },
          { id: 'hoppy-hopscotch', x: 725, y: 585, scale: 0.55 },
          { id: 'pickypiggy', x: 965, y: 610, scale: 0.54 },
        ],
      });
    },
  },

  // 2. DogDay & CatNap: Sun & Moon Sky
  {
    baseId: 'sun-moon-sky',
    name: 'Sun & Moon Sky',
    category: 'scenes',
    tabColor: '#BAE6FF',
    accentColor: '#944BF0',
    build: (variant) => {
      const isNM = variant === 'nightmare';
      return composeBigScene({
        baseId: 'sun-moon-sky',
        name: 'Sun & Moon Sky',
        tabColor: '#BAE6FF',
        accentColor: '#944BF0',
        variant,
        backdropRegions: [
          { id: 'day_sky', label: 'Day Sky', path: 'M 20 20 L 600 20 L 600 720 L 20 720 Z', suggestedColor: isNM ? '#FF9D5C' : '#BFE9FF', zIndex: 1 },
          { id: 'night_sky', label: 'Night Sky', path: 'M 600 20 L 1180 20 L 1180 720 L 600 720 Z', suggestedColor: isNM ? '#3D277A' : '#7368D6', zIndex: 1 },
          { id: 'big_sun', label: 'Giant Sun', path: sunPath(215, 195, 108), suggestedColor: '#FFD426', zIndex: 4 },
          { id: 'big_moon', label: 'Giant Moon', path: moonPath(985, 195, 104), suggestedColor: '#FFE47A', zIndex: 4 },
          { id: 'star_a', label: 'Star 1', path: starPath(760, 145, 40, 18, 5), suggestedColor: '#FFD426', zIndex: 5 },
          { id: 'star_b', label: 'Star 2', path: starPath(1065, 365, 34, 15, 5), suggestedColor: '#FFD426', zIndex: 5 },
          { id: 'day_cloud', label: 'Fluffy Cloud', path: cloudPath(430, 190, 0.92), suggestedColor: '#FFFFFF', zIndex: 5 },
          { id: 'hill', label: 'Rolling Hill', path: 'M 20 885 Q 600 620 1180 885 Z', suggestedColor: isNM ? '#4A3678' : '#74DB65', zIndex: 8 },
        ],
        members: [
          { id: 'dogday', x: 370, y: 575, scale: 0.68 },
          { id: 'catnap', x: 825, y: 575, scale: 0.68 },
        ],
      });
    },
  },

  // 3. CraftyCorn's Art Party
  {
    baseId: 'art-party',
    name: 'Art Party',
    category: 'scenes',
    tabColor: '#B5F5E6',
    accentColor: '#1EC8D8',
    build: (variant) => {
      const isNM = variant === 'nightmare';
      return composeBigScene({
        baseId: 'art-party',
        name: 'Art Party',
        tabColor: '#B5F5E6',
        accentColor: '#1EC8D8',
        variant,
        backdropRegions: [
          { id: 'cloud_1', label: 'Big Left Cloud', path: cloudPath(250, 175, 1.1), suggestedColor: '#D8F6FF', zIndex: 3 },
          { id: 'cloud_2', label: 'Big Right Cloud', path: cloudPath(955, 175, 1.1), suggestedColor: '#D8F6FF', zIndex: 3 },
          { id: 'star_top', label: 'Center Star', path: starPath(600, 155, 68, 30, 5), suggestedColor: '#FFD426', zIndex: 4 },
          { id: 'splash_l', label: 'Left Star', path: starPath(120, 310, 42, 19, 5), suggestedColor: '#FF5EB2', zIndex: 4 },
          { id: 'splash_r', label: 'Right Star', path: starPath(1080, 310, 42, 19, 5), suggestedColor: '#1EC8D8', zIndex: 4 },
          { id: 'hill', label: 'Party Hill', path: 'M 20 885 Q 600 650 1180 885 Z', suggestedColor: isNM ? '#504AE0' : '#A9F288', zIndex: 6 },
        ],
        members: [
          { id: 'craftycorn', x: 290, y: 590, scale: 0.6 },
          { id: 'bubba-bubbaphant', x: 600, y: 575, scale: 0.6 },
          { id: 'kickinchicken', x: 915, y: 590, scale: 0.6 },
        ],
      });
    },
  },

  // 4. Nightmare Critters Hangout
  {
    baseId: 'nightmare-hangout',
    name: 'Nightmare Hangout',
    category: 'scenes',
    tabColor: '#D8C2FF',
    accentColor: '#7C3CE0',
    build: (variant) => {
      const isNM = variant === 'nightmare';
      return composeBigScene({
        baseId: 'nightmare-hangout',
        name: 'Nightmare Hangout',
        tabColor: '#D8C2FF',
        accentColor: '#7C3CE0',
        variant,
        backdropRegions: [
          { id: 'full_moon', label: 'Full Moon', path: circlePath(320, 185, 96), suggestedColor: '#FFE57F', zIndex: 2 },
          { id: 'tower_body', label: 'Castle Tower', path: roundRectPath(865, 220, 195, 520, 14), suggestedColor: isNM ? '#584B78' : '#9AA3B5', zIndex: 3 },
          { id: 'tower_roof', label: 'Castle Roof', path: 'M 835 235 L 962 65 L 1090 235 Z', suggestedColor: '#7C3CE0', zIndex: 4 },
          { id: 'tower_window', label: 'Tower Window', path: roundRectPath(925, 315, 74, 110, 36), suggestedColor: '#FFD426', zIndex: 5 },
          { id: 'wisp_1', label: 'Spooky Cloud', path: wispPath(145, 365, 1), suggestedColor: '#944BF0', zIndex: 4 },
          { id: 'ground', label: 'Spooky Hill', path: 'M 20 885 Q 600 660 1180 885 Z', suggestedColor: isNM ? '#3D277A' : '#7B68A8', zIndex: 6 },
        ],
        members: [
          { id: 'baba-chops', x: 240, y: 615, scale: 0.54 },
          { id: 'simon-smoke', x: 485, y: 590, scale: 0.55 },
          { id: 'rabie-baby', x: 725, y: 595, scale: 0.54 },
          { id: 'poe', x: 960, y: 615, scale: 0.54 },
        ],
      });
    },
  },

  // 5. Swamp & Reef Crew (Remaining 4 Nightmare Critters!)
  {
    baseId: 'swamp-reef-crew',
    name: 'Swamp & Reef',
    category: 'scenes',
    tabColor: '#A8F0EA',
    accentColor: '#1EC8D8',
    build: (variant) => {
      const isNM = variant === 'nightmare';
      return composeBigScene({
        baseId: 'swamp-reef-crew',
        name: 'Swamp & Reef',
        tabColor: '#A8F0EA',
        accentColor: '#1EC8D8',
        variant,
        backdropRegions: [
          { id: 'wave_back', label: 'Ocean Wave', path: 'M 20 690 Q 220 580 420 680 Q 620 580 820 680 Q 1020 580 1180 680 L 1180 885 L 20 885 Z', suggestedColor: isNM ? '#2C49A8' : '#58D6F0', zIndex: 3 },
          { id: 'bubble_1', label: 'Big Bubble 1', path: circlePath(210, 185, 58), suggestedColor: '#B8F6FF', zIndex: 4 },
          { id: 'bubble_2', label: 'Big Bubble 2', path: circlePath(590, 150, 48), suggestedColor: '#B8F6FF', zIndex: 4 },
          { id: 'bubble_3', label: 'Big Bubble 3', path: circlePath(975, 195, 62), suggestedColor: '#B8F6FF', zIndex: 4 },
          { id: 'lily_l', label: 'Lily Pad Left', path: ellipsePath(240, 810, 120, 38), suggestedColor: '#44C74A', zIndex: 6 },
          { id: 'lily_r', label: 'Lily Pad Right', path: ellipsePath(960, 810, 120, 38), suggestedColor: '#44C74A', zIndex: 6 },
        ],
        members: [
          { id: 'allister-gator', x: 245, y: 600, scale: 0.53 },
          { id: 'maggie-mako', x: 485, y: 580, scale: 0.54 },
          { id: 'icky-licky', x: 725, y: 585, scale: 0.54 },
          { id: 'touille', x: 965, y: 600, scale: 0.53 },
        ],
      });
    },
  },

  // 6. Chapter 4 Playtime Party (Yarnaby, Doey & Pianosaurus!)
  {
    baseId: 'playtime-party',
    name: 'Playtime Party',
    category: 'scenes',
    tabColor: '#FFC4E4',
    accentColor: '#FF5EB2',
    build: (variant) => {
      const isNM = variant === 'nightmare';
      return composeBigScene({
        baseId: 'playtime-party',
        name: 'Playtime Party',
        tabColor: '#FFC4E4',
        accentColor: '#FF5EB2',
        variant,
        backdropRegions: [
          // Party Balloons
          { id: 'balloon_1', label: 'Red Balloon', path: ellipsePath(195, 175, 58, 72), suggestedColor: '#EF3E4A', zIndex: 4 },
          { id: 'balloon_2', label: 'Yellow Balloon', path: ellipsePath(305, 130, 54, 68), suggestedColor: '#FFD426', zIndex: 5 },
          { id: 'balloon_3', label: 'Blue Balloon', path: ellipsePath(915, 140, 54, 68), suggestedColor: '#2B7FFF', zIndex: 5 },
          { id: 'balloon_4', label: 'Purple Balloon', path: ellipsePath(1025, 185, 58, 72), suggestedColor: '#944BF0', zIndex: 4 },
          // Toy Blocks on stage
          { id: 'block_l', label: 'Left Toy Block', path: roundRectPath(75, 725, 118, 118, 16), suggestedColor: '#FF7A1A', zIndex: 8 },
          { id: 'block_r', label: 'Right Toy Block', path: roundRectPath(1005, 725, 118, 118, 16), suggestedColor: '#1EC8D8', zIndex: 8 },
          { id: 'stage', label: 'Party Stage', path: 'M 20 885 L 20 775 Q 600 710 1180 775 L 1180 885 Z', suggestedColor: isNM ? '#58428A' : '#FFE4A8', zIndex: 6 },
        ],
        backdropDetails: [
          { path: 'M 195 247 L 235 420 M 305 198 L 285 405 M 915 208 L 935 405 M 1025 257 L 985 420', strokeWidth: 4.5, stroke: '#231B26' },
        ],
        members: [
          { id: 'yarnaby', x: 295, y: 585, scale: 0.58 },
          { id: 'doey', x: 600, y: 575, scale: 0.6 },
          { id: 'pianosaurus', x: 905, y: 590, scale: 0.58 },
        ],
      });
    },
  },

  // 7. Toy Room Trio (Huggy Wuggy, Kissy Missy & Mommy Long Legs)
  {
    baseId: 'toy-room-trio',
    name: 'Toy Room Trio',
    category: 'scenes',
    tabColor: '#B8DBFF',
    accentColor: '#2B7FFF',
    build: (variant) => {
      const isNM = variant === 'nightmare';
      return composeBigScene({
        baseId: 'toy-room-trio',
        name: 'Toy Room Trio',
        tabColor: '#B8DBFF',
        accentColor: '#2B7FFF',
        variant,
        backdropRegions: [
          // Playtime Room Arches & Hanging Stars
          { id: 'arch_bg', label: 'Playroom Wall', path: 'M 80 780 L 80 280 C 80 95 1120 95 1120 280 L 1120 780 Z', suggestedColor: isNM ? '#4A3678' : '#FFF3C4', zIndex: 1 },
          { id: 'hang_star_1', label: 'Hanging Star 1', path: starPath(240, 175, 52, 23, 5), suggestedColor: '#FFD426', zIndex: 4 },
          { id: 'hang_star_2', label: 'Hanging Star 2', path: starPath(600, 130, 58, 26, 5), suggestedColor: '#FF5EB2', zIndex: 4 },
          { id: 'hang_star_3', label: 'Hanging Star 3', path: starPath(960, 175, 52, 23, 5), suggestedColor: '#1EC8D8', zIndex: 4 },
          { id: 'floor', label: 'Playroom Rug', path: ellipsePath(600, 820, 560, 80), suggestedColor: isNM ? '#7C3CE0' : '#FF96C2', zIndex: 5 },
        ],
        backdropDetails: [
          { path: 'M 240 60 L 240 124 M 600 40 L 600 72 M 960 60 L 960 124', strokeWidth: 4.5, stroke: '#231B26' },
        ],
        members: [
          { id: 'huggy-wuggy', x: 290, y: 585, scale: 0.6 },
          { id: 'kissy-missy', x: 600, y: 575, scale: 0.6 },
          { id: 'mommy-long-legs', x: 910, y: 585, scale: 0.6 },
        ],
      });
    },
  },

  // 8. Prototype Showdown (The Prototype, Lily Lovebraids & Huggy Wuggy!)
  {
    baseId: 'prototype-showdown',
    name: 'Prototype Showdown',
    category: 'scenes',
    tabColor: '#FFC4BA',
    accentColor: '#EF3E4A',
    build: (variant) => {
      const isNM = variant === 'nightmare';
      return composeBigScene({
        baseId: 'prototype-showdown',
        name: 'Prototype Showdown',
        tabColor: '#FFC4BA',
        accentColor: '#EF3E4A',
        variant,
        backdropRegions: [
          // 3 Giant Factory Arches
          { id: 'arch_1', label: 'Left Factory Arch', path: 'M 60 800 L 60 280 A 160 160 0 0 1 380 280 L 380 800 Z', suggestedColor: isNM ? '#48356E' : '#DCE4F2', zIndex: 2 },
          { id: 'arch_2', label: 'Center Factory Arch', path: 'M 420 800 L 420 220 A 180 180 0 0 1 780 220 L 780 800 Z', suggestedColor: isNM ? '#692547' : '#FFE0DC', zIndex: 2 },
          { id: 'arch_3', label: 'Right Factory Arch', path: 'M 820 800 L 820 280 A 160 160 0 0 1 1140 280 L 1140 800 Z', suggestedColor: isNM ? '#48356E' : '#DCE4F2', zIndex: 2 },
          { id: 'poppy_star_l', label: 'Left Poppy Star', path: starPath(220, 170, 44, 20, 5), suggestedColor: '#EF3E4A', zIndex: 5 },
          { id: 'poppy_star_r', label: 'Right Poppy Star', path: starPath(980, 170, 44, 20, 5), suggestedColor: '#EF3E4A', zIndex: 5 },
          { id: 'floor', label: 'Factory Floor', path: 'M 20 790 L 1180 790 L 1180 885 L 20 885 Z', suggestedColor: isNM ? '#3D354A' : '#B5C0D4', zIndex: 6 },
        ],
        members: [
          { id: 'lily-lovebraids', x: 270, y: 600, scale: 0.56 },
          { id: 'prototype', x: 600, y: 555, scale: 0.66 },
          { id: 'huggy-wuggy', x: 935, y: 600, scale: 0.56 },
        ],
      });
    },
  },
];
