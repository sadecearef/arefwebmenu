import { CATEGORIES, CategoryId, MOCKUP_ASSET_URL } from '../data/categories';

export type CardVisualMap = Partial<Record<CategoryId, string>>;

let cachedVisuals: CardVisualMap | null = null;

export async function extractCardVisuals(): Promise<CardVisualMap> {
  if (cachedVisuals) {
    return cachedVisuals;
  }

  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const result: CardVisualMap = {};
        const scaleX = img.naturalWidth / 852;
        const scaleY = img.naturalHeight / 1846;

        for (const cat of CATEGORIES) {
          if (!cat.cropRect) continue;
          const { sx, sy, sw, sh } = cat.cropRect;
          const canvas = document.createElement('canvas');
          canvas.width = Math.round(sw * scaleX);
          canvas.height = Math.round(sh * scaleY);
          const ctx = canvas.getContext('2d');
          if (!ctx) continue;

          ctx.drawImage(
            img,
            Math.round(sx * scaleX),
            Math.round(sy * scaleY),
            canvas.width,
            canvas.height,
            0,
            0,
            canvas.width,
            canvas.height
          );

          result[cat.id] = canvas.toDataURL('image/webp', 0.92);
        }

        cachedVisuals = result;
        resolve(result);
      } catch {
        resolve({});
      }
    };
    img.onerror = () => resolve({});
    img.src = MOCKUP_ASSET_URL;
  });
}
