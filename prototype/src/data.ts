// Mock data for the Style Journey prototype. No backend.

export type GarmentKind = 'tee' | 'shirt' | 'tank' | 'hoodie' | 'jeans' | 'skirt' | 'jacket' | 'shoe' | 'bag';
export type Category = 'top' | 'bottom' | 'dress' | 'shoes' | 'jacket' | 'bag';
export type StyleKey = 'casual' | 'streetwear' | 'minimal' | 'chic';
export type Wear = 'women' | 'men' | 'both';

export const C = {
  ink: '#1F1F21',
  white: '#FFFFFF',
  denim: '#7D99D6',
  denimDark: '#6B8CCC',
  brown: '#594033',
  lavender: '#CEB4FD',
  orange: '#FA731A',
  grey: '#C9C5D3', // "suggested, not owned" garments
  cream: '#E9E1D3',
};

export interface Piece {
  id: string;
  name: string;
  kind: GarmentKind;
  color: string;
  category: Category;
  photo?: string;
}

const PC = (f: string) => `/pieces/${f}.jpg`;
export const BASICS: (Piece & { wear: Wear[] })[] = [
  // Tops
  { id: 'white-tee', name: 'White tee', kind: 'tee', color: C.white, category: 'top', wear: ['women', 'men', 'both'] },
  { id: 'black-longsleeve', name: 'Black long-sleeve', kind: 'tee', color: C.ink, category: 'top', photo: PC('top-black-longsleeve'), wear: ['women', 'both'] },
  { id: 'grey-knit', name: 'Grey knit jumper', kind: 'hoodie', color: '#9E9EA3', category: 'top', photo: PC('top-grey-knit'), wear: ['women', 'men', 'both'] },
  { id: 'black-hoodie', name: 'Black hoodie', kind: 'hoodie', color: C.ink, category: 'top', wear: ['women', 'men', 'both'] },
  // Bottoms
  { id: 'straight-jeans', name: 'Light jeans', kind: 'jeans', color: C.denim, category: 'bottom', photo: PC('pants-light-wide-jeans'), wear: ['women', 'men', 'both'] },
  { id: 'cream-jeans', name: 'Cream jeans', kind: 'jeans', color: C.cream, category: 'bottom', photo: PC('pants-cream-wide-jeans'), wear: ['women', 'men', 'both'] },
  { id: 'black-trousers', name: 'Black trousers', kind: 'jeans', color: C.ink, category: 'bottom', wear: ['women', 'men', 'both'] },
  { id: 'cargo-trousers', name: 'Black cargo pants', kind: 'jeans', color: C.ink, category: 'bottom', photo: PC('pants-black-cargo'), wear: ['women', 'men', 'both'] },
  { id: 'midi-skirt', name: 'Midi skirt', kind: 'skirt', color: C.lavender, category: 'bottom', wear: ['women', 'both'] },
  // Shoes
  { id: 'white-trainers', name: 'White trainers', kind: 'shoe', color: C.white, category: 'shoes', photo: PC('sneakers-white-af1'), wear: ['women', 'men', 'both'] },
  { id: 'black-sneakers', name: 'Black trainers', kind: 'shoe', color: C.ink, category: 'shoes', photo: PC('sneakers-black-samba'), wear: ['women', 'men', 'both'] },
  { id: 'black-heels', name: 'Black heels', kind: 'shoe', color: C.ink, category: 'shoes', photo: PC('heels-black-pumps'), wear: ['women', 'both'] },
  { id: 'ankle-boots', name: 'Ankle boots', kind: 'shoe', color: C.ink, category: 'shoes', photo: PC('heels-black-ankle-boots'), wear: ['women', 'men', 'both'] },
  // Layers & bags
  { id: 'denim-jacket', name: 'Denim jacket', kind: 'jacket', color: C.denim, category: 'jacket', wear: ['women', 'men', 'both'] },
  { id: 'shoulder-bag', name: 'Shoulder bag', kind: 'bag', color: C.orange, category: 'bag', wear: ['women', 'both'] },
];

export const SAMPLES: Piece[] = [
  { id: 'satin-tank', name: 'Satin tank top', kind: 'tank', color: C.ink, category: 'top' },
  { id: 'leather-jacket', name: 'Leather jacket', kind: 'jacket', color: C.brown, category: 'jacket' },
  { id: 'mini-skirt', name: 'Mini skirt', kind: 'skirt', color: C.lavender, category: 'bottom' },
];

