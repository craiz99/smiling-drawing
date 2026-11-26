import type { PlacedSticker } from '../art/types';

export interface HistorySnapshot {
  paintDataUrl: string;
  stickers: PlacedSticker[];
}

export class HistoryManager {
  private readonly maxDepth: number;
  private stack: HistorySnapshot[] = [];
  private cursor = -1;

  constructor(maxDepth = 25) {
    this.maxDepth = Math.max(2, maxDepth);
  }

  reset(initial: HistorySnapshot): void {
    this.stack = [this.cloneSnapshot(initial)];
    this.cursor = 0;
  }

  push(snapshot: HistorySnapshot): void {
    // Discard any redo branch ahead of current cursor
    if (this.cursor < this.stack.length - 1) {
      this.stack = this.stack.slice(0, this.cursor + 1);
    }
    this.stack.push(this.cloneSnapshot(snapshot));
    if (this.stack.length > this.maxDepth) {
      this.stack.shift();
    }
    this.cursor = this.stack.length - 1;
  }

  canUndo(): boolean {
    return this.cursor > 0;
  }

  canRedo(): boolean {
    return this.cursor >= 0 && this.cursor < this.stack.length - 1;
  }

  undo(): HistorySnapshot | null {
    if (!this.canUndo()) return null;
    this.cursor -= 1;
    return this.cloneSnapshot(this.stack[this.cursor]);
  }

  redo(): HistorySnapshot | null {
    if (!this.canRedo()) return null;
    this.cursor += 1;
    return this.cloneSnapshot(this.stack[this.cursor]);
  }

  getDepth(): number {
    return this.stack.length;
  }

  private cloneSnapshot(snap: HistorySnapshot): HistorySnapshot {
    return {
      paintDataUrl: snap.paintDataUrl,
      stickers: snap.stickers.map((s) => ({ ...s })),
    };
  }
}
