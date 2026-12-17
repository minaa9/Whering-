import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import {
  BASICS, EXTRA_LOOKS, LEVELS, LOOKS, MIN_LIKES, MIN_PIECES, SWIPES, STYLE_IDEAS, STYLE_RECIPES, XP,
} from './data';
import type { Category, Look, Piece, StyleKey, ThreeStyle, Wear } from './data';

export type BasicState = 'none' | 'owned' | 'similar';

export type Route =
  | 'home' | 'agenda' | 'style' | 'wardrobe'
  | 'j/welcome' | 'j/wear' | 'j/swipe' | 'j/profile' | 'j/basics'
  | 'j/favourite' | 'j/confirm' | 'j/outfit' | 'j/styles' | 'j/saved' | 'j/level' | 'j/streak'
  | 'j/alt-mixed' | 'j/alt-notforme' | 'progress';

export const TAB_ROUTES: Route[] = ['home', 'agenda', 'style', 'wardrobe'];

export interface State {
  wear: Wear;
  swipes: { lookId: string; liked: boolean }[];
  extraRound: boolean;
  basics: Record<string, BasicState>;
  favourite: (Piece & { image?: string; isSample?: boolean }) | null;
  pendingPhoto: string | null;
  activeStyle: ThreeStyle;
  ideaShuffle: number; // "Other ideas" on the 3-styles screen
  rejected: Partial<Record<StyleKey, number>>; // weight penalty from "Not for me"
  savedLooks: { id: string; style: ThreeStyle; pieceId: string }[];
  xp: number;
  granted: string[];
  journeyDone: boolean;
  introSeen: boolean;
  myPieces: (Piece & { image?: string })[]; // pieces the user added to the wardrobe from the journey
  streakWeeks: number;
  freezes: number;
  homeBannerClosed: boolean;
  similarAnswers: Record<string, 'yes' | 'no'>;
  badges: string[];
  todayXp: number;
  likedPosts: string[];
  stylesSeen: string[];
  weekDone: boolean;
  wornDays: number[]; // weekdays of this week with an outfit worn (0 = Monday)
  selfies: { id: string; image: string; caption: string; style: ThreeStyle; day: number; shared: boolean }[];
  wardrobeTab: string;
}

/** Today's weekday, Monday = 0. */
export const TODAY = (new Date().getDay() + 6) % 7;
export const WEEKDAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

export type Celeb =
  | { id: number; type: 'level'; level: number }
  | { id: number; type: 'badge'; badge: string }
  | { id: number; type: 'streak'; weeks: number }
  | { id: number; type: 'goal' };
export type CelebInput = Celeb extends infer C ? (C extends Celeb ? Omit<C, 'id'> : never) : never;
export interface XpPop { id: number; amount: number; reason: string }

const initial = (): State => ({
  wear: 'women',
  swipes: [],
  extraRound: false,
  basics: {},
  favourite: null,
  pendingPhoto: null,
  activeStyle: 'streetwear',
  ideaShuffle: 0,
  rejected: {},
  savedLooks: [],
  xp: XP.start,
  granted: [],
  journeyDone: false,
  introSeen: false,
  myPieces: [],
  streakWeeks: 1,
  freezes: 1,
  homeBannerClosed: false,
  similarAnswers: {},
  badges: [],
  todayXp: 0,
  likedPosts: [],
  stylesSeen: [],
  weekDone: false,
  wornDays: [],
  selfies: [],
  wardrobeTab: 'Items',
});


/* ---------- derived helpers ---------- */

export function looksFor(s: State): Look[] {
  const base = LOOKS.filter((l) => l.wear.includes(s.wear)).slice(0, SWIPES);
  return s.extraRound ? [...base, ...EXTRA_LOOKS.filter((l) => l.wear.includes(s.wear)).slice(0, 5)] : base;
}

export function likesCount(s: State) {
  return s.swipes.filter((x) => x.liked).length;
}