export interface Look {
  id: string;
  caption: string;
  tags: string[];
  style: StyleKey;
  wear: Wear[];
  items: { kind: GarmentKind; color: string }[];
}

export const LOOKS: Look[] = [
  // Team picks, Dec 17 (public/outfits). Interleaved women / men so every wardrobe gets a mix of styles.
  { id: 'w2', caption: 'Off-shoulder knit, pleated mini, boots', tags: ['Chic', 'Night out'], style: 'chic', wear: ['women', 'both'], items: [{ kind: 'tee', color: '#6E2A2E' }, { kind: 'skirt', color: C.ink }, { kind: 'shoe', color: C.ink }] },
  { id: 'm1', caption: 'Boxy white tee, beige shorts, white trainers', tags: ['Casual', 'Summer'], style: 'casual', wear: ['men', 'both'], items: [{ kind: 'tee', color: C.white }, { kind: 'jeans', color: C.cream }, { kind: 'shoe', color: C.white }, { kind: 'bag', color: C.ink }] },
  { id: 'w3', caption: 'Oversized jersey, baggy jeans', tags: ['Streetwear', 'Sporty'], style: 'streetwear', wear: ['women', 'both'], items: [{ kind: 'tee', color: C.white }, { kind: 'jeans', color: C.denim }, { kind: 'shoe', color: C.white }, { kind: 'bag', color: C.ink }] },
  { id: 'm3', caption: 'Racing leather jacket, baggy black jeans', tags: ['Streetwear', 'Statement'], style: 'streetwear', wear: ['men', 'both'], items: [{ kind: 'jacket', color: '#B3262E' }, { kind: 'jeans', color: C.ink }, { kind: 'shoe', color: C.white }] },
  { id: 'w9', caption: 'Cream puffer, hoodie, black leggings', tags: ['Casual', 'Cosy'], style: 'casual', wear: ['women', 'both'], items: [{ kind: 'jacket', color: C.cream }, { kind: 'hoodie', color: C.cream }, { kind: 'jeans', color: C.ink }, { kind: 'shoe', color: C.white }] },
  { id: 'm5', caption: 'Burgundy half-zip, black trousers', tags: ['Chic', 'Old money'], style: 'chic', wear: ['men', 'both'], items: [{ kind: 'hoodie', color: '#6E2A2E' }, { kind: 'jeans', color: C.ink }, { kind: 'shoe', color: C.white }] },
  { id: 'w4', caption: 'Crisp white shirt, wide grey trousers', tags: ['Minimal', 'Clean'], style: 'minimal', wear: ['women', 'both'], items: [{ kind: 'tee', color: C.white }, { kind: 'jeans', color: '#3A3A3D' }, { kind: 'shoe', color: C.white }, { kind: 'bag', color: C.ink }] },
  { id: 'm2', caption: 'Sage sweatshirt, cream cargo pants', tags: ['Casual', 'Soft colours'], style: 'casual', wear: ['men', 'both'], items: [{ kind: 'hoodie', color: '#9DB89A' }, { kind: 'jeans', color: C.cream }, { kind: 'shoe', color: C.white }] },
  { id: 'w8', caption: 'Graphic long sleeve, baggy camo pants', tags: ['Streetwear', 'Y2K'], style: 'streetwear', wear: ['women', 'both'], items: [{ kind: 'tee', color: C.white }, { kind: 'jeans', color: '#4B5140' }, { kind: 'shoe', color: '#C08A4A' }] },
  { id: 'm4', caption: 'Graphic knit, washed black cargo jeans', tags: ['Streetwear', 'Dark tones'], style: 'streetwear', wear: ['men', 'both'], items: [{ kind: 'hoodie', color: C.ink }, { kind: 'jeans', color: '#3A3A3D' }, { kind: 'shoe', color: C.white }] },
  { id: 'w7', caption: 'Baby-blue crop tank, denim maxi skirt', tags: ['Casual', 'Summer'], style: 'casual', wear: ['women', 'both'], items: [{ kind: 'tank', color: '#A9C6E8' }, { kind: 'skirt', color: C.denim }, { kind: 'shoe', color: C.white }] },
  { id: 'm8', caption: 'Black coat, black trousers, silver chain', tags: ['Minimal', 'All black'], style: 'minimal', wear: ['men', 'both'], items: [{ kind: 'jacket', color: C.ink }, { kind: 'jeans', color: C.ink }, { kind: 'shoe', color: C.ink }] },
  { id: 'w1', caption: 'White shirt, cropped black trousers, mules', tags: ['Chic', 'Office'], style: 'chic', wear: ['women', 'both'], items: [{ kind: 'tee', color: C.white }, { kind: 'jeans', color: C.ink }, { kind: 'shoe', color: C.ink }, { kind: 'bag', color: C.ink }] },
  { id: 'm7', caption: 'Cream sweatshirt, light jeans, runners', tags: ['Casual', 'Everyday'], style: 'casual', wear: ['men', 'both'], items: [{ kind: 'hoodie', color: C.cream }, { kind: 'jeans', color: C.denim }, { kind: 'shoe', color: C.white }, { kind: 'bag', color: C.ink }] },
  { id: 'w10', caption: 'Vintage green sweatshirt, black pants', tags: ['Streetwear', 'Vintage'], style: 'streetwear', wear: ['women', 'both'], items: [{ kind: 'hoodie', color: '#1E5A4C' }, { kind: 'jeans', color: C.ink }, { kind: 'shoe', color: '#2E8B3E' }] },
  { id: 'm6', caption: 'Grey zip hoodie, matching joggers', tags: ['Casual', 'Comfy'], style: 'casual', wear: ['men', 'both'], items: [{ kind: 'hoodie', color: '#9E9EA3' }, { kind: 'jeans', color: '#9E9EA3' }, { kind: 'shoe', color: C.white }] },
  { id: 'w5', caption: 'Ruffle top, dark flared jeans', tags: ['Casual', 'Soft'], style: 'casual', wear: ['women', 'both'], items: [{ kind: 'tank', color: '#BFD4EE' }, { kind: 'jeans', color: '#3B4A6B' }, { kind: 'bag', color: C.brown }] },
  { id: 'w6', caption: 'Red bomber, long jorts, loafers', tags: ['Streetwear', 'Paris'], style: 'streetwear', wear: ['women', 'both'], items: [{ kind: 'jacket', color: '#9E2A2B' }, { kind: 'tee', color: C.ink }, { kind: 'jeans', color: C.denim }, { kind: 'shoe', color: C.ink }] },
  // Outfit photos chosen by the team (public/outfits)
  { id: 'u5', caption: 'Grey baby tee, comfy joggers', tags: ['Casual', 'Soft'], style: 'casual', wear: ['women', 'both'], items: [{ kind: 'tee', color: '#B9B9BE' }, { kind: 'jeans', color: C.cream }, { kind: 'shoe', color: C.white }] },
  { id: 'u1', caption: 'Pinstripe wide trousers, grey knit tee', tags: ['Chic', 'Tailoring'], style: 'chic', wear: ['men', 'both'], items: [{ kind: 'jeans', color: C.ink }, { kind: 'tee', color: '#B9B9BE' }, { kind: 'shoe', color: C.cream }] },
  { id: 'u6', caption: 'Black cropped tee, black shorts', tags: ['Minimal', 'Sporty'], style: 'minimal', wear: ['women', 'both'], items: [{ kind: 'tee', color: C.ink }, { kind: 'skirt', color: C.ink }] },
  { id: 'u2', caption: 'Black cargo pants, white trainers', tags: ['Streetwear', 'Utility'], style: 'streetwear', wear: ['men', 'both'], items: [{ kind: 'jeans', color: C.ink }, { kind: 'shoe', color: C.white }] },
  { id: 'u7', caption: 'Burgundy midi skirt, cream blouse', tags: ['Chic', 'Vintage'], style: 'chic', wear: ['women', 'both'], items: [{ kind: 'skirt', color: '#6E2A2E' }, { kind: 'tee', color: C.cream }, { kind: 'shoe', color: C.ink }] },
  { id: 'u3', caption: 'Oversized black tee, washed black jeans', tags: ['Minimal', 'All black'], style: 'minimal', wear: ['men', 'both'], items: [{ kind: 'tee', color: C.ink }, { kind: 'jeans', color: '#3A3A3D' }] },
  { id: 'u4', caption: 'Fitted white tee, beige pleated trousers', tags: ['Chic', 'Old money'], style: 'chic', wear: ['men', 'both'], items: [{ kind: 'tee', color: C.white }, { kind: 'jeans', color: C.cream }] },
  { id: 'l1', caption: 'Oversized hoodie, straight jeans, white trainers', tags: ['Streetwear', 'Dark tones'], style: 'streetwear', wear: ['women', 'men', 'both'], items: [{ kind: 'hoodie', color: C.ink }, { kind: 'jeans', color: C.denim }, { kind: 'shoe', color: C.white }, { kind: 'bag', color: C.orange }] },
  { id: 'l2', caption: 'White tee, black trousers, clean trainers', tags: ['Minimal', 'Monochrome'], style: 'minimal', wear: ['men', 'both'], items: [{ kind: 'tee', color: C.white }, { kind: 'jeans', color: C.ink }, { kind: 'shoe', color: C.white }] },
  { id: 'l3', caption: 'Satin tank, midi skirt, orange bag', tags: ['Chic', 'Soft colours'], style: 'chic', wear: ['women', 'both'], items: [{ kind: 'tank', color: C.ink }, { kind: 'skirt', color: C.lavender }, { kind: 'bag', color: C.orange }] },
  { id: 'l4', caption: 'Denim jacket over a white tee', tags: ['Casual', 'Denim'], style: 'casual', wear: ['women', 'both'], items: [{ kind: 'jacket', color: C.denim }, { kind: 'tee', color: C.white }, { kind: 'jeans', color: C.denimDark }] },
  { id: 'l5', caption: 'Black hoodie, cargo trousers, trainers', tags: ['Streetwear', 'Utility'], style: 'streetwear', wear: ['men', 'both'], items: [{ kind: 'hoodie', color: C.ink }, { kind: 'jeans', color: C.brown }, { kind: 'shoe', color: C.white }] },
  { id: 'l6', caption: 'Leather jacket, black tank, lavender skirt', tags: ['Chic', 'Night out'], style: 'chic', wear: ['women', 'both'], items: [{ kind: 'jacket', color: C.brown }, { kind: 'tank', color: C.ink }, { kind: 'skirt', color: C.lavender }] },
  { id: 'l7', caption: 'White tee, light jeans, trainers', tags: ['Casual', 'Everyday'], style: 'casual', wear: ['women', 'both'], items: [{ kind: 'tee', color: C.white }, { kind: 'jeans', color: C.denim }, { kind: 'shoe', color: C.white }] },
  { id: 'l8', caption: 'Black tank, black trousers, one bright bag', tags: ['Minimal', 'All black'], style: 'minimal', wear: ['women', 'both'], items: [{ kind: 'tank', color: C.ink }, { kind: 'jeans', color: C.ink }, { kind: 'bag', color: C.orange }] },
  { id: 'l9', caption: 'Lavender hoodie, wide jeans, chunky trainers', tags: ['Streetwear', 'Colour pop'], style: 'streetwear', wear: ['women', 'both'], items: [{ kind: 'hoodie', color: C.lavender }, { kind: 'jeans', color: C.denim }, { kind: 'shoe', color: C.white }] },
  { id: 'l10', caption: 'Brown blazer, black trousers, loafers', tags: ['Chic', 'Office'], style: 'chic', wear: ['women', 'both'], items: [{ kind: 'jacket', color: C.brown }, { kind: 'jeans', color: C.ink }, { kind: 'shoe', color: C.ink }] },
  { id: 'l11', caption: 'Grey hoodie, black jeans, trainers', tags: ['Streetwear', 'Grey'], style: 'streetwear', wear: ['men', 'both'], items: [{ kind: 'hoodie', color: '#9E9EA3' }, { kind: 'jeans', color: C.ink }, { kind: 'shoe', color: C.white }] },
  { id: 'l12', caption: 'White tee, cargo trousers, tote', tags: ['Casual', 'Weekend'], style: 'casual', wear: ['men', 'both'], items: [{ kind: 'tee', color: C.white }, { kind: 'jeans', color: C.brown }, { kind: 'bag', color: C.orange }] },
];

