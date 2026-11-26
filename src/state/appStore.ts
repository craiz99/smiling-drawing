import type {
  AppView,
  BrushSize,
  CharacterCategory,
  CharacterVariant,
  SavedArtwork,
  ToolType,
} from '../art/types';
import { DEFAULT_MARKER_COLOR } from '../art/palette';
import { STICKERS } from '../art/stickers';

export interface AppState {
  view: AppView;
  activeCategory: CharacterCategory;
  variant: CharacterVariant;
  activePageBaseId: string;
  editingArtworkId: string | null;
  activeTool: ToolType;
  activeColor: string;
  brushSize: BrushSize;
  activeStickerId: string;
  showColorGuide: boolean;
  soundEnabled: boolean;
  savedArtworks: SavedArtwork[];
}

export type StateListener = (state: AppState, prev: AppState) => void;

export class AppStore {
  private state: AppState;
  private listeners = new Set<StateListener>();

  constructor(initial?: Partial<AppState>) {
    this.state = {
      view: 'home',
      activeCategory: 'scenes',
      variant: 'cartoon',
      activePageBaseId: 'critters-picnic',
      editingArtworkId: null,
      activeTool: 'marker',
      activeColor: DEFAULT_MARKER_COLOR,
      brushSize: 'medium',
      activeStickerId: STICKERS[0].id,
      showColorGuide: true,
      soundEnabled: true,
      savedArtworks: [],
      ...initial,
    };
  }

  getState(): AppState {
    return this.state;
  }

  subscribe(listener: StateListener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  setState(patch: Partial<AppState>): void {
    const prev = this.state;
    this.state = { ...this.state, ...patch };
    for (const listener of this.listeners) {
      listener(this.state, prev);
    }
  }

  openStudio(baseId: string, opts?: { variant?: CharacterVariant; editingArtworkId?: string | null }): void {
    this.setState({
      view: 'studio',
      activePageBaseId: baseId,
      variant: opts?.variant ?? this.state.variant,
      editingArtworkId: opts?.editingArtworkId ?? null,
    });
  }

  openHome(): void {
    this.setState({
      view: 'home',
      editingArtworkId: null,
    });
  }

  openMyArt(): void {
    this.setState({
      view: 'my-art',
      editingArtworkId: null,
    });
  }
}
