import type { ColorRegion, LineDetail } from './types';

const CMD_REGEX = /[a-zA-Z]|[-+]?(?:\d*\.\d+|\d+\.?)(?:[eE][-+]?\d+)?/g;

const PARAM_COUNTS: Record<string, number> = {
  M: 2,
  L: 2,
  T: 2,
  H: 1,
  V: 1,
  C: 6,
  S: 4,
  Q: 4,
  A: 7,
  Z: 0,
};

function fmt(n: number): string {
  return Number.isInteger(n) ? String(n) : Number(n.toFixed(2)).toString();
}

/**
 * Transforms an SVG path string by uniform scale + translation:
 *   x' = x * scale + dx
 *   y' = y * scale + dy
 * Handles M, L, H, V, C, S, Q, T, A, Z (absolute and relative commands).
 */
export function transformSvgPath(d: string, dx: number, dy: number, scale = 1): string {
  const tokens = d.match(CMD_REGEX);
  if (!tokens) return d;

  const out: string[] = [];
  let i = 0;
  let currentCmd = '';

  const tx = (x: number): string => fmt(x * scale + dx);
  const ty = (y: number): string => fmt(y * scale + dy);
  const ts = (v: number): string => fmt(v * scale);

  while (i < tokens.length) {
    const token = tokens[i];
    if (/^[a-zA-Z]$/.test(token)) {
      currentCmd = token;
      i += 1;
      if (currentCmd.toUpperCase() === 'Z') {
        out.push(currentCmd);
        continue;
      }
    }

    const upper = currentCmd.toUpperCase();
    const isRel = currentCmd !== upper;
    const count = PARAM_COUNTS[upper];
    if (count === undefined || count === 0) {
      continue;
    }

    if (i + count > tokens.length) break;
    const nums = tokens.slice(i, i + count).map(Number);
    i += count;

    switch (upper) {
      case 'M':
      case 'L':
      case 'T':
        out.push(
          `${currentCmd} ${isRel ? ts(nums[0]) : tx(nums[0])} ${isRel ? ts(nums[1]) : ty(nums[1])}`
        );
        // Subsequent coordinate pairs after M/m are implicit L/l
        if (upper === 'M') {
          currentCmd = isRel ? 'l' : 'L';
        }
        break;
      case 'H':
        out.push(`${currentCmd} ${isRel ? ts(nums[0]) : tx(nums[0])}`);
        break;
      case 'V':
        out.push(`${currentCmd} ${isRel ? ts(nums[0]) : ty(nums[0])}`);
        break;
      case 'C':
        out.push(
          `${currentCmd} ${isRel ? ts(nums[0]) : tx(nums[0])} ${isRel ? ts(nums[1]) : ty(nums[1])} ` +
            `${isRel ? ts(nums[2]) : tx(nums[2])} ${isRel ? ts(nums[3]) : ty(nums[3])} ` +
            `${isRel ? ts(nums[4]) : tx(nums[4])} ${isRel ? ts(nums[5]) : ty(nums[5])}`
        );
        break;
      case 'S':
      case 'Q':
        out.push(
          `${currentCmd} ${isRel ? ts(nums[0]) : tx(nums[0])} ${isRel ? ts(nums[1]) : ty(nums[1])} ` +
            `${isRel ? ts(nums[2]) : tx(nums[2])} ${isRel ? ts(nums[3]) : ty(nums[3])}`
        );
        break;
      case 'A':
        out.push(
          `${currentCmd} ${ts(nums[0])} ${ts(nums[1])} ${fmt(nums[2])} ${nums[3]} ${nums[4]} ` +
            `${isRel ? ts(nums[5]) : tx(nums[5])} ${isRel ? ts(nums[6]) : ty(nums[6])}`
        );
        break;
    }
  }

  return out.join(' ');
}

export interface CharacterPlacement {
  prefix: string;
  regions: ColorRegion[];
  details: LineDetail[];
  /** Target center X in 1200x900 logical scene space */
  centerX: number;
  /** Target center Y in 1200x900 logical scene space */
  centerY: number;
  scale: number;
  zOffset: number;
}

/**
 * Places a character (whose solo artwork is centered around 600x480) into a multi-character Big Scene,
 * filtering out solo-only background props so the Big Scene's own backdrop shines cleanly behind everyone!
 */
export function placeCharacterInScene(placement: CharacterPlacement): {
  regions: ColorRegion[];
  details: LineDetail[];
} {
  const { prefix, regions, details, centerX, centerY, scale, zOffset } = placement;
  const dx = centerX - 600 * scale;
  const dy = centerY - 480 * scale;

  const placedRegions: ColorRegion[] = regions
    .filter((r) => !r.isSceneProp)
    .map((r) => ({
      ...r,
      id: `${prefix}__${r.id}`,
      path: transformSvgPath(r.path, dx, dy, scale),
      zIndex: r.zIndex + zOffset,
      strokeWidth: Math.max(5.5, (r.strokeWidth ?? 9) * Math.max(0.72, scale)),
    }));

  const placedDetails: LineDetail[] = details.map((det) => ({
    ...det,
    path: transformSvgPath(det.path, dx, dy, scale),
    strokeWidth: det.strokeWidth ? Math.max(3.5, det.strokeWidth * Math.max(0.72, scale)) : undefined,
  }));

  return { regions: placedRegions, details: placedDetails };
}