export const EXTRA_LOOKS: Look[] = [
  { id: 'x1', caption: 'Black tee, denim skirt, trainers', tags: ['Casual'], style: 'casual', wear: ['women', 'both'], items: [{ kind: 'tee', color: C.ink }, { kind: 'skirt', color: C.denim }, { kind: 'shoe', color: C.white }] },
  { id: 'x2', caption: 'Hoodie under a denim jacket', tags: ['Streetwear'], style: 'streetwear', wear: ['women', 'both'], items: [{ kind: 'jacket', color: C.denim }, { kind: 'hoodie', color: '#9E9EA3' }, { kind: 'jeans', color: C.ink }] },
  { id: 'x3', caption: 'Cream tee, black trousers', tags: ['Minimal'], style: 'minimal', wear: ['women', 'both'], items: [{ kind: 'tee', color: C.cream }, { kind: 'jeans', color: C.ink }] },
  { id: 'x4', caption: 'Tank, brown blazer, skirt', tags: ['Chic'], style: 'chic', wear: ['women', 'both'], items: [{ kind: 'jacket', color: C.brown }, { kind: 'tank', color: C.white }, { kind: 'skirt', color: C.ink }] },
  { id: 'x5', caption: 'Tee, light jeans, orange bag', tags: ['Casual'], style: 'casual', wear: ['women', 'both'], items: [{ kind: 'tee', color: C.white }, { kind: 'jeans', color: C.denim }, { kind: 'bag', color: C.orange }] },
];

