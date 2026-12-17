// Free photos from Unsplash (Unsplash License), hotlinked from images.unsplash.com.
export const U = (id: string, w = 600, h?: number) =>
  id.startsWith('/') ? id : `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=70&w=${w}${h ? `&h=${h}` : ''}`;

/** Product photo for a garment, keyed by `kind|color` (colours from data.ts). */
export const GARMENT_PHOTO: Record<string, string> = {
  'tee|#FFFFFF': '1620799139834-6b8f844fbe61',
  'jeans|#7D99D6': '1714143136372-ddaf8b606da7',
  'jeans|#6B8CCC': '1602293589930-45aad59ba3ab',
  'jeans|#1F1F21': '1624378439575-d8705ad7ae80',
  'jeans|#594033': '1586084611164-a9accaeab607',
  'hoodie|#1F1F21': '1680292783974-a9a336c10366',
  'hoodie|#9E9EA3': '1620799140188-3b2a02fd9a77',
  'shoe|#FFFFFF': '1608229751021-ed4bd8677753',
  'jacket|#7D99D6': '1611312449408-fcece27cdbb7',
  'jacket|#594033': '1623854156816-4c4fc355ffc7',
  'skirt|#CEB4FD': '1594633313515-7ad9334a2349',
  'tank|#1F1F21': '1525171254930-643fc658b64e',
  'bag|#FA731A': '1600857062241-98e5dba7f214',
};

/** Outfit photos (people wearing the look), keyed by look id. */
export const LOOK_PHOTO: Record<string, string> = {
  w1: '/outfits/women-white-shirt-black-trousers.jpg', w2: '/outfits/women-burgundy-knit-pleated-skirt.jpg', w3: '/outfits/women-jersey-baggy-jeans.jpg',
  w4: '/outfits/women-white-shirt-wide-trousers.jpg', w5: '/outfits/women-ruffle-top-flares.jpg', w6: '/outfits/women-red-jacket-jorts.jpg',
  w7: '/outfits/women-crop-tank-denim-maxi.jpg', w8: '/outfits/women-graphic-tee-camo.jpg', w9: '/outfits/women-puffer-leggings.jpg', w10: '/outfits/women-green-sweatshirt.jpg',
  m1: '/outfits/men-white-tee-beige-shorts.jpg', m2: '/outfits/men-sage-sweatshirt-cream-cargo.jpg', m3: '/outfits/men-racing-jacket-black-jeans.jpg',
  m4: '/outfits/men-cross-knit-cargo-jeans.jpg', m5: '/outfits/men-burgundy-halfzip.jpg', m6: '/outfits/men-grey-tracksuit.jpg',
  m7: '/outfits/men-cream-sweatshirt-light-jeans.jpg', m8: '/outfits/men-black-coat-beret.jpg',
  u1: '/outfits/men-pinstripe-trousers.jpg', u2: '/outfits/men-black-cargo.jpg', u3: '/outfits/men-black-tee.jpg', u4: '/outfits/men-white-tee-beige.jpg',
  u5: '/outfits/women-grey-baby-tee.jpg', u6: '/outfits/women-black-crop.jpg', u7: '/outfits/women-burgundy-skirt.jpg',
  l1: '1614214191247-5b2d3a734f1b', l2: '1592728036073-d0ae31a18fdc', l3: '1646054224885-f978f5798312',
  l4: '1601036572102-f8cd483c9518', l5: '1787682912838-4d0edf47cfbe', l6: '1708242355178-d8c929b01a9d',
  l7: '1598554747436-c9293d6a588f', l8: '1780566036313-1f12261769e8', l9: '1684283377169-e3dcfec7790c',
  l10: '1529399447871-731cff7f696b', l11: '1614699745279-2c61bd9d46b5', l12: '1622445275463-afa2ab738c34',
  x1: '1782786982102-81a4a9332080', x2: '1602370463198-086436840055', x3: '1789110519554-bdca2e4549e5',
  x4: '1578102718171-ec1f91680562', x5: '1571423483570-eb27018d1ec0',
};

/* ---------- Community feed (fictional people) ---------- */
export const PEOPLE = [
  { name: 'Emma', handle: '@emma.wears', color: '#FF7515' },
  { name: 'Noah', handle: '@noah.fits', color: '#00C2FF' },
  { name: 'Inès', handle: '@ines.closet', color: '#EA417A' },
  { name: 'Sam', handle: '@sam.layers', color: '#A891E9' },
  { name: 'Jade', handle: '@jade.thrifts', color: '#242424' },
];