export function styleWeights(s: State): { key: StyleKey; pct: number }[] {
  const all = [...LOOKS, ...EXTRA_LOOKS];
  const counts: Record<StyleKey, number> = { casual: 0, streetwear: 0, minimal: 0, chic: 0 };
  for (const sw of s.swipes) {
    if (!sw.liked) continue;
    const l = all.find((x) => x.id === sw.lookId);
    if (l) counts[l.style] += 1;
  }
  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  let list = (Object.keys(counts) as StyleKey[]).map((k) => ({
    key: k,
    pct: total ? (counts[k] / total) * 100 - (s.rejected[k] ?? 0) : 25 - (s.rejected[k] ?? 0),
  }));
  list = list.map((x) => ({ ...x, pct: Math.max(0, x.pct) }));
  const sum = list.reduce((a, b) => a + b.pct, 0) || 1;
  list = list.map((x) => ({ ...x, pct: Math.round(((x.pct / sum) * 100) / 10) * 10 }));
  list.sort((a, b) => b.pct - a.pct);
  const top3 = list.slice(0, 3);
  const diff = 100 - top3.reduce((a, b) => a + b.pct, 0);
  top3[0] = { ...top3[0], pct: top3[0].pct + diff };
  return top3;
}

export function topThree(s: State): ThreeStyle {
  const w = styleWeights(s);
  const k = w[0]?.key ?? 'streetwear';
  return k === 'minimal' ? 'chic' : (k as ThreeStyle);
}

export function ownedPieces(s: State): (Piece & { state: BasicState })[] {
  return BASICS.filter((b) => s.basics[b.id] && s.basics[b.id] !== 'none').map((b) => ({ ...b, state: s.basics[b.id] }));
}

export function levelInfo(xp: number) {
  const lv = LEVELS.find((l) => xp >= l.min && xp < l.max) ?? LEVELS[LEVELS.length - 1];
  const next = LEVELS.find((l) => l.level === lv.level + 1);
  // Shown as "xp / max" like the mockups (120 / 200 XP).
  return { ...lv, next, progress: Math.min(1, xp / lv.max) };
}

export interface OutfitSlot {
  key: string;
  name: string;
  kind: Piece['kind'];
  color: string;
  tag: 'Your piece' | 'Owned' | 'Similar' | 'Suggested' | 'Idea';
  category: Category;
  missing?: boolean;
  photo?: string;
}

/** Build a look: favourite + owned items for the categories the style wants. */
export function buildLook(s: State, style: ThreeStyle, opts: { owned?: boolean } = {}): { slots: OutfitSlot[]; caption: string; ideas: boolean } {
  const fav = s.favourite ?? { id: 'demo', name: 'White tee', kind: 'tee', color: '#FFFFFF', category: 'top' as Category };
  const recipe = STYLE_RECIPES[style][fav.category];
  // Your own style is built from the basics you own; any other style gets new pieces proposed by the app.
  if (!(opts.owned ?? style === topThree(s))) {
    const slots: OutfitSlot[] = [{ key: fav.id, name: fav.name, kind: fav.kind, color: fav.color, tag: 'Your piece', category: fav.category }];
    // Ideas: what's missing among top / bottom / shoes, plus a layer.
    const cats = (['top', 'bottom', 'shoes', 'jacket', 'bag'] as Category[]).filter((c) => c !== fav.category && !(fav.category === 'dress' && (c === 'top' || c === 'bottom')));
    cats.slice(0, 3).forEach((cat, i) => {
      const list = (STYLE_IDEAS[style][cat] ?? []).filter((x) => !(x.women && s.wear === 'men'));
      if (!list.length) return;
      const idea = list[(s.ideaShuffle + i) % list.length];
      slots.push({ key: `idea-${style}-${cat}-${idea.name}`, name: idea.name, kind: idea.kind, color: idea.color, photo: idea.photo, tag: 'Idea', category: cat });
    });
    const names = slots.slice(1).map((x) => x.name.toLowerCase());
    return { slots, caption: `Our idea: ${names.join(' + ')}`, ideas: true };
  }
  const owned = ownedPieces(s);
  const slots: OutfitSlot[] = [{ key: fav.id, name: fav.name, kind: fav.kind, color: fav.color, tag: 'Your piece', category: fav.category }];
  for (const cat of recipe.want) {
    const pick = pickFor(owned, cat, style, slots.map((x) => x.key));
    if (pick) slots.push({ key: pick.id, name: pick.name, kind: pick.kind, color: pick.color, tag: pick.state === 'similar' ? 'Similar' : 'Owned', category: cat, photo: pick.photo });
    else {
      const base = BASICS.find((b) => b.category === cat);
      if (base) slots.push({ key: 'missing-' + cat, name: base.name, kind: base.kind, color: '#D9D6E0', tag: 'Suggested', category: cat, missing: true });
    }
  }
  if (recipe.extra) slots.push({ key: 'extra-' + style, name: recipe.extra.name, kind: recipe.extra.kind, color: recipe.extra.color, tag: 'Suggested', category: 'top', missing: true });
  return { slots, caption: recipe.caption, ideas: false };
}