export const STYLE_LABEL: Record<StyleKey, string> = {
  casual: 'Casual',
  streetwear: 'Streetwear',
  minimal: 'Minimal',
  chic: 'Chic',
};

export const PROFILE_TITLE: Record<StyleKey, string> = {
  streetwear: 'Streetwear + dark basics',
  minimal: 'Minimal + clean lines',
  chic: 'Chic + soft textures',
  casual: 'Casual + everyday denim',
};

export type ThreeStyle = 'casual' | 'streetwear' | 'chic';
export const THREE: ThreeStyle[] = ['casual', 'streetwear', 'chic'];

/** What each style adds around the favourite piece, by the piece's category. */
/** New pieces the app proposes when you explore a style that isn't yours yet (not owned).
 *  Several options per category: "Other ideas" cycles through them. `women` = only shown for womenswear / both. */
export interface Idea { name: string; kind: GarmentKind; color: string; photo?: string; women?: boolean }
const P = (f: string) => `/pieces/${f}.jpg`;
export const STYLE_IDEAS: Record<ThreeStyle, Partial<Record<Category, Idea[]>>> = {
  casual: {
    top: [
      { name: 'Beige long-sleeve', kind: 'tee', color: C.cream, photo: P('top-beige-longsleeve'), women: true },
      { name: 'Grey sweatshirt', kind: 'hoodie', color: '#9E9EA3' },
      { name: 'Navy fitted tee', kind: 'tee', color: '#2B2F6B', photo: P('top-navy-tee'), women: true },
    ],
    bottom: [
      { name: 'Light wide-leg jeans', kind: 'jeans', color: C.denim, photo: P('pants-light-wide-jeans') },
      { name: 'Grey sweatpants', kind: 'jeans', color: '#C9C9CC', photo: P('pants-grey-sweatpants') },
      { name: 'Cream wide jeans', kind: 'jeans', color: C.cream, photo: P('pants-cream-wide-jeans') },
    ],
    shoes: [
      { name: 'Black terrace trainers', kind: 'shoe', color: C.ink, photo: P('sneakers-black-samba') },
      { name: 'Cream runners', kind: 'shoe', color: C.cream, photo: P('sneakers-cream-nb530') },
      { name: 'White low-tops', kind: 'shoe', color: C.white, photo: P('sneakers-white-af1') },
    ],
    jacket: [{ name: 'Denim jacket', kind: 'jacket', color: C.denim }],
    bag: [{ name: 'Canvas tote', kind: 'bag', color: C.cream }],
  },
  streetwear: {
    top: [
      { name: 'Oversized hoodie', kind: 'hoodie', color: C.ink },
      { name: 'Black long-sleeve', kind: 'tee', color: C.ink, photo: P('top-black-longsleeve') },
    ],
    bottom: [
      { name: 'Black cargo pants', kind: 'jeans', color: C.ink, photo: P('pants-black-cargo') },
      { name: 'Acid-wash cargo jeans', kind: 'jeans', color: '#4A4A4D', photo: P('pants-acid-grey-cargo') },
      { name: 'Baggy cargo pants', kind: 'jeans', color: C.brown },
    ],
    shoes: [
      { name: 'Black chunky runners', kind: 'shoe', color: C.ink, photo: P('sneakers-black-nb') },
      { name: 'Silver runners', kind: 'shoe', color: '#C9C9CC', photo: P('sneakers-silver-asics') },
      { name: 'White low-tops', kind: 'shoe', color: C.white, photo: P('sneakers-white-af1') },
    ],
    jacket: [{ name: 'Leather jacket', kind: 'jacket', color: C.brown }],
    bag: [{ name: 'Crossbody bag', kind: 'bag', color: C.orange }],
  },
  chic: {
    top: [
      { name: 'Cream cable knit', kind: 'hoodie', color: C.cream, photo: P('top-cream-cable-knit') },
      { name: 'White shirt', kind: 'shirt', color: C.white },
      { name: 'Grey knit jumper', kind: 'hoodie', color: '#9E9EA3', photo: P('top-grey-knit') },
    ],
    bottom: [
      { name: 'Tailored trousers', kind: 'jeans', color: C.ink },
      { name: 'Cream wide trousers', kind: 'jeans', color: C.cream, photo: P('pants-cream-wide-jeans') },
    ],
    shoes: [
      { name: 'Black patent pumps', kind: 'shoe', color: C.ink, photo: P('heels-black-pumps'), women: true },
      { name: 'Chunky loafers', kind: 'shoe', color: C.ink, photo: P('heels-lug-loafers') },
      { name: 'Strappy sandals', kind: 'shoe', color: C.ink, photo: P('heels-black-strap-sandals'), women: true },
      { name: 'Black ankle boots', kind: 'shoe', color: C.ink, photo: P('heels-black-ankle-boots') },
      { name: 'Platform pumps', kind: 'shoe', color: C.ink, photo: P('heels-platform-pumps'), women: true },
    ],
    jacket: [{ name: 'Tailored blazer', kind: 'jacket', color: C.ink }],
    bag: [{ name: 'Leather shoulder bag', kind: 'bag', color: C.brown }],
  },
};

