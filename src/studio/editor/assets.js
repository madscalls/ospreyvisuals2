// The customer's own pictures: checked, loaded, and kept at a workable size for drawing.
// The original files are kept untouched so the team gets them at full quality.
import { MOCKUP_LIMITS } from '../../data/mockupProducts.js';
import { newId } from './doc.js';

export const ACCEPT = 'image/png,image/jpeg,image/webp,image/svg+xml,.png,.jpg,.jpeg,.webp,.svg';
const TYPES = /^image\/(png|jpeg|webp|svg\+xml)$/;
const EXT = /\.(png|jpe?g|webp|svg)$/i;
const MAX_DRAW = 3000; // px on the longest side for drawing (the original is still sent)

export function checkFiles(files, existing) {
  const usedBytes = existing.reduce((n, a) => n + (a.file?.size || 0), 0);
  const room = MOCKUP_LIMITS.maxImages - existing.length;
  const ok = [];
  const problems = [];
  let bytes = usedBytes;
  for (const f of files) {
    if (!TYPES.test(f.type) && !EXT.test(f.name)) {
      problems.push(`${f.name} isn't a PNG, JPG, WebP or SVG picture.`);
      continue;
    }
    if (ok.length >= room) {
      problems.push(`You can add up to ${MOCKUP_LIMITS.maxImages} pictures.`);
      break;
    }
    if (bytes + f.size > MOCKUP_LIMITS.maxImageBytes) {
      problems.push(`${f.name} is too big: pictures can be up to 25 MB in total.`);
      continue;
    }
    bytes += f.size;
    ok.push(f);
  }
  return { ok, problems: [...new Set(problems)] };
}

/** Loads a picture file. Returns { asset (for the doc), entry (for drawing: { img, w, h, file, url }) }. */
export async function loadImageFile(file) {
  const url = URL.createObjectURL(file);
  const img = new Image();
  img.decoding = 'async';
  img.src = url;
  try {
    await img.decode();
  } catch {
    URL.revokeObjectURL(url);
    throw new Error(`${file.name} couldn't be opened as a picture.`);
  }
  let w = img.naturalWidth || 1000;
  let h = img.naturalHeight || 1000;
  // SVGs without a size come back 0×0 or tiny: draw them big enough to stay sharp
  const isSvg = /svg/.test(file.type) || /\.svg$/i.test(file.name);
  if (isSvg && Math.max(w, h) < 1500) {
    const k = 1500 / Math.max(w, h);
    w = Math.round(w * k);
    h = Math.round(h * k);
  }
  const k = Math.min(1, MAX_DRAW / Math.max(w, h));
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(w * k));
  c.height = Math.max(1, Math.round(h * k));
  c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
  const id = newId('a');
  return {
    asset: { id, name: file.name.slice(0, 120), w: c.width, h: c.height },
    entry: { img: c, w: c.width, h: c.height, file, url },
  };
}
