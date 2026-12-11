import { CoverImageStyle } from '../types/zemirot';

/**
 * Downscales and compresses an uploaded cover artwork image client-side so
 * it renders crisply in previews and prints while staying compact in localStorage.
 */
export async function processCoverArtworkFile(file: File, maxDim = 560): Promise<string> {
  if (!file.type.startsWith('image/')) {
    throw new Error('Please choose a PNG, JPG, or WebP image file.');
  }

  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Could not read the selected image.'));
    reader.readAsDataURL(file);
  });

  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const el = new Image();
    el.onload = () => resolve(el);
    el.onerror = () => reject(new Error('Unsupported or corrupted image file.'));
    el.src = dataUrl;
  });

  const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
  const targetW = Math.max(1, Math.round(img.width * scale));
  const targetH = Math.max(1, Math.round(img.height * scale));

  const canvas = document.createElement('canvas');
  canvas.width = targetW;
  canvas.height = targetH;
  const ctx = canvas.getContext('2d');
  if (!ctx) return dataUrl;

  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, targetW, targetH);
  ctx.drawImage(img, 0, 0, targetW, targetH);

  return canvas.toDataURL('image/jpeg', 0.84);
}

export function getCoverImageFilterStyle(style: CoverImageStyle = 'archival-duotone'): React.CSSProperties {
  if (style === 'archival-duotone') {
    return { filter: 'grayscale(100%) contrast(1.08) sepia(22%)' };
  }
  if (style === 'warm-sepia') {
    return { filter: 'sepia(55%) contrast(1.04) brightness(0.98)' };
  }
  return {};
}