function pickFor(owned: (Piece & { state: BasicState })[], cat: Category, style: ThreeStyle, exclude: string[]) {
  const pool = owned.filter((p) => p.category === cat && !exclude.includes(p.id));
  if (!pool.length) return null;
  const pref: Record<ThreeStyle, string[]> = {
    casual: ['straight-jeans', 'white-tee', 'white-trainers', 'denim-jacket'],
    streetwear: ['cargo-trousers', 'black-hoodie', 'black-sneakers', 'straight-jeans', 'white-trainers'],
    chic: ['black-trousers', 'shoulder-bag', 'black-longsleeve', 'grey-knit', 'black-heels', 'ankle-boots', 'midi-skirt'],
  };
  return [...pool].sort((a, b) => rank(pref[style], a.id) - rank(pref[style], b.id))[0];
}
const rank = (list: string[], id: string) => { const i = list.indexOf(id); return i < 0 ? 99 : i; };

/* ---------- context ---------- */

interface Ctx {
  s: State;
  set: (patch: Partial<State> | ((s: State) => Partial<State>)) => void;
  route: Route;
  go: (r: Route, opts?: { replace?: boolean }) => void;
  back: () => void;
  canBack: boolean;
  closeJourney: () => void;
  grant: (key: string, amount: number, reason?: string) => void;
  unlock: (badge: string) => void;
  likePost: (id: string) => void;
  seeStyle: (style: ThreeStyle) => void;
  saveLook: (style: ThreeStyle) => void;
  wearOutfit: (image: string, shared: boolean) => void;
  celebs: Celeb[];
  celebrate: (c: CelebInput) => void;
  dismissCeleb: () => void;
  pops: XpPop[];
  toast: string | null;
  showToast: (msg: string) => void;
  reset: () => void;
  likes: number;
  minLikes: number;
  minPieces: number;
}

const AppCtx = createContext<Ctx | null>(null);

export function useApp() {
  const c = useContext(AppCtx);
  if (!c) throw new Error('useApp outside provider');
  return c;
}


