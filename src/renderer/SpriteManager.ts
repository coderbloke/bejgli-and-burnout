import type { ArtStyleId } from '../data/artStyles';
import type { TowerType } from '../types/game';

export type SpriteCategory = 'towers' | 'walkers' | 'bosses' | 'enemies';

class SpriteManager {
  private cache = new Map<string, HTMLImageElement | 'loading' | 'missing'>();

  getUrl(styleId: ArtStyleId, category: SpriteCategory, id: string): string {
    return `/assets/styles/${styleId}/${category}/${id}.png`;
  }

  getTowerPortraitUrl(styleId: ArtStyleId, towerType: TowerType): string {
    return this.getUrl(styleId, 'towers', towerType);
  }

  getSprite(styleId: ArtStyleId, category: SpriteCategory, id: string): HTMLImageElement | null {
    const key = `${styleId}/${category}/${id}`;
    const entry = this.cache.get(key);
    if (entry instanceof HTMLImageElement) return entry;
    if (entry === 'loading' || entry === 'missing') return null;

    this.cache.set(key, 'loading');
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      this.cache.set(key, img);
    };
    img.onerror = () => {
      this.cache.set(key, 'missing');
    };
    img.src = this.getUrl(styleId, category, id);
    return null;
  }

  preloadStyle(styleId: ArtStyleId, towerIds: string[], walkerIds: string[]): void {
    for (const id of towerIds) this.getSprite(styleId, 'towers', id);
    for (const id of walkerIds) this.getSprite(styleId, 'walkers', id);
  }
}

export const spriteManager = new SpriteManager();