export const OUTFIT_POSTS = [
  { id: 'p1', who: 0, photo: '1708242355178-d8c929b01a9d', caption: 'Leather jacket on repeat', tags: ['Chic', 'Night out'], likes: 128 },
  { id: 'p2', who: 1, photo: '1614699745279-2c61bd9d46b5', caption: 'Denim on denim, why not', tags: ['Streetwear'], likes: 86 },
  { id: 'p3', who: 2, photo: '1598554747436-c9293d6a588f', caption: 'White tank + my oldest jeans', tags: ['Casual'], likes: 214 },
  { id: 'p4', who: 3, photo: '1787682912838-4d0edf47cfbe', caption: 'Thrifted tee, ripped jeans', tags: ['Streetwear', 'Thrift'], likes: 57 },
  { id: 'p5', who: 4, photo: '1529399447871-731cff7f696b', caption: 'Trench season is back', tags: ['Chic'], likes: 173 },
  { id: 'p6', who: 0, photo: '1684283377169-e3dcfec7790c', caption: 'Knit vest over a white shirt', tags: ['Minimal'], likes: 92 },
];

export const MOODBOARDS = [
  { id: 'm1', title: 'Denim days', who: 1, photos: ['1714143136372-ddaf8b606da7', '1611312449408-fcece27cdbb7', '1601036572102-f8cd483c9518', '1608229751021-ed4bd8677753'] },
  { id: 'm2', title: 'Paris autumn', who: 4, photos: ['1529399447871-731cff7f696b', '1623854156816-4c4fc355ffc7', '1578102718171-ec1f91680562', '1600857062241-98e5dba7f214'] },
  { id: 'm3', title: 'All black everything', who: 3, photos: ['1780566036313-1f12261769e8', '1680292783974-a9a336c10366', '1624378439575-d8705ad7ae80', '1551028719-00167b16eac5'] },
  { id: 'm4', title: 'Soft summer', who: 2, photos: ['1571423483570-eb27018d1ec0', '1594633313515-7ad9334a2349', '1525171254930-643fc658b64e', '1782786982102-81a4a9332080'] },
];

export type ItemScope = 'wardrobe' | 'wishlist' | 'friends';
export const FEED_ITEMS: { id: string; name: string; brand: string; photo: string; scope: ItemScope; who?: number }[] = [
  { id: 'i1', name: 'Straight jeans', brand: 'Levi’s', photo: '1714143136372-ddaf8b606da7', scope: 'wardrobe' },
  { id: 'i2', name: 'White tee', brand: 'COS', photo: '1620799139834-6b8f844fbe61', scope: 'wardrobe' },
  { id: 'i3', name: 'White trainers', brand: 'Nike', photo: '1608229751021-ed4bd8677753', scope: 'wardrobe' },
  { id: 'i4', name: 'Leather jacket', brand: 'Vintage', photo: '1551028719-00167b16eac5', scope: 'wishlist' },
  { id: 'i5', name: 'Tan crossbody', brand: 'Mango', photo: '1600857062241-98e5dba7f214', scope: 'wishlist' },
  { id: 'i6', name: 'Mini skirt', brand: 'Zara', photo: '1594633313515-7ad9334a2349', scope: 'wishlist' },
  { id: 'i7', name: 'Denim jacket', brand: 'Thrifted', photo: '1611312449408-fcece27cdbb7', scope: 'friends', who: 1 },
  { id: 'i8', name: 'Brown leather jacket', brand: 'Vinted', photo: '1623854156816-4c4fc355ffc7', scope: 'friends', who: 4 },
  { id: 'i9', name: 'Camisoles', brand: 'Uniqlo', photo: '1525171254930-643fc658b64e', scope: 'friends', who: 2 },
  { id: 'i10', name: 'Woven tote', brand: 'Arket', photo: '1598532163257-ae3c6b2524b6', scope: 'friends', who: 3 },
];

export const SELFIES = ['1622445275463-afa2ab738c34', '1592728036073-d0ae31a18fdc', '1789110519554-bdca2e4549e5', '1602370463198-086436840055', '1614214191247-5b2d3a734f1b', '1646054224885-f978f5798312'];