export const STYLE_RECIPES: Record<ThreeStyle, Record<Category, { want: Category[]; caption: string; extra?: { kind: GarmentKind; color: string; name: string } }>> = {
  casual: {
    top: { want: ['bottom', 'shoes'], caption: 'Tucked into jeans, trainers' },
    bottom: { want: ['top', 'shoes'], caption: 'Easy tee + trainers' },
    jacket: { want: ['top', 'bottom'], caption: 'Open over a tee and jeans' },
    dress: { want: ['shoes', 'jacket'], caption: 'Denim jacket + trainers' },
    shoes: { want: ['top', 'bottom'], caption: 'Tee, jeans, done' },
    bag: { want: ['top', 'bottom'], caption: 'Tee, jeans, done' },
  },
  streetwear: {
    top: { want: ['bottom', 'shoes'], caption: 'Hoodie over the tank', extra: { kind: 'hoodie', color: C.grey, name: 'Oversized hoodie' } },
    bottom: { want: ['top', 'shoes'], caption: 'Oversized hoodie on top', extra: { kind: 'hoodie', color: C.grey, name: 'Oversized hoodie' } },
    jacket: { want: ['top', 'bottom', 'shoes'], caption: 'Hoodie underneath, trainers' },
    dress: { want: ['shoes'], caption: 'Hoodie layered over it', extra: { kind: 'hoodie', color: C.grey, name: 'Oversized hoodie' } },
    shoes: { want: ['top', 'bottom'], caption: 'Hoodie + baggy jeans' },
    bag: { want: ['top', 'bottom', 'shoes'], caption: 'Hoodie + baggy jeans' },
  },
  chic: {
    top: { want: ['bottom', 'bag'], caption: 'Black trousers + a bag', extra: { kind: 'jacket', color: C.grey, name: 'Blazer' } },
    bottom: { want: ['top', 'bag'], caption: 'Tank + a bag', extra: { kind: 'jacket', color: C.grey, name: 'Blazer' } },
    jacket: { want: ['top', 'bottom', 'bag'], caption: 'Over a tank, trousers' },
    dress: { want: ['bag', 'shoes'], caption: 'Bag + loafers' },
    shoes: { want: ['top', 'bottom'], caption: 'Tank + trousers' },
    bag: { want: ['top', 'bottom'], caption: 'Tank + trousers' },
  },
};

export const LEVELS = [
  { level: 0, name: 'Newcomer', min: 0, max: 100 },
  { level: 1, name: 'Style Explorer', min: 100, max: 200 },
  { level: 2, name: 'Street Stylist', min: 200, max: 400 },
  { level: 3, name: 'Style Icon', min: 400, max: 700 },
];

export const XP = { start: 30, profile: 20, perPiece: 10, look: 30, feedback: 5, explorer: 10, like: 2, piece: 15, dailyGoal: 80, worn: 20 };
export const MIN_LIKES = 3;
export const MIN_PIECES = 2;
export const SWIPES = 10;
