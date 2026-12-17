import type { GarmentKind } from '../data';
import { GARMENT_PHOTO, U } from '../photos';

// Paths exported from the Figma mockups (page "Wireframe Whering").
const G: Record<GarmentKind, { vb: string; d: string; ratio: number }> = {
  tank: { vb: '6 2 18 26', ratio: 18 / 26, d: 'M9.375 2.5H11.875L13.125 8.125C14.375 9.375 15.625 9.375 16.875 8.125L18.125 2.5H20.625L23.125 10V27.5H6.875V10L9.375 2.5Z' },
  jeans: { vb: '5.5 2 19 26', ratio: 19 / 26, d: 'M7.5 2.5H22.5L23.75 27.5H16.875L15 11.25L13.125 27.5H6.25L7.5 2.5Z' },
  jacket: { vb: '12 10 86 90', ratio: 86 / 90, d: 'M36.6667 11.4583L55 27.5L73.3333 11.4583L96.25 25.2083V98.5416H61.875L55 32.0833L48.125 98.5416H13.75V25.2083L36.6667 11.4583Z' },
  shirt: { vb: '6 6 88 92', ratio: 88 / 92, d: 'M38 8L50 22L62 8L80 14L92 62L80 66L74 42V96H26V42L20 66L8 62L20 14L38 8Z' },
  tee: { vb: '6 10 88 80', ratio: 88 / 80, d: 'M33.3333 12.5L16.6667 20.8333L8.33334 41.6667L20.8333 47.9167L25 37.5V87.5H75V37.5L79.1667 47.9167L91.6667 41.6667L83.3334 20.8333L66.6667 12.5C55.5556 20.8333 44.4445 20.8333 33.3333 12.5Z' },
  bag: { vb: '8 13 44 28', ratio: 44 / 28, d: 'M10 25C23.3333 45 36.6667 45 50 25H10ZM17.5 25C25.8333 11.6667 34.1667 11.6667 42.5 25Z' },
  hoodie: { vb: '10 4 120 126', ratio: 120 / 126, d: 'M52.5 11.6667C64.1667 3.88893 75.8334 3.88893 87.5 11.6667L93.3334 23.3334L116.667 29.1667L128.333 64.1667L110.833 70L105 58.3334V128.333H35V58.3334L29.1667 70L11.6667 64.1667L23.3334 29.1667L46.6667 23.3334L52.5 11.6667Z' },
  shoe: { vb: '6 28 78 41', ratio: 78 / 41, d: 'M7.5 60V41.25C17.5 41.25 26.25 37.5 33.75 30L45 33.75C52.5 43.75 65 50 82.5 52.5V67.5H7.5V60Z' },
  skirt: { vb: '6 9 50 44', ratio: 50 / 44, d: 'M18.0833 10.3333H43.9167L54.25 51.6666H7.75L18.0833 10.3333Z' },
};

const isLight = (hex: string) => {
  const h = hex.replace('#', '');
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
  return 0.299 * r + 0.587 * g + 0.114 * b > 225;
};

/** Flat garment silhouette. `size` = height in px (shoes and bags use width instead). */
export function Garment({ kind, color, size = 80, dashed = false, title, drawn = false, photo: own }: { kind: GarmentKind; color: string; size?: number; dashed?: boolean; title?: string; drawn?: boolean; photo?: string }) {
  if (own && !drawn && !dashed) return <PhotoImg id={own} w={size} h={size} alt={title ?? ''} />;
  const photo = !drawn && !dashed ? GARMENT_PHOTO[`${kind}|${color.toUpperCase()}`] : undefined;
  if (photo) {
    const wide = kind === 'shoe' || kind === 'bag';
    const w = Math.round(wide ? size : size * 0.82);
    const h = Math.round(wide ? size * 0.78 : size);
    return <PhotoImg id={photo} w={w} h={h} alt={title ?? ''} />;
  }
  const g = G[kind];
  const wide = g.ratio > 1;
  const w = wide ? size : size * g.ratio;
  const h = wide ? size / g.ratio : size;
  const outline = isLight(color) || dashed;
  const sw = parseFloat(g.vb.split(' ')[3]) / 70;
  return (
    <svg width={w} height={h} viewBox={g.vb} role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : true} style={{ display: 'block', overflow: 'visible' }}>
      <path d={g.d} fill={color} stroke={outline ? '#1F1F21' : 'none'} strokeWidth={outline ? sw : 0} strokeDasharray={dashed ? `${sw * 4} ${sw * 3}` : undefined} strokeLinejoin="round" />
    </svg>
  );
}

export function PhotoImg({ id, w, h, alt = '', radius = 8, className = '' }: { id: string; w: number | string; h: number | string; alt?: string; radius?: number; className?: string }) {
  const px = typeof w === 'number' ? Math.round(w * 2) : 700;
  return (
    <img
      className={`photo ${className}`}
      src={U(id, px)}
      alt={alt}
      loading="lazy"
      draggable={false}
      onLoad={(e) => e.currentTarget.classList.add('loaded')}
      style={{ width: w, height: h, borderRadius: radius }}
    />
  );
}
