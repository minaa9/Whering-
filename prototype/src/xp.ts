// Badges of the Style Journey XP system.
export interface Badge { id: string; name: string; desc: string; icon: string; color: string; xpHint: string }

export const BADGES: Badge[] = [
  { id: 'vibe', name: 'Vibe check', desc: 'Swiped your first 10 looks', icon: 'heart', color: '#C8FF00', xpHint: 'Finish Swipe your vibe' },
  { id: 'starter', name: 'Wardrobe starter', desc: 'Added 3 pieces you own', icon: 'wardrobe', color: '#CEB4FD', xpHint: 'Tick 3 basics' },
  { id: 'first-look', name: 'First look', desc: 'Saved your first outfit', icon: 'bookmark', color: '#00C2FF', xpHint: 'Save a look' },
  { id: 'explorer', name: 'Style explorer', desc: 'Saw one piece in all 3 styles', icon: 'sparkle', color: '#FEC8A2', xpHint: 'Open Casual, Streetwear and Chic' },
  { id: 'honest', name: 'Honest opinion', desc: 'Told us what is not for you', icon: 'close', color: '#E6D7FF', xpHint: 'Tap “Not for me” once' },
  { id: 'hype', name: 'Hype friend', desc: 'Liked 3 community looks', icon: 'heart', color: '#EA417A', xpHint: 'Like 3 outfits on Home' },
  { id: 'one-piece-3', name: '1 piece, 3 looks', desc: 'Saved 3 looks with the same piece', icon: 'layers3', color: '#C8FF00', xpHint: 'Save all 3 styles of a piece' },
  { id: 'wore-it', name: 'Wore it!', desc: 'Took a photo of your outfit on', icon: 'camera', color: '#00C2FF', xpHint: 'Snap your outfit when you wear it' },
  { id: 'on-fire', name: 'On fire', desc: 'Kept a 3-week streak', icon: 'flame', color: '#FF7515', xpHint: 'Style one outfit 3 weeks in a row' },
];

export const badge = (id: string) => BADGES.find((b) => b.id === id)!;

export const EARN = [
  { label: 'Finish Swipe your vibe', xp: 20 },
  { label: 'Add a piece you own', xp: 10 },
  { label: 'Save a look', xp: 30 },
  { label: 'Explore the 3 styles', xp: 10 },
  { label: 'Give feedback (“Not for me”)', xp: 5 },
  { label: 'Wear your outfit & snap it', xp: 20 },
  { label: 'Like a community look', xp: 2 },
];