/** ?shot=<route> opens the app on one screen with demo data (used to capture slides). */
function shotSeed(): { state: State; route: Route } | null {
  const route = new URLSearchParams(window.location.search).get('shot') as Route | null;
  if (!route) return null;
  document.documentElement.classList.add('shot'); // freeze animations at their end state
  const base = initial();
  if (route === 'home') return { state: base, route };
  const liked = ['w2', 'm1', 'w3', 'm3', 'w9', 'w4', 'w1'].map((lookId, i) => ({ lookId, liked: i !== 3 }));
  const state: State = {
    ...base,
    introSeen: true,
    swipes: route === 'j/swipe' ? [] : liked,
    basics: route === 'j/basics' ? { 'white-tee': 'owned', 'straight-jeans': 'similar' } : { 'white-tee': 'owned', 'straight-jeans': 'similar', 'white-trainers': 'owned' },
    favourite: { id: 'my-piece-demo', name: 'My bottom', kind: 'skirt', color: '#242424', category: 'bottom', image: '/outfits/women-burgundy-skirt.jpg' },
    activeStyle: 'casual',
    savedLooks: ['j/level', 'j/streak', 'j/saved'].includes(route) ? [{ id: 'look-demo', style: 'casual', pieceId: 'my-piece-demo' }] : [],
    xp: ['j/level', 'j/streak'].includes(route) ? 136 : 80,
    badges: ['j/level', 'j/streak'].includes(route) ? ['vibe', 'starter', 'first-look', 'explorer'] : ['vibe', 'starter'],
    journeyDone: ['j/level', 'j/streak'].includes(route),
    streakWeeks: 2,
    wornDays: route === 'j/streak' ? [Math.max(0, TODAY - 1), TODAY] : [],
    selfies: route === 'j/streak' ? [{ id: 'selfie-demo', image: '/outfits/women-grey-baby-tee.jpg', caption: 'Tucked into jeans, trainers', style: 'casual', day: TODAY, shared: true }] : [],
  };
  return { state, route };
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [seed] = useState(shotSeed);
  const [s, setS] = useState<State>(() => seed?.state ?? initial()); // fresh demo on every page load
  const [stack, setStack] = useState<Route[]>([seed?.route ?? 'home']);
  const [toast, setToast] = useState<string | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const route = stack[stack.length - 1];

  useEffect(() => { if (location.hash !== '#/' + route) history.replaceState(null, '', '#/' + route); }, [route]);

  const set = useCallback((patch: Partial<State> | ((s: State) => Partial<State>)) => {
    setS((prev) => ({ ...prev, ...(typeof patch === 'function' ? patch(prev) : patch) }));
  }, []);

  const go = useCallback((r: Route, opts?: { replace?: boolean }) => {
    setStack((st) => {
      if (TAB_ROUTES.includes(r)) return [r];
      return opts?.replace ? [...st.slice(0, -1), r] : [...st, r];
    });
  }, []);
  const back = useCallback(() => setStack((st) => (st.length > 1 ? st.slice(0, -1) : st)), []);
  const closeJourney = useCallback(() => {
    setStack((st) => {
      const tab = [...st].reverse().find((r) => TAB_ROUTES.includes(r));
      return [tab ?? 'home'];
    });
  }, []);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToast(null), 2600);
  }, []);

  /* ---------- XP engine ---------- */
  const [celebs, setCelebs] = useState<Celeb[]>([]);
  const [pops, setPops] = useState<XpPop[]>([]);
  const live = useRef(s);
  live.current = s;
  const routeRef = useRef(route);
  routeRef.current = route;
  const done = useRef(new Set<string>());
  const uid = useRef(0);
  const celebrate = useCallback((c: CelebInput) => { uid.current += 1; const id = uid.current; setCelebs((q) => [...q, { ...c, id } as Celeb]); }, []);

  const unlock = useCallback((badge: string) => {
    if (done.current.has('badge:' + badge) || live.current.badges.includes(badge)) return;
    done.current.add('badge:' + badge);
    setS((prev) => (prev.badges.includes(badge) ? prev : { ...prev, badges: [...prev.badges, badge] }));
    celebrate({ type: 'badge', badge });
  }, [celebrate]);

  const grant = useCallback((key: string, amount: number, reason = 'Nice!') => {
    if (amount <= 0 || done.current.has(key) || live.current.granted.includes(key)) return;
    done.current.add(key);
    const before = live.current;
    const xp = before.xp + amount;
    const today = before.todayXp + amount;
    live.current = { ...before, xp, todayXp: today, granted: [...before.granted, key] };
    setS((prev) => ({ ...prev, xp: prev.xp + amount, todayXp: prev.todayXp + amount, granted: [...prev.granted, key] }));
    uid.current += 1;
    const pid = uid.current;
    setPops((p) => [...p, { id: pid, amount, reason }]);
    window.setTimeout(() => setPops((p) => p.filter((x) => x.id !== pid)), 2200);
    const inJourney = routeRef.current.startsWith('j/');
    const lvBefore = levelInfo(before.xp).level;
    const lvAfter = levelInfo(xp).level;
    // Inside the journey the "Level up!" screen is the celebration; elsewhere a pop-up.
    if (lvAfter > lvBefore && !inJourney) celebrate({ type: 'level', level: lvAfter });
    if (before.todayXp < XP.dailyGoal && today >= XP.dailyGoal) celebrate({ type: 'goal' });
  }, [celebrate]);

  const likePost = useCallback((id: string) => {
    const liked = live.current.likedPosts;
    if (liked.includes(id)) return;
    live.current = { ...live.current, likedPosts: [...liked, id] };
    setS((prev) => (prev.likedPosts.includes(id) ? prev : { ...prev, likedPosts: [...prev.likedPosts, id] }));
    grant('like:' + id, XP.like, 'Hype given');
    if (liked.length + 1 >= 3) unlock('hype');
  }, [grant, unlock]);

  const seeStyle = useCallback((style: ThreeStyle) => {
    const seen = live.current.stylesSeen;
    if (seen.includes(style)) return;
    const next = [...seen, style];
    live.current = { ...live.current, stylesSeen: next };
    setS((prev) => ({ ...prev, stylesSeen: prev.stylesSeen.includes(style) ? prev.stylesSeen : [...prev.stylesSeen, style] }));
    if (next.length >= 3) { grant('explorer', XP.explorer, 'All 3 styles explored'); unlock('explorer'); }
  }, [grant, unlock]);

  const markWeek = useCallback(() => {
    if (live.current.weekDone) return;
    const weeks = live.current.streakWeeks + 1;
    live.current = { ...live.current, weekDone: true, streakWeeks: weeks };
    setS((prev) => ({ ...prev, weekDone: true, streakWeeks: prev.streakWeeks + 1 }));
    if (!routeRef.current.startsWith('j/')) celebrate({ type: 'streak', weeks });
    if (weeks >= 3) unlock('on-fire');
  }, [celebrate, unlock]);

  const saveLook = useCallback((style: ThreeStyle) => {
    const cur = live.current;
    const pieceId = cur.favourite?.id ?? 'demo';
    const id = `${pieceId}-${style}`;
    if (!cur.savedLooks.some((l) => l.id === id)) {
      live.current = { ...live.current, savedLooks: [...cur.savedLooks, { id, style, pieceId }] };
      setS((prev) => (prev.savedLooks.some((l) => l.id === id) ? prev : { ...prev, savedLooks: [...prev.savedLooks, { id, style, pieceId }] }));
    }
    grant('look:' + id, XP.look, 'Look saved');
    unlock('first-look');
    markWeek();
    if (live.current.savedLooks.filter((l) => l.pieceId === pieceId).length >= 3) unlock('one-piece-3');
  }, [grant, unlock, markWeek]);

  const wearOutfit = useCallback((image: string, shared: boolean) => {
    const cur = live.current;
    const style = cur.activeStyle;
    const look = buildLook(cur, style);
    const selfie = { id: 'selfie-' + Date.now(), image, caption: look.caption, style, day: TODAY, shared };
    const worn = cur.wornDays.includes(TODAY) ? cur.wornDays : [...cur.wornDays, TODAY];
    live.current = { ...cur, selfies: [selfie, ...cur.selfies], wornDays: worn };
    setS((prev) => ({ ...prev, selfies: [selfie, ...prev.selfies], wornDays: prev.wornDays.includes(TODAY) ? prev.wornDays : [...prev.wornDays, TODAY] }));
    grant('worn:' + TODAY, XP.worn, 'Outfit worn today');
    unlock('wore-it');
    markWeek();
  }, [grant, unlock, markWeek]);

  const dismissCeleb = useCallback(() => setCelebs((q) => q.slice(1)), []);

  const reset = useCallback(() => {
    done.current.clear();
    setCelebs([]);
    setS(initial());
    setStack(['home']);
  }, []);

  const value = useMemo<Ctx>(() => ({
    s, set, route, go, back, canBack: stack.length > 1, closeJourney, grant, unlock, likePost, seeStyle, saveLook, wearOutfit, celebs, celebrate, dismissCeleb, pops, toast, showToast, reset,
    likes: likesCount(s), minLikes: MIN_LIKES, minPieces: MIN_PIECES,
  }), [s, set, route, go, back, stack.length, closeJourney, grant, unlock, likePost, seeStyle, saveLook, wearOutfit, celebs, celebrate, dismissCeleb, pops, toast, showToast, reset]);

  return <AppCtx.Provider value={value}>{children}</AppCtx.Provider>;
}
