import type { CharacterCategory, CharacterPage, CharacterVariant, ColorRegion, LineDetail } from './types';
import { toNightmareShade } from './palette';

/* ============================================================
   CLEAN CLOSED SVG PATH GEOMETRY PRIMITIVES (1200x900 space)
   ============================================================ */

export function circlePath(cx: number, cy: number, r: number): string {
  return `M ${cx - r} ${cy} A ${r} ${r} 0 1 0 ${cx + r} ${cy} A ${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
}

export function ellipsePath(cx: number, cy: number, rx: number, ry: number): string {
  return `M ${cx - rx} ${cy} A ${rx} ${ry} 0 1 0 ${cx + rx} ${cy} A ${rx} ${ry} 0 1 0 ${cx - rx} ${cy} Z`;
}

export function roundRectPath(x: number, y: number, w: number, h: number, r: number): string {
  const cr = Math.min(r, w / 2, h / 2);
  return (
    `M ${x + cr} ${y} L ${x + w - cr} ${y} Q ${x + w} ${y} ${x + w} ${y + cr} ` +
    `L ${x + w} ${y + h - cr} Q ${x + w} ${y + h} ${x + w - cr} ${y + h} ` +
    `L ${x + cr} ${y + h} Q ${x} ${y + h} ${x} ${y + h - cr} ` +
    `L ${x} ${y + cr} Q ${x} ${y} ${x + cr} ${y} Z`
  );
}

export function starPath(cx: number, cy: number, outerR: number, innerR: number, points = 5): string {
  const coords: string[] = [];
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (Math.PI * i) / points - Math.PI / 2;
    const x = Math.round((cx + Math.cos(angle) * r) * 10) / 10;
    const y = Math.round((cy + Math.sin(angle) * r) * 10) / 10;
    coords.push(`${i === 0 ? 'M' : 'L'} ${x} ${y}`);
  }
  return `${coords.join(' ')} Z`;
}

export function heartPath(cx: number, cy: number, size: number): string {
  const top = cy - size * 0.25;
  const bottom = cy + size * 0.85;
  return (
    `M ${cx} ${bottom} ` +
    `C ${cx - size * 1.1} ${cy + size * 0.2} ${cx - size * 1.05} ${top - size * 0.55} ${cx} ${top} ` +
    `C ${cx + size * 1.05} ${top - size * 0.55} ${cx + size * 1.1} ${cy + size * 0.2} ${cx} ${bottom} Z`
  );
}

export function moonPath(cx: number, cy: number, r: number): string {
  return (
    `M ${cx + r * 0.35} ${cy - r * 0.92} ` +
    `A ${r} ${r} 0 1 0 ${cx + r * 0.35} ${cy + r * 0.92} ` +
    `A ${r * 0.72} ${r * 0.72} 0 1 1 ${cx + r * 0.35} ${cy - r * 0.92} Z`
  );
}

export function sunPath(cx: number, cy: number, r: number): string {
  return starPath(cx, cy, r * 1.24, r * 0.84, 10);
}

export function flowerPath(cx: number, cy: number, r: number): string {
  const parts: string[] = [];
  const petals = 6;
  for (let i = 0; i < petals; i++) {
    const a1 = (i * 2 * Math.PI) / petals;
    const aMid = ((i + 0.5) * 2 * Math.PI) / petals;
    const a2 = ((i + 1) * 2 * Math.PI) / petals;
    const x1 = cx + Math.cos(a1) * r * 0.55;
    const y1 = cy + Math.sin(a1) * r * 0.55;
    const xm = cx + Math.cos(aMid) * r * 1.3;
    const ym = cy + Math.sin(aMid) * r * 1.3;
    const x2 = cx + Math.cos(a2) * r * 0.55;
    const y2 = cy + Math.sin(a2) * r * 0.55;
    if (i === 0) parts.push(`M ${x1.toFixed(1)} ${y1.toFixed(1)}`);
    parts.push(`Q ${xm.toFixed(1)} ${ym.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`);
  }
  return `${parts.join(' ')} Z`;
}

export function lightningPath(cx: number, cy: number, s: number): string {
  return (
    `M ${cx + s * 0.2} ${cy - s} ` +
    `L ${cx - s * 0.55} ${cy + s * 0.08} ` +
    `L ${cx - s * 0.02} ${cy + s * 0.08} ` +
    `L ${cx - s * 0.25} ${cy + s} ` +
    `L ${cx + s * 0.58} ${cy - s * 0.12} ` +
    `L ${cx + s * 0.05} ${cy - s * 0.12} Z`
  );
}

export function applePath(cx: number, cy: number, s: number): string {
  return (
    `M ${cx} ${cy - s * 0.55} ` +
    `C ${cx - s * 0.95} ${cy - s * 0.95} ${cx - s * 1.05} ${cy + s * 0.7} ${cx} ${cy + s * 0.9} ` +
    `C ${cx + s * 1.05} ${cy + s * 0.7} ${cx + s * 0.95} ${cy - s * 0.95} ${cx} ${cy - s * 0.55} Z`
  );
}

export function lightbulbPath(cx: number, cy: number, s: number): string {
  return (
    `M ${cx - s * 0.36} ${cy + s * 0.45} ` +
    `C ${cx - s * 0.88} ${cy + s * 0.05} ${cx - s * 0.82} ${cy - s * 0.95} ${cx} ${cy - s * 0.95} ` +
    `C ${cx + s * 0.82} ${cy - s * 0.95} ${cx + s * 0.88} ${cy + s * 0.05} ${cx + s * 0.36} ${cy + s * 0.45} ` +
    `L ${cx + s * 0.32} ${cy + s * 0.92} L ${cx - s * 0.32} ${cy + s * 0.92} Z`
  );
}

export function skullPath(cx: number, cy: number, s: number): string {
  return (
    `M ${cx - s * 0.45} ${cy + s * 0.45} ` +
    `C ${cx - s * 0.95} ${cy + s * 0.15} ${cx - s * 0.9} ${cy - s * 0.95} ${cx} ${cy - s * 0.95} ` +
    `C ${cx + s * 0.9} ${cy - s * 0.95} ${cx + s * 0.95} ${cy + s * 0.15} ${cx + s * 0.45} ${cy + s * 0.45} ` +
    `L ${cx + s * 0.38} ${cy + s * 0.92} L ${cx - s * 0.38} ${cy + s * 0.92} Z`
  );
}

export function dropPath(cx: number, cy: number, s: number): string {
  return (
    `M ${cx} ${cy - s} ` +
    `C ${cx + s * 0.88} ${cy - s * 0.05} ${cx + s * 0.88} ${cy + s * 0.92} ${cx} ${cy + s * 0.92} ` +
    `C ${cx - s * 0.88} ${cy + s * 0.92} ${cx - s * 0.88} ${cy - s * 0.05} ${cx} ${cy - s} Z`
  );
}

export function flamePath(cx: number, cy: number, s: number): string {
  return (
    `M ${cx} ${cy - s * 1.05} ` +
    `C ${cx + s * 0.45} ${cy - s * 0.4} ${cx + s * 0.9} ${cy - s * 0.1} ${cx + s * 0.72} ${cy + s * 0.55} ` +
    `C ${cx + s * 0.55} ${cy + s * 0.98} ${cx - s * 0.55} ${cy + s * 0.98} ${cx - s * 0.72} ${cy + s * 0.55} ` +
    `C ${cx - s * 0.92} ${cy - s * 0.05} ${cx - s * 0.32} ${cy - s * 0.35} ${cx} ${cy - s * 1.05} Z`
  );
}

export function sharkToothPath(cx: number, cy: number, s: number): string {
  return (
    `M ${cx - s * 0.78} ${cy - s * 0.72} ` +
    `Q ${cx} ${cy - s * 0.95} ${cx + s * 0.78} ${cy - s * 0.72} ` +
    `Q ${cx + s * 0.55} ${cy + s * 0.2} ${cx} ${cy + s * 0.98} ` +
    `Q ${cx - s * 0.55} ${cy + s * 0.2} ${cx - s * 0.78} ${cy - s * 0.72} Z`
  );
}

export function cloudPath(cx: number, cy: number, scale = 1): string {
  const s = scale;
  return (
    `M ${cx - 88 * s} ${cy + 26 * s} ` +
    `C ${cx - 118 * s} ${cy + 26 * s} ${cx - 122 * s} ${cy - 22 * s} ${cx - 82 * s} ${cy - 28 * s} ` +
    `C ${cx - 72 * s} ${cy - 68 * s} ${cx - 16 * s} ${cy - 76 * s} ${cx + 8 * s} ${cy - 44 * s} ` +
    `C ${cx + 38 * s} ${cy - 72 * s} ${cx + 96 * s} ${cy - 52 * s} ${cx + 92 * s} ${cy - 14 * s} ` +
    `C ${cx + 124 * s} ${cy - 6 * s} ${cx + 122 * s} ${cy + 26 * s} ${cx + 84 * s} ${cy + 26 * s} Z`
  );
}

export function wispPath(cx: number, cy: number, flip = 1): string {
  const f = flip;
  return (
    `M ${cx} ${cy + 70} ` +
    `C ${cx - 42 * f} ${cy + 36} ${cx + 46 * f} ${cy - 4} ${cx + 8 * f} ${cy - 68} ` +
    `C ${cx + 58 * f} ${cy - 24} ${cx + 8 * f} ${cy + 22} ${cx + 36 * f} ${cy + 58} ` +
    `Q ${cx + 16 * f} ${cy + 78} ${cx} ${cy + 70} Z`
  );
}

export function rainbowBandPath(cx: number, cy: number, outerR: number, innerR: number): string {
  return (
    `M ${cx - outerR} ${cy} ` +
    `A ${outerR} ${outerR} 0 0 1 ${cx + outerR} ${cy} ` +
    `L ${cx + innerR} ${cy} ` +
    `A ${innerR} ${innerR} 0 0 0 ${cx - innerR} ${cy} Z`
  );
}

export function bowPath(cx: number, cy: number, size: number): string {
  return (
    `M ${cx} ${cy} ` +
    `C ${cx - size * 0.4} ${cy - size * 0.85} ${cx - size * 1.45} ${cy - size * 0.75} ${cx - size * 1.25} ${cy} ` +
    `C ${cx - size * 1.45} ${cy + size * 0.75} ${cx - size * 0.4} ${cy + size * 0.85} ${cx} ${cy} ` +
    `C ${cx + size * 0.4} ${cy - size * 0.85} ${cx + size * 1.45} ${cy - size * 0.75} ${cx + size * 1.25} ${cy} ` +
    `C ${cx + size * 1.45} ${cy + size * 0.75} ${cx + size * 0.4} ${cy + size * 0.85} ${cx} ${cy} Z`
  );
}

export type PendantType =
  | 'sun'
  | 'moon'
  | 'flower'
  | 'lightning'
  | 'heart'
  | 'lightbulb'
  | 'apple'
  | 'star'
  | 'skull'
  | 'warning'
  | 'drop'
  | 'compass'
  | 'flame'
  | 'halfmoon'
  | 'tincan'
  | 'sharktooth';

export function buildPendant(
  type: PendantType,
  cx: number,
  cy: number,
  color: string,
  zIndex: number
): { regions: ColorRegion[]; details: LineDetail[] } {
  const details: LineDetail[] = [];
  let path = circlePath(cx, cy, 38);

  switch (type) {
    case 'sun':
      path = sunPath(cx, cy, 38);
      details.push({ path: circlePath(cx, cy, 24), strokeWidth: 5, stroke: '#231B26' });
      break;
    case 'moon':
    case 'halfmoon':
      path = moonPath(cx, cy, 38);
      break;
    case 'flower':
      path = flowerPath(cx, cy, 36);
      details.push({ path: circlePath(cx, cy, 13), strokeWidth: 5, fill: '#FFD426', stroke: '#231B26' });
      break;
    case 'lightning':
      path = lightningPath(cx, cy, 42);
      break;
    case 'heart':
      path = heartPath(cx, cy, 38);
      break;
    case 'lightbulb':
      path = lightbulbPath(cx, cy, 40);
      details.push({
        path: `M ${cx - 12} ${cy + 20} L ${cx + 12} ${cy + 20} M ${cx} ${cy - 14} L ${cx} ${cy + 8}`,
        strokeWidth: 5,
        stroke: '#231B26',
      });
      break;
    case 'apple':
      path = applePath(cx, cy, 38);
      details.push({
        path: `M ${cx} ${cy - 22} Q ${cx + 6} ${cy - 40} ${cx + 16} ${cy - 42}`,
        strokeWidth: 5,
        stroke: '#231B26',
      });
      break;
    case 'star':
      path = starPath(cx, cy, 42, 19, 5);
      break;
    case 'skull':
      path = skullPath(cx, cy, 38);
      details.push(
        { path: circlePath(cx - 13, cy - 4, 7), fill: '#231B26' },
        { path: circlePath(cx + 13, cy - 4, 7), fill: '#231B26' },
        { path: `M ${cx - 8} ${cy + 22} L ${cx - 8} ${cy + 34} M ${cx + 8} ${cy + 22} L ${cx + 8} ${cy + 34}`, strokeWidth: 4.5, stroke: '#231B26' }
      );
      break;
    case 'warning':
      path = `M ${cx} ${cy - 40} L ${cx + 40} ${cy + 32} L ${cx - 40} ${cy + 32} Z`;
      details.push(
        { path: `M ${cx} ${cy - 16} L ${cx} ${cy + 8}`, strokeWidth: 6, stroke: '#231B26' },
        { path: circlePath(cx, cy + 20, 4), fill: '#231B26' }
      );
      break;
    case 'drop':
      path = dropPath(cx, cy, 38);
      break;
    case 'compass':
      path = circlePath(cx, cy, 38);
      details.push({ path: starPath(cx, cy, 28, 9, 4), strokeWidth: 4.5, fill: '#FFD426', stroke: '#231B26' });
      break;
    case 'flame':
      path = flamePath(cx, cy, 40);
      break;
    case 'tincan':
      path = roundRectPath(cx - 28, cy - 34, 56, 68, 12);
      details.push(
        { path: ellipsePath(cx, cy - 26, 26, 8), strokeWidth: 4.5, stroke: '#231B26' },
        { path: `M ${cx - 20} ${cy} L ${cx + 20} ${cy} M ${cx - 20} ${cy + 14} L ${cx + 20} ${cy + 14}`, strokeWidth: 4, stroke: '#231B26' }
      );
      break;
    case 'sharktooth':
      path = sharkToothPath(cx, cy, 38);
      break;
  }

  return {
    regions: [
      {
        id: 'pendant',
        label: 'Belly Pendant',
        path,
        suggestedColor: color,
        zIndex,
        strokeWidth: 7,
      },
    ],
    details,
  };
}

/* ============================================================
   SMILING / NIGHTMARE CRITTER ARCHETYPE BUILDER
   Produces crisp, expressive, unmistakable plush critters
   with both Cartoon & Nightmare variants!
   ============================================================ */

export interface CritterSpec {
  baseId: string;
  name: string;
  category: CharacterCategory;
  tabColor: string;
  accentColor: string;
  bodyColor: string;
  bellyColor: string;
  earInnerColor: string;
  pawColor: string;
  pendantType: PendantType;
  pendantColor: string;
  /** Species silhouette features */
  earStyle:
    | 'floppy-dog'
    | 'pointy-cat'
    | 'unicorn'
    | 'tall-bunny'
    | 'round-bear'
    | 'big-elephant'
    | 'pig'
    | 'chick-tuft'
    | 'sheep-wool'
    | 'frog'
    | 'bat'
    | 'gator'
    | 'dragon'
    | 'raven'
    | 'rat'
    | 'shark';
  tailStyle?: 'wag' | 'curled-cat' | 'mane-tail' | 'fluffy' | 'curly-pig' | 'gator' | 'dragon' | 'rat' | 'shark' | 'none';
  hasWings?: 'chick' | 'bat' | 'dragon' | 'raven' | 'none';
  snoutStyle?: 'dog' | 'cat' | 'pig' | 'elephant' | 'beak' | 'gator' | 'shark' | 'none';
  defaultEdgy?: boolean; // True for Nightmare Critters base cast
}

export function buildCritterCharacter(spec: CritterSpec, variant: CharacterVariant): CharacterPage {
  const isNM = variant === 'nightmare';
  const bodyColor = isNM ? toNightmareShade(spec.bodyColor) : spec.bodyColor;
  const bellyColor = isNM ? toNightmareShade(spec.bellyColor) : spec.bellyColor;
  const earInner = isNM ? toNightmareShade(spec.earInnerColor) : spec.earInnerColor;
  const pawColor = isNM ? toNightmareShade(spec.pawColor) : spec.pawColor;
  const pendantColor = spec.pendantColor;

  const regions: ColorRegion[] = [];
  const details: LineDetail[] = [];

  // 1. Gentle solo background scene props (zIndex 1-3)
  if (isNM) {
    regions.push(
      {
        id: 'bg_wisp_left',
        label: 'Left Mist',
        path: wispPath(190, 320, 1),
        suggestedColor: '#944BF0',
        zIndex: 1,
        isSceneProp: true,
      },
      {
        id: 'bg_wisp_right',
        label: 'Right Mist',
        path: wispPath(1010, 310, -1),
        suggestedColor: '#EF3E4A',
        zIndex: 1,
        isSceneProp: true,
      },
      {
        id: 'bg_moon',
        label: 'Night Moon',
        path: moonPath(195, 145, 58),
        suggestedColor: '#FFD426',
        zIndex: 2,
        isSceneProp: true,
      },
      {
        id: 'bg_star_1',
        label: 'Star',
        path: starPath(1015, 150, 36, 16, 5),
        suggestedColor: '#FFD426',
        zIndex: 2,
        isSceneProp: true,
      }
    );
  } else {
    regions.push(
      {
        id: 'bg_cloud_left',
        label: 'Left Cloud',
        path: cloudPath(195, 165, 0.85),
        suggestedColor: '#D8F2FF',
        zIndex: 1,
        isSceneProp: true,
      },
      {
        id: 'bg_cloud_right',
        label: 'Right Cloud',
        path: cloudPath(1005, 175, 0.8),
        suggestedColor: '#D8F2FF',
        zIndex: 1,
        isSceneProp: true,
      },
      {
        id: 'bg_ground',
        label: 'Meadow Hill',
        path: 'M 40 860 Q 600 720 1160 860 L 1160 895 L 40 895 Z',
        suggestedColor: '#B8F09C',
        zIndex: 1,
        isSceneProp: true,
      }
    );
  }

  // 2. Tail & Wings behind torso (zIndex 5-7)
  if (spec.tailStyle === 'wag') {
    regions.push({
      id: 'tail',
      label: 'Tail',
      path: 'M 710 615 C 795 595 845 535 815 480 C 788 515 760 545 710 568 Z',
      suggestedColor: bodyColor,
      zIndex: 5,
    });
  } else if (spec.tailStyle === 'curled-cat') {
    regions.push({
      id: 'tail',
      label: 'Long Curled Tail',
      path: 'M 712 630 C 835 645 920 555 885 450 C 865 390 800 398 815 445 C 835 455 855 495 825 545 C 795 588 748 592 710 582 Z',
      suggestedColor: bodyColor,
      zIndex: 5,
    });
  } else if (spec.tailStyle === 'mane-tail') {
    regions.push({
      id: 'tail',
      label: 'Unicorn Tail',
      path: 'M 715 620 C 810 610 865 545 845 485 C 820 508 798 518 775 508 C 795 552 762 575 712 580 Z',
      suggestedColor: earInner,
      zIndex: 5,
    });
  } else if (spec.tailStyle === 'fluffy') {
    regions.push({
      id: 'tail',
      label: 'Fluffy Tail',
      path: circlePath(765, 620, 48),
      suggestedColor: bellyColor,
      zIndex: 5,
    });
  } else if (spec.tailStyle === 'curly-pig') {
    regions.push({
      id: 'tail',
      label: 'Curly Tail',
      path: 'M 712 618 C 780 615 805 560 770 540 C 742 528 730 562 758 574 C 775 580 765 598 712 595 Z',
      suggestedColor: bodyColor,
      zIndex: 5,
    });
  } else if (spec.tailStyle === 'gator' || spec.tailStyle === 'dragon') {
    regions.push({
      id: 'tail',
      label: 'Spiky Tail',
      path: 'M 705 645 C 815 660 885 615 905 545 L 855 572 L 842 542 L 802 584 L 710 588 Z',
      suggestedColor: bodyColor,
      zIndex: 5,
    });
  } else if (spec.tailStyle === 'rat') {
    regions.push({
      id: 'tail',
      label: 'Rat Tail',
      path: 'M 710 635 C 825 655 905 590 892 522 C 878 515 864 532 866 552 C 862 596 798 614 712 602 Z',
      suggestedColor: earInner,
      zIndex: 5,
    });
  } else if (spec.tailStyle === 'shark') {
    regions.push({
      id: 'tail',
      label: 'Shark Fin Tail',
      path: 'M 708 625 C 782 622 832 595 855 568 L 912 492 L 876 588 L 916 655 L 835 636 L 708 648 Z',
      suggestedColor: bodyColor,
      zIndex: 5,
    });
  }

  if (spec.hasWings === 'bat' || spec.hasWings === 'dragon') {
    regions.push(
      {
        id: 'wing_left',
        label: 'Left Wing',
        path: 'M 470 500 C 370 430 270 455 245 555 Q 305 535 335 580 Q 385 550 420 595 L 478 555 Z',
        suggestedColor: earInner,
        zIndex: 6,
      },
      {
        id: 'wing_right',
        label: 'Right Wing',
        path: 'M 730 500 C 830 430 930 455 955 555 Q 895 535 865 580 Q 815 550 780 595 L 722 555 Z',
        suggestedColor: earInner,
        zIndex: 6,
      }
    );
  } else if (spec.hasWings === 'chick' || spec.hasWings === 'raven') {
    regions.push(
      {
        id: 'wing_left',
        label: 'Left Wing',
        path: 'M 472 510 C 365 485 315 545 352 608 C 392 620 435 615 478 575 Z',
        suggestedColor: bodyColor,
        zIndex: 6,
      },
      {
        id: 'wing_right',
        label: 'Right Wing',
        path: 'M 728 510 C 835 485 885 545 848 608 C 808 620 765 615 722 575 Z',
        suggestedColor: bodyColor,
        zIndex: 6,
      }
    );
  }

  // 3. Arms & Legs (zIndex 8-10)
  const armLeftPath = isNM
    ? 'M 478 505 C 392 492 335 525 322 575 L 352 578 L 336 608 L 372 595 L 368 622 L 408 594 C 445 584 475 568 485 555 Z'
    : 'M 480 505 C 395 498 340 538 352 586 C 362 622 418 614 484 568 Z';
  const armRightPath = isNM
    ? 'M 722 505 C 808 492 865 525 878 575 L 848 578 L 864 608 L 828 595 L 832 622 L 792 594 C 755 584 725 568 715 555 Z'
    : 'M 720 505 C 805 498 860 538 848 586 C 838 622 782 614 716 568 Z';

  if (spec.hasWings !== 'chick' && spec.hasWings !== 'raven') {
    regions.push(
      { id: 'arm_left', label: 'Left Arm', path: armLeftPath, suggestedColor: bodyColor, zIndex: 8 },
      { id: 'arm_right', label: 'Right Arm', path: armRightPath, suggestedColor: bodyColor, zIndex: 8 }
    );
  }

  // Legs + Paws
  regions.push(
    {
      id: 'leg_left',
      label: 'Left Foot',
      path: ellipsePath(488, 765, 68, 52),
      suggestedColor: pawColor,
      zIndex: 11,
    },
    {
      id: 'leg_right',
      label: 'Right Foot',
      path: ellipsePath(712, 765, 68, 52),
      suggestedColor: pawColor,
      zIndex: 11,
    }
  );

  // Cute paw toe pads
  details.push(
    { path: circlePath(462, 755, 11), strokeWidth: 4.5, stroke: '#231B26' },
    { path: circlePath(488, 748, 12), strokeWidth: 4.5, stroke: '#231B26' },
    { path: circlePath(514, 755, 11), strokeWidth: 4.5, stroke: '#231B26' },
    { path: circlePath(686, 755, 11), strokeWidth: 4.5, stroke: '#231B26' },
    { path: circlePath(712, 748, 12), strokeWidth: 4.5, stroke: '#231B26' },
    { path: circlePath(738, 755, 11), strokeWidth: 4.5, stroke: '#231B26' }
  );

  // 4. Torso + Belly Patch + Zipper + Canonical Pendant (zIndex 9, 10, 14)
  regions.push(
    {
      id: 'torso',
      label: 'Body',
      path: 'M 504 476 C 454 522 448 720 512 765 L 688 765 C 752 720 746 522 696 476 Z',
      suggestedColor: bodyColor,
      zIndex: 9,
    },
    {
      id: 'belly',
      label: 'Belly',
      path: ellipsePath(600, 622, 92, 108),
      suggestedColor: bellyColor,
      zIndex: 10,
    }
  );

  // Plush zipper line cleanly split above & below the belly pendant
  details.push({
    path: 'M 600 508 L 600 550 M 600 642 L 600 726',
    strokeWidth: 5,
    stroke: '#231B26',
    dash: [8, 8],
  });

  // Canonical belly pendant sitting proudly on top of belly
  const pendant = buildPendant(spec.pendantType, 600, 595, pendantColor, 14);
  regions.push(...pendant.regions);
  details.push(...pendant.details);

  // 5. Ears / Horns / Head Crest (zIndex 12-13)
  switch (spec.earStyle) {
    case 'floppy-dog':
      regions.push(
        {
          id: 'ear_left',
          label: 'Left Floppy Ear',
          path: 'M 442 215 C 335 170 250 285 288 398 C 315 462 405 448 436 375 Z',
          suggestedColor: pawColor,
          zIndex: 12,
        },
        {
          id: 'ear_right',
          label: 'Right Floppy Ear',
          path: 'M 758 215 C 865 170 950 285 912 398 C 885 462 795 448 764 375 Z',
          suggestedColor: pawColor,
          zIndex: 12,
        }
      );
      break;
    case 'pointy-cat':
      regions.push(
        {
          id: 'ear_left',
          label: 'Left Ear',
          path: 'M 426 260 L 385 95 L 542 185 Z',
          suggestedColor: bodyColor,
          zIndex: 12,
        },
        {
          id: 'ear_right',
          label: 'Right Ear',
          path: 'M 774 260 L 815 95 L 658 185 Z',
          suggestedColor: bodyColor,
          zIndex: 12,
        },
        {
          id: 'ear_inner_left',
          label: 'Left Inner Ear',
          path: 'M 440 240 L 415 140 L 516 196 Z',
          suggestedColor: earInner,
          zIndex: 13,
        },
        {
          id: 'ear_inner_right',
          label: 'Right Inner Ear',
          path: 'M 760 240 L 785 140 L 684 196 Z',
          suggestedColor: earInner,
          zIndex: 13,
        }
      );
      break;
    case 'unicorn':
      regions.push(
        {
          id: 'ear_left',
          label: 'Left Ear',
          path: 'M 442 232 L 412 118 L 518 182 Z',
          suggestedColor: bodyColor,
          zIndex: 12,
        },
        {
          id: 'ear_right',
          label: 'Right Ear',
          path: 'M 758 232 L 788 118 L 682 182 Z',
          suggestedColor: bodyColor,
          zIndex: 12,
        },
        {
          id: 'horn',
          label: 'Unicorn Horn',
          path: 'M 556 178 L 600 52 L 644 178 Z',
          suggestedColor: '#FFD426',
          zIndex: 17,
        },
        {
          id: 'mane',
          label: 'Fluffy Mane',
          path: 'M 518 175 C 548 125 652 125 682 175 C 655 215 628 212 600 222 C 572 212 545 215 518 175 Z',
          suggestedColor: earInner,
          zIndex: 18,
        }
      );
      details.push({
        path: 'M 572 135 L 628 148 M 582 102 L 618 112',
        strokeWidth: 5,
        stroke: '#231B26',
      });
      break;
    case 'tall-bunny':
      regions.push(
        {
          id: 'ear_left',
          label: 'Left Bunny Ear',
          path: 'M 476 205 C 405 110 422 45 482 48 C 542 52 558 125 538 205 Z',
          suggestedColor: bodyColor,
          zIndex: 12,
        },
        {
          id: 'ear_right',
          label: 'Right Bunny Ear',
          path: 'M 724 205 C 795 110 778 45 718 48 C 658 52 642 125 662 205 Z',
          suggestedColor: bodyColor,
          zIndex: 12,
        },
        {
          id: 'ear_inner_left',
          label: 'Left Inner Ear',
          path: 'M 490 192 C 446 125 456 80 486 82 C 518 84 524 128 516 192 Z',
          suggestedColor: earInner,
          zIndex: 13,
        },
        {
          id: 'ear_inner_right',
          label: 'Right Inner Ear',
          path: 'M 710 192 C 754 125 744 80 714 82 C 682 84 676 128 684 192 Z',
          suggestedColor: earInner,
          zIndex: 13,
        }
      );
      break;
    case 'round-bear':
      regions.push(
        { id: 'ear_left', label: 'Left Bear Ear', path: circlePath(440, 185, 68), suggestedColor: bodyColor, zIndex: 12 },
        { id: 'ear_right', label: 'Right Bear Ear', path: circlePath(760, 185, 68), suggestedColor: bodyColor, zIndex: 12 },
        { id: 'ear_inner_left', label: 'Left Inner Ear', path: circlePath(440, 185, 38), suggestedColor: earInner, zIndex: 13 },
        { id: 'ear_inner_right', label: 'Right Inner Ear', path: circlePath(760, 185, 38), suggestedColor: earInner, zIndex: 13 }
      );
      break;
    case 'big-elephant':
      regions.push(
        {
          id: 'ear_left',
          label: 'Left Elephant Ear',
          path: 'M 430 220 C 265 145 205 295 270 408 C 315 478 415 445 440 375 Z',
          suggestedColor: bodyColor,
          zIndex: 12,
        },
        {
          id: 'ear_right',
          label: 'Right Elephant Ear',
          path: 'M 770 220 C 935 145 995 295 930 408 C 885 478 785 445 760 375 Z',
          suggestedColor: bodyColor,
          zIndex: 12,
        },
        {
          id: 'ear_inner_left',
          label: 'Left Inner Ear',
          path: 'M 412 248 C 312 204 275 304 316 376 C 344 418 402 400 420 356 Z',
          suggestedColor: earInner,
          zIndex: 13,
        },
        {
          id: 'ear_inner_right',
          label: 'Right Inner Ear',
          path: 'M 788 248 C 888 204 925 304 884 376 C 856 418 798 400 780 356 Z',
          suggestedColor: earInner,
          zIndex: 13,
        }
      );
      break;
    case 'pig':
      regions.push(
        {
          id: 'ear_left',
          label: 'Left Pig Ear',
          path: 'M 432 240 C 378 145 415 108 508 168 Z',
          suggestedColor: bodyColor,
          zIndex: 12,
        },
        {
          id: 'ear_right',
          label: 'Right Pig Ear',
          path: 'M 768 240 C 822 145 785 108 692 168 Z',
          suggestedColor: bodyColor,
          zIndex: 12,
        },
        {
          id: 'ear_inner_left',
          label: 'Left Inner Ear',
          path: 'M 442 222 C 408 162 432 140 488 176 Z',
          suggestedColor: earInner,
          zIndex: 13,
        },
        {
          id: 'ear_inner_right',
          label: 'Right Inner Ear',
          path: 'M 758 222 C 792 162 768 140 712 176 Z',
          suggestedColor: earInner,
          zIndex: 13,
        }
      );
      break;
    case 'chick-tuft':
      regions.push({
        id: 'head_tuft',
        label: 'Feather Tuft',
        path: 'M 548 185 C 535 112 588 98 600 142 C 618 82 678 112 652 185 Z',
        suggestedColor: pawColor,
        zIndex: 17,
      });
      break;
    case 'sheep-wool':
      regions.push(
        {
          id: 'ear_left',
          label: 'Left Sheep Ear',
          path: 'M 435 268 C 350 240 322 308 365 348 C 398 370 432 342 442 315 Z',
          suggestedColor: earInner,
          zIndex: 12,
        },
        {
          id: 'ear_right',
          label: 'Right Sheep Ear',
          path: 'M 765 268 C 850 240 878 308 835 348 C 802 370 768 342 758 315 Z',
          suggestedColor: earInner,
          zIndex: 12,
        },
        {
          id: 'wool_crown',
          label: 'Fluffy Wool',
          path: cloudPath(600, 175, 1.35),
          suggestedColor: '#FFFFFF',
          zIndex: 18,
        }
      );
      break;
    case 'frog':
      regions.push(
        { id: 'eye_bump_l', label: 'Left Eye Bump', path: circlePath(512, 182, 62), suggestedColor: bodyColor, zIndex: 12 },
        { id: 'eye_bump_r', label: 'Right Eye Bump', path: circlePath(688, 182, 62), suggestedColor: bodyColor, zIndex: 12 }
      );
      break;
    case 'bat':
      regions.push(
        {
          id: 'ear_left',
          label: 'Left Bat Ear',
          path: 'M 430 250 L 368 82 L 535 178 Z',
          suggestedColor: bodyColor,
          zIndex: 12,
        },
        {
          id: 'ear_right',
          label: 'Right Bat Ear',
          path: 'M 770 250 L 832 82 L 665 178 Z',
          suggestedColor: bodyColor,
          zIndex: 12,
        },
        {
          id: 'ear_inner_left',
          label: 'Left Inner Ear',
          path: 'M 442 232 L 402 128 L 512 192 Z',
          suggestedColor: earInner,
          zIndex: 13,
        },
        {
          id: 'ear_inner_right',
          label: 'Right Inner Ear',
          path: 'M 758 232 L 798 128 L 688 192 Z',
          suggestedColor: earInner,
          zIndex: 13,
        }
      );
      break;
    case 'gator':
      regions.push(
        { id: 'ridge_1', label: 'Gator Crest', path: 'M 545 178 L 570 112 L 598 168 L 626 112 L 655 178 Z', suggestedColor: earInner, zIndex: 12 }
      );
      break;
    case 'dragon':
      regions.push(
        { id: 'horn_left', label: 'Left Dragon Horn', path: 'M 472 198 C 435 128 455 78 518 118 L 528 188 Z', suggestedColor: '#FFD426', zIndex: 12 },
        { id: 'horn_right', label: 'Right Dragon Horn', path: 'M 728 198 C 765 128 745 78 682 118 L 672 188 Z', suggestedColor: '#FFD426', zIndex: 12 }
      );
      break;
    case 'raven':
      regions.push({
        id: 'head_feathers',
        label: 'Raven Feathers',
        path: 'M 538 182 L 515 112 L 575 148 L 605 92 L 635 148 L 685 116 L 662 182 Z',
        suggestedColor: earInner,
        zIndex: 12,
      });
      break;
    case 'rat':
      regions.push(
        { id: 'ear_left', label: 'Left Rat Ear', path: circlePath(432, 188, 76), suggestedColor: bodyColor, zIndex: 12 },
        { id: 'ear_right', label: 'Right Rat Ear', path: circlePath(768, 188, 76), suggestedColor: bodyColor, zIndex: 12 },
        { id: 'ear_inner_left', label: 'Left Inner Ear', path: circlePath(432, 188, 46), suggestedColor: earInner, zIndex: 13 },
        { id: 'ear_inner_right', label: 'Right Inner Ear', path: circlePath(768, 188, 46), suggestedColor: earInner, zIndex: 13 }
      );
      break;
    case 'shark':
      regions.push({
        id: 'dorsal_fin',
        label: 'Shark Fin',
        path: 'M 552 182 C 562 92 612 62 652 72 C 625 118 632 152 648 182 Z',
        suggestedColor: bodyColor,
        zIndex: 12,
      });
      break;
  }

  // 6. Head Silhouette (zIndex 15) — spiky cheek tufts in Nightmare Mode!
  const headPath = isNM
    ? 'M 424 315 L 382 292 L 420 264 C 425 198 505 162 600 162 C 695 162 775 198 780 264 L 818 292 L 776 315 C 792 398 712 486 600 486 C 488 486 408 398 424 315 Z'
    : 'M 424 322 C 424 218 500 164 600 164 C 700 164 776 218 776 322 C 776 420 698 484 600 484 C 502 484 424 420 424 322 Z';

  regions.push({
    id: 'head',
    label: 'Head',
    path: headPath,
    suggestedColor: bodyColor,
    zIndex: 15,
  });

  // Lower muzzle / cheeks patch for extra colorable fun (zIndex 16)
  if (spec.snoutStyle === 'pig') {
    regions.push({
      id: 'snout',
      label: 'Piggy Snout',
      path: ellipsePath(600, 326, 56, 36),
      suggestedColor: earInner,
      zIndex: 19,
    });
    details.push(
      { path: ellipsePath(582, 326, 9, 13), fill: '#231B26' },
      { path: ellipsePath(618, 326, 9, 13), fill: '#231B26' }
    );
  } else if (spec.snoutStyle === 'elephant') {
    regions.push({
      id: 'trunk',
      label: 'Elephant Trunk',
      path: 'M 564 310 C 562 375 566 430 612 444 C 650 452 668 418 642 398 C 618 408 612 376 626 310 Z',
      suggestedColor: bodyColor,
      zIndex: 20,
    });
  } else if (spec.snoutStyle === 'beak') {
    regions.push({
      id: 'beak',
      label: 'Beak',
      path: 'M 552 315 Q 600 282 648 315 L 600 364 Z',
      suggestedColor: '#FF8A1A',
      zIndex: 19,
    });
  } else {
    regions.push({
      id: 'muzzle',
      label: 'Cheeks',
      path: 'M 462 356 C 462 308 525 292 600 292 C 675 292 738 308 738 356 C 738 424 676 468 600 468 C 524 468 462 424 462 356 Z',
      suggestedColor: bellyColor,
      zIndex: 16,
    });
  }

  // 7. Iconic Wide Smiling Critters Grin + Eyes (Cartoon vs Nightmare!)
  const mouthOuter = 'M 476 346 Q 600 398 724 346 C 722 448 666 472 600 472 C 534 472 478 448 476 346 Z';
  details.push({ path: mouthOuter, fill: '#1A1220', stroke: '#231B26', strokeWidth: 7 });

  if (isNM || spec.defaultEdgy) {
    // Dramatic Cartoon Monster Jagged Teeth!
    const upperTeeth =
      'M 490 356 L 516 394 L 542 368 L 570 404 L 600 374 L 630 404 L 658 368 L 684 394 L 710 356 Q 600 394 490 356 Z';
    details.push({ path: upperTeeth, fill: '#FFFFFF', stroke: '#231B26', strokeWidth: 5 });
    if (isNM) {
      const lowerTeeth =
        'M 526 446 L 548 416 L 574 452 L 600 418 L 626 452 L 652 416 L 674 446 Q 600 468 526 446 Z';
      details.push({ path: lowerTeeth, fill: '#FFFFFF', stroke: '#231B26', strokeWidth: 4.5 });
    }
  } else {
    // Cheerful pink smiling tongue
    details.push({
      path: 'M 552 444 Q 600 412 648 444 Q 600 466 552 444 Z',
      fill: '#FF6B9C',
      stroke: '#231B26',
      strokeWidth: 4,
    });
  }

  // Cute Nose (for non-pig, non-beak, non-elephant)
  if (!spec.snoutStyle || spec.snoutStyle === 'dog' || spec.snoutStyle === 'cat' || spec.snoutStyle === 'gator' || spec.snoutStyle === 'shark') {
    details.push({
      path: 'M 578 320 Q 600 304 622 320 Q 600 344 578 320 Z',
      fill: '#231B26',
    });
  }

  // Expressive Eyes (Iconic Smiling Critters black eyes w/ white pupils, OR glowing ringed monster eyes in Nightmare Mode!)
  const eyeY = spec.earStyle === 'frog' ? 205 : 272;
  const eyeLX = spec.earStyle === 'frog' ? 512 : 532;
  const eyeRX = spec.earStyle === 'frog' ? 688 : 668;

  if (isNM) {
    // Fierce glowing ringed monster eyes + furrowed brows + plush stitch marks
    details.push(
      { path: ellipsePath(eyeLX, eyeY, 34, 42), fill: '#1A1220', stroke: '#231B26', strokeWidth: 6 },
      { path: ellipsePath(eyeRX, eyeY, 34, 42), fill: '#1A1220', stroke: '#231B26', strokeWidth: 6 },
      { path: circlePath(eyeLX, eyeY, 17), fill: '#FF5CF4' },
      { path: circlePath(eyeRX, eyeY, 17), fill: '#FF5CF4' },
      { path: circlePath(eyeLX, eyeY, 8), fill: '#FFFFFF' },
      { path: circlePath(eyeRX, eyeY, 8), fill: '#FFFFFF' },
      // Furrowed monster brows
      { path: `M ${eyeLX - 38} ${eyeY - 46} L ${eyeLX + 34} ${eyeY - 26}`, strokeWidth: 9, stroke: '#231B26' },
      { path: `M ${eyeRX + 38} ${eyeY - 46} L ${eyeRX - 34} ${eyeY - 26}`, strokeWidth: 9, stroke: '#231B26' },
      // Plush stitch lines on cheek & torso
      { path: 'M 454 395 L 486 418 M 468 394 L 460 414 M 480 402 L 472 422', strokeWidth: 4.5, stroke: '#231B26' },
      { path: 'M 702 668 L 732 694 M 714 668 L 708 686 M 724 676 L 718 694', strokeWidth: 4.5, stroke: '#231B26' }
    );
  } else {
    // Iconic Smiling Critters big dark eyes with bright sparkling white pupils
    details.push(
      { path: ellipsePath(eyeLX, eyeY, 32, 40), fill: '#1A1220' },
      { path: ellipsePath(eyeRX, eyeY, 32, 40), fill: '#1A1220' },
      { path: ellipsePath(eyeLX + 4, eyeY - 4, 13, 18), fill: '#FFFFFF' },
      { path: ellipsePath(eyeRX - 4, eyeY - 4, 13, 18), fill: '#FFFFFF' }
    );
    if (spec.defaultEdgy) {
      details.push(
        { path: `M ${eyeLX - 34} ${eyeY - 42} L ${eyeLX + 28} ${eyeY - 26}`, strokeWidth: 7, stroke: '#231B26' },
        { path: `M ${eyeRX + 34} ${eyeY - 42} L ${eyeRX - 28} ${eyeY - 26}`, strokeWidth: 7, stroke: '#231B26' }
      );
    } else {
      // Friendly arched eyebrows
      details.push(
        { path: `M ${eyeLX - 24} ${eyeY - 52} Q ${eyeLX} ${eyeY - 64} ${eyeLX + 24} ${eyeY - 50}`, strokeWidth: 6, stroke: '#231B26' },
        { path: `M ${eyeRX - 24} ${eyeY - 50} Q ${eyeRX} ${eyeY - 64} ${eyeRX + 24} ${eyeY - 52}`, strokeWidth: 6, stroke: '#231B26' }
      );
    }
  }

  return {
    id: `${spec.baseId}-${variant}`,
    baseId: spec.baseId,
    name: isNM ? `Nightmare ${spec.name}` : spec.name,
    category: spec.category,
    variant,
    tabColor: spec.tabColor,
    accentColor: spec.accentColor,
    guideBackdrop: isNM ? '#EDE3FF' : '#FFFDF7',
    regions,
    details,
  };
}
