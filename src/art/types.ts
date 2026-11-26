export type CharacterCategory = 'smiling' | 'nightmare' | 'playtime' | 'scenes' | 'free';
export type CharacterVariant = 'cartoon' | 'nightmare';
export type ToolType = 'marker' | 'glitter' | 'sticker' | 'eraser';
export type BrushSize = 'medium' | 'big';
export type AppView = 'home' | 'studio' | 'my-art';

export const CANVAS_WIDTH = 1200;
export const CANVAS_HEIGHT = 900;

export interface ColorRegion {
  id: string;
  label: string;
  /** Closed SVG path data in 1200x900 logical canvas coordinates */
  path: string;
  /** Suggested canonical color for the toggleable Color Guide preview */
  suggestedColor: string;
  /** Stacking order: higher zIndex sits above lower zIndex and punches out lower masks */
  zIndex: number;
  /** Optional custom outline width override */
  strokeWidth?: number;
  /** Whether this region is a background/scene prop (clouds, rainbow, sky, etc.) */
  isSceneProp?: boolean;
}

export interface LineDetail {
  path: string;
  strokeWidth?: number;
  fill?: string;
  stroke?: string;
  /** Optional dashed stroke pattern (e.g., plush stitches in Nightmare mode) */
  dash?: number[];
}

export interface CharacterPage {
  id: string;
  baseId: string;
  name: string;
  category: CharacterCategory;
  variant: CharacterVariant;
  tabColor: string;
  accentColor: string;
  isFreeDraw?: boolean;
  /** Background tint used in the Color Guide preview */
  guideBackdrop?: string;
  regions: ColorRegion[];
  details: LineDetail[];
}

export interface CharacterEntry {
  baseId: string;
  name: string;
  category: CharacterCategory;
  tabColor: string;
  accentColor: string;
  isFreeDraw?: boolean;
  build: (variant: CharacterVariant) => CharacterPage;
}

export interface MarkerColor {
  id: string;
  name: string;
  hex: string;
  capHex: string;
}

export interface StickerDef {
  id: string;
  name: string;
  svg: string;
  draw: (ctx: CanvasRenderingContext2D, x: number, y: number, size: number) => void;
}

export interface PlacedSticker {
  id: string;
  stickerId: string;
  x: number;
  y: number;
  size: number;
  rotation: number;
}

export interface SavedArtwork {
  id: string;
  baseId: string;
  variant: CharacterVariant;
  pageName: string;
  createdAt: number;
  updatedAt: number;
  /** Full composited PNG data URL (paper + paint + outlines + stickers) */
  previewDataUrl: string;
  /** Paint-only PNG data URL so "Keep Coloring" restores stay-in-the-lines seamlessly */
  paintLayerDataUrl: string;
  stickers: PlacedSticker[];
}

export interface SavedPreferences {
  soundEnabled: boolean;
  showColorGuide: boolean;
}
