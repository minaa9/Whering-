import { useEffect, useRef, useState } from 'react';
import type { PointerEvent as RPointerEvent } from 'react';
import { Icon } from '../../ui/Icon';
import { Garment, PhotoImg } from '../../ui/Garment';
import { LOOK_PHOTO } from '../../photos';
import { Confetti, CountUp } from '../../ui/Celebrations';
import { badge } from '../../xp';
import { Button, Chip, JourneyShell, StatusBar, Tag, XpChip } from '../../ui/kit';
import { buildLook, levelInfo, looksFor, ownedPieces, styleWeights, topThree, useApp, TODAY, WEEKDAYS } from '../../store';
import type { BasicState } from '../../store';
import { BASICS, C, PROFILE_TITLE, SAMPLES, STYLE_LABEL, THREE, XP } from '../../data';
import type { Category, Wear } from '../../data';

/* ================= S01 Welcome ================= */
export function Welcome() {
  const { go, closeJourney } = useApp();
  return (
    <div className="screen" style={{ background: '#fff' }}>
      <div style={{ background: 'var(--lavender-tint)', height: 450, position: 'relative', flex: 'none' }}>
        <StatusBar />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '4px 10px 0 24px' }}>
          <span style={{ font: '800 24px var(--sans)', letterSpacing: '-.02em' }}>whering</span>
          <button className="icon-btn" onClick={closeJourney} aria-label="Close"><Icon name="close" /></button>
        </div>
        <div style={{ position: 'absolute', left: 42, top: 128, width: 142, height: 180, background: 'var(--lime)', borderRadius: 24, transform: 'rotate(-5deg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Garment kind="tank" color={C.ink} size={86} /></div>
        <div style={{ position: 'absolute', left: 190, top: 110, width: 150, height: 196, background: '#fff', borderRadius: 24, boxShadow: 'inset 0 0 0 1.5px var(--ink)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Garment kind="jeans" color={C.denim} size={100} /></div>
        <div style={{ position: 'absolute', left: 116, top: 300, width: 138, height: 128, background: 'var(--grey-50)', borderRadius: 24, boxShadow: 'inset 0 0 0 1.5px var(--ink)', transform: 'rotate(5deg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Garment kind="jacket" color={C.brown} size={72} /></div>
        <span style={{ position: 'absolute', left: 228, top: 330, background: 'var(--ink)', color: 'var(--lime)', borderRadius: 999, padding: '6px 12px', font: '600 12px var(--sans)' }}>1 piece → 3 looks</span>
      </div>
      <div style={{ padding: '28px 24px 0', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <h1 style={{ font: '400 40px/1.05 var(--serif)', letterSpacing: '-.015em' }}>Find your style<br />in 2 minutes.</h1>
        <p className="j-sub" style={{ marginTop: 12 }}>Swipe a few looks, tick what you own and get your first outfit. No wardrobe upload needed.</p>
        <div style={{ marginTop: 'auto', paddingBottom: 30, display: 'grid', gap: 4 }}>
          <Button onClick={() => go('j/wear')}>Start my Style Journey</Button>
          <Button variant="text" onClick={() => go('j/favourite')}>I already have a wardrobe</Button>
        </div>
      </div>
    </div>
  );
}

/* ================= S02 What do you wear? ================= */
export function WhatWear() {
  const { s, set, go } = useApp();
  const opts: { v: Wear; t: string; d: string; g: [string, string][] }[] = [
    { v: 'women', t: 'Womenswear', d: 'Dresses, skirts, tops…', g: [['tank', C.ink], ['skirt', C.lavender]] },
    { v: 'men', t: 'Menswear', d: 'Shirts, trousers, tees…', g: [['tee', '#fff'], ['jeans', C.denim]] },
    { v: 'both', t: 'Both', d: 'A mix of everything', g: [['hoodie', C.ink], ['skirt', C.lavender]] },
  ];
  return (
    <JourneyShell stepLabel="Before we start" footer={<Button onClick={() => go('j/swipe')}>Continue</Button>}>
      <h2 className="j-title" style={{ marginTop: 10 }}>What do you like to wear?</h2>
      <p className="j-sub">We'll show you looks and basics that fit you. You can change it anytime.</p>
      <div role="radiogroup" aria-label="What do you wear">
        {opts.map((o) => (
          <button key={o.v} role="radio" aria-checked={s.wear === o.v} className="option" onClick={() => set({ wear: o.v, swipes: [], extraRound: false })}>
            <span className="thumb">{o.g.map(([k, c], i) => <Garment key={i} kind={k as 'tee'} color={c} size={34} />)}</span>
            <span><b>{o.t}</b><small>{o.d}</small></span>
            <span className="radio">{s.wear === o.v && <Icon name="check" size={14} stroke={2.6} />}</span>
          </button>
        ))}
      </div>
    </JourneyShell>
  );
}

/* ================= S03 Swipe your vibe ================= */
export function Swipe() {
  const { s, set, go, minLikes, unlock } = useApp();
  const looks = looksFor(s);
  const idx = Math.min(s.swipes.length, looks.length - 1);
  const done = s.swipes.length >= looks.length;
  const look = looks[idx];
  const next = looks[idx + 1];
  const [dx, setDx] = useState(0);
  const [fly, setFly] = useState<0 | 1 | -1>(0);
  const start = useRef<number | null>(null);

  useEffect(() => {
    if (!done) return;
    const likes = s.swipes.filter((x) => x.liked).length;
    unlock('vibe');
    go(likes >= minLikes ? 'j/profile' : 'j/alt-mixed', { replace: true });
  }, [done]); // eslint-disable-line react-hooks/exhaustive-deps

  const [rewind, setRewind] = useState(false);
  const undo = () => {
    if (fly || !s.swipes.length) return;
    set((p) => ({ swipes: p.swipes.slice(0, -1) }));
    setRewind(true);
    window.setTimeout(() => setRewind(false), 350);
  };

  const decide = (liked: boolean) => {
    if (fly || done) return;
    setFly(liked ? 1 : -1);
    window.setTimeout(() => {
      set((p) => ({ swipes: [...p.swipes, { lookId: look.id, liked }] }));
      setFly(0); setDx(0);
    }, 220);
  };

  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === 'ArrowRight') decide(true); if (e.key === 'ArrowLeft') decide(false); };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  });

  const down = (e: RPointerEvent) => { start.current = e.clientX; (e.target as HTMLElement).setPointerCapture?.(e.pointerId); };
  const move = (e: RPointerEvent) => { if (start.current !== null) setDx(e.clientX - start.current); };
  const up = () => {
    if (start.current === null) return;
    start.current = null;
    if (dx > 100) decide(true); else if (dx < -100) decide(false); else setDx(0);
  };

  const x = fly ? fly * 520 : dx;
  const board = (l: typeof look) => (
    LOOK_PHOTO[l.id] ? (
      <div className="look-photo">
        <PhotoImg id={LOOK_PHOTO[l.id]} w="100%" h={310} radius={10} alt={l.caption} />
        <div className="look-items">{l.items.slice(0, 3).map((it, i) => <span key={i} style={{ animationDelay: `${i * 80}ms` }}><Garment kind={it.kind} color={it.color} size={44} /></span>)}</div>
      </div>
    ) : (
      <div className="look-board">{l.items.map((it, i) => <Garment key={i} kind={it.kind} color={it.color} size={it.kind === 'shoe' || it.kind === 'bag' ? 84 : 108} />)}</div>
    )
  );

  return (
    <JourneyShell step={1} stepLabel="Your vibe" counter={<b>{Math.min(s.swipes.length + 1, looks.length)}/{looks.length}</b>}>
      <div className="swipe-area">
        {next && <div className="look-card next">{board(next)}<p className="cap">{next.caption}</p></div>}
        {look && (
          <div
            className={`look-card${rewind ? ' rewind' : ''}`}
            style={{ transform: `translateX(${x}px) rotate(${x / 20}deg)`, transition: start.current !== null ? 'none' : 'transform .22s var(--ease)' }}
            onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
            aria-label={`Look: ${look.caption}`}
          >
            {board(look)}
            <p className="cap">{look.caption}</p>
            <div className="tags">{look.tags.map((t) => <Tag key={t} color="white" style={{ boxShadow: 'inset 0 0 0 1px var(--grey-200)', fontFamily: 'var(--sans)', textTransform: 'none', fontSize: 12, letterSpacing: 0 }}>{t}</Tag>)}</div>
            {x > 40 && <span className="stamp love" style={{ opacity: Math.min(1, x / 100) }}>Love it</span>}
            {x < -40 && <span className="stamp nope" style={{ opacity: Math.min(1, -x / 100) }}>Nope</span>}
          </div>
        )}
      </div>
      <div className="swipe-btns">
        <Button variant="secondary" icon={<Icon name="close" size={20} />} onClick={() => decide(false)}>Not for me</Button>
        <button type="button" className="undo-btn" onClick={undo} disabled={!s.swipes.length} aria-label="Go back to the previous look"><Icon name="undo" size={22} stroke={2} /></button>
        <Button icon={<Icon name="heart" size={20} fill="currentColor" />} onClick={() => decide(true)}>Love it</Button>
      </div>
    </JourneyShell>
  );
}

/* ================= S04 Profile ================= */
export function Profile() {
  const { s, go, grant, likes } = useApp();
  const w = styleWeights(s);
  const [shown, setShown] = useState(false);
  useEffect(() => { grant('profile', XP.profile, 'Style profile unlocked'); const t = setTimeout(() => setShown(true), 60); return () => clearTimeout(t); }, [grant]);
  return (
    <JourneyShell step={1} stepLabel="Your vibe · done" footer={<Button onClick={() => go('j/basics')}>Tick my basics</Button>}>
      <div className="profile-card">
        <div className="k">YOUR STYLE</div>
        <h2>{PROFILE_TITLE[w[0].key]}</h2>
        <p>Based on {likes} looks you loved</p>
        <div className="gar"><Garment kind={w[0].key === 'chic' ? 'jacket' : w[0].key === 'casual' ? 'tee' : 'hoodie'} color={w[0].key === 'casual' ? '#fff' : C.lavender} size={70} /></div>
      </div>
      {w.map((x) => (
        <div key={x.key} className="bar-row">
          <div className="lbl"><span>{STYLE_LABEL[x.key]}</span><span>{x.pct}%</span></div>
          <div className="bar"><i style={{ width: shown ? `${x.pct}%` : 0 }} /></div>
        </div>
      ))}
      <div style={{ marginTop: 20 }}><XpChip amount={XP.profile} /></div>
    </JourneyShell>
  );
}

/* ================= S05 Basics (+ A2 sheet) ================= */
const NEXT: Record<BasicState, BasicState> = { none: 'owned', owned: 'similar', similar: 'none' };
const ST_LABEL: Record<BasicState, string> = { none: '+ Add', owned: 'I have it', similar: 'Similar' };

export function Basics() {
  const { s, set, go, minPieces } = useApp();
  const [sheet, setSheet] = useState(false);
  const list = BASICS.filter((b) => b.wear.includes(s.wear));
  const count = list.filter((b) => (s.basics[b.id] ?? 'none') !== 'none').length;
  const suggestions = list.filter((b) => (s.basics[b.id] ?? 'none') === 'none' && ['straight-jeans', 'white-trainers', 'black-trousers', 'white-tee'].includes(b.id)).slice(0, 3);
  const [picked, setPicked] = useState<string[]>([]);
  const cont = () => (count >= minPieces ? go('j/added') : (setPicked([]), setSheet(true)));
  return (
    <JourneyShell
      step={2} stepLabel="What you own"
      footer={<div className="row"><div className="meta">{count} ITEMS ADDED<small>+{count * XP.perPiece} XP</small></div><Button full={false} style={{ width: 160 }} onClick={cont}>Continue</Button></div>}
    >
      <h2 className="j-title">What do you already own?</h2>
      <div className="legend">Tap to cycle: <span><i style={{ background: 'var(--lime)' }} />I have it</span><span><i style={{ background: 'var(--lavender-light)' }} />Something similar</span></div>
      <div className="basics-grid">
        {list.map((b) => {
          const st = s.basics[b.id] ?? 'none';
          return (
            <button key={b.id} className="basic" data-state={st} aria-pressed={st !== 'none'} aria-label={`${b.name}: ${ST_LABEL[st]}`} onClick={() => set((p) => ({ basics: { ...p.basics, [b.id]: NEXT[st] } }))}>
              <span className="g"><Garment kind={b.kind} color={b.color} size={b.kind === 'shoe' || b.kind === 'bag' ? 84 : 76} /></span>
              <span className="n">{b.name}</span>
              <span className="st" key={st}>{ST_LABEL[st]}</span>
            </button>
          );
        })}
      </div>
      {sheet && (
        <div className="sheet-wrap">
          <div className="scrim" onClick={() => setSheet(false)} />
          <div className="sheet" role="dialog" aria-label="An outfit needs at least 2 pieces">
            <div className="grab" />
            <Tag color="white" style={{ boxShadow: 'inset 0 0 0 1px var(--ink)' }}>Alternative path</Tag>
            <h3 className="j-title" style={{ fontSize: 26, marginTop: 12 }}>An outfit needs at least 2 pieces</h3>
            <p className="j-sub">Do you have any of these? Tap to add them.</p>
            <div className="chips-wrap" style={{ marginBottom: 20 }}>
              {suggestions.map((x) => (
                <Chip key={x.id} tone="outline" selected={picked.includes(x.id)} onClick={() => setPicked((p) => (p.includes(x.id) ? p.filter((y) => y !== x.id) : [...p, x.id]))}>+ {x.name}</Chip>
              ))}
            </div>
            <Button disabled={count + picked.length < minPieces} onClick={() => { set((p) => ({ basics: { ...p.basics, ...Object.fromEntries(picked.map((id) => [id, 'owned'])) } })); setSheet(false); go('j/added'); }}>Add these</Button>
            <Button variant="text" onClick={() => setSheet(false)}>Back to the grid</Button>
          </div>
        </div>
      )}
    </JourneyShell>
  );
}

/* ================= S06 Pieces added ================= */
export function Added() {
  const { s, go, grant, unlock } = useApp();
  const owned = ownedPieces(s);
  useEffect(() => { grant('basics', owned.length * XP.perPiece, `${owned.length} pieces added`); if (owned.length >= 3) unlock('starter'); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <JourneyShell step={2} stepLabel="What you own · done" footer={<Button onClick={() => go('j/favourite')}>Add a piece I love</Button>}>
      <h2 className="j-title">{owned.length} pieces added<br />to your wardrobe</h2>
      <div className="item-grid" style={{ marginTop: 14 }}>
        {owned.map((p) => (
          <div key={p.id} className="item">
            <Tag color={p.state === 'similar' ? 'lavender' : 'lime'}>{p.state === 'similar' ? 'Similar' : 'Owned'}</Tag>
            <Garment kind={p.kind} color={p.color} size={p.kind === 'shoe' || p.kind === 'bag' ? 90 : 80} />
            <span className="n">{p.name}</span>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 18 }}><XpChip amount={owned.length * XP.perPiece} /></div>
    </JourneyShell>
  );
}

/* ================= S07 Add a favourite piece ================= */
export function Favourite() {
  const { set, go } = useApp();
  const file = useRef<HTMLInputElement>(null);
  const [capture, setCapture] = useState(true);
  const pick = (cap: boolean) => { setCapture(cap); setTimeout(() => file.current?.click(), 0); };
  const onFile = (f?: File) => {
    if (!f) return;
    const r = new FileReader();
    r.onload = () => { set({ pendingPhoto: String(r.result) }); go('j/confirm'); };
    r.readAsDataURL(f);
  };
  return (
    <JourneyShell step={3} stepLabel="One piece" footer={<Button variant="secondary" onClick={() => go('j/alt-demo')}>Skip for now</Button>}>
      <h2 className="j-title">Add a piece you love but never wear</h2>
      <p className="j-sub">We'll style it 3 ways with what you own.</p>
      <input ref={file} type="file" accept="image/*" {...(capture ? { capture: 'environment' } : {})} hidden onChange={(e) => onFile(e.target.files?.[0])} />
      <button className="action-card lime" onClick={() => pick(true)}><Icon name="camera" /><span><b>Take a photo</b><small>We cut out the background</small></span></button>
      <button className="action-card" onClick={() => pick(false)}><Icon name="image" /><span><b>Upload from my photos</b><small>A photo you already have</small></span></button>
      <p className="eyebrow" style={{ margin: '18px 0 10px' }}>Or pick a sample</p>
      <div className="samples">
        {SAMPLES.map((p) => (
          <button key={p.id} className="sample" onClick={() => { set({ favourite: { ...p, isSample: true }, pendingPhoto: null }); go('j/outfit'); }}>
            <Garment kind={p.kind} color={p.color} size={56} />{p.name}
          </button>
        ))}
      </div>
    </JourneyShell>
  );
}

/* ================= S08 Confirm the piece ================= */
const CATS: { c: Category; l: string; kind: 'tank' | 'jeans' | 'skirt' | 'shoe' | 'jacket' }[] = [
  { c: 'top', l: 'Top', kind: 'tank' }, { c: 'bottom', l: 'Bottom', kind: 'jeans' }, { c: 'dress', l: 'Dress', kind: 'skirt' }, { c: 'shoes', l: 'Shoes', kind: 'shoe' }, { c: 'jacket', l: 'Jacket', kind: 'jacket' },
];
export function Confirm() {
  const { s, set, go } = useApp();
  const [cat, setCat] = useState<Category>('top');
  const k = CATS.find((x) => x.c === cat)!;
  return (
    <JourneyShell step={3} stepLabel="One piece" footer={<Button onClick={() => { set({ favourite: { id: 'my-piece', name: 'My ' + k.l.toLowerCase(), kind: k.kind, color: C.ink, category: cat, image: s.pendingPhoto ?? undefined } }); go('j/outfit'); }}>Build my outfit</Button>}>
      <h2 className="j-title">Is this your piece?</h2>
      <div className="preview">
        <Tag color="lime">✓ Background removed</Tag>
        {s.pendingPhoto ? <img src={s.pendingPhoto} alt="Your piece" /> : <Garment kind={k.kind} color={C.ink} size={140} />}
      </div>
      <p className="eyebrow">What is it?</p>
      <div className="chips-wrap" role="radiogroup">
        {CATS.map((x) => <Chip key={x.c} tone="outline" selected={cat === x.c} onClick={() => setCat(x.c)}>{x.l}</Chip>)}
      </div>
    </JourneyShell>
  );
}

/* ================= S09 Your outfit ================= */
export function Outfit() {
  const { s, set, go } = useApp();
  const look = buildLook(s, 'casual');
  const fav = s.favourite;
  return (
    <JourneyShell step={3} stepLabel="One piece" footer={<Button onClick={() => { set({ activeStyle: topThree(s) }); go('j/styles'); }}>See it in 3 styles</Button>}>
      <h2 className="j-title">Your outfit, made from your clothes</h2>
      <div className="item-grid" style={{ marginTop: 14 }}>
        {look.slots.map((x) => {
          const answer = s.similarAnswers[x.category];
          if (x.missing && !answer) {
            return (
              <div key={x.key} className="item missing">
                <Garment kind={x.kind} color="#E2DFE8" size={50} />
                <p>Do you have something like this?</p>
                <div style={{ display: 'flex', gap: 8 }}>
                  <Button size="s" full={false} onClick={() => { const b = BASICS.find((y) => y.category === x.category); set((p) => ({ similarAnswers: { ...p.similarAnswers, [x.category]: 'yes' }, basics: b ? { ...p.basics, [b.id]: 'similar' } : p.basics })); }}>Yes</Button>
                  <Button size="s" variant="secondary" full={false} onClick={() => set((p) => ({ similarAnswers: { ...p.similarAnswers, [x.category]: 'no' } }))}>No</Button>
                </div>
              </div>
            );
          }
          if (x.missing) return (
            <div key={x.key} className="item missing"><Garment kind={x.kind} color="#E2DFE8" size={50} /><p style={{ color: 'var(--grey-600)' }}>We'll suggest one later</p></div>
          );
          const isFav = x.tag === 'Your piece';
          return (
            <div key={x.key} className="item">
              <Tag color={isFav ? 'lavender' : x.tag === 'Similar' ? 'lavender' : 'lime'}>{x.tag}</Tag>
              {isFav && fav?.image ? <img src={fav.image} alt={x.name} style={{ maxHeight: 90, maxWidth: 120, objectFit: 'contain' }} /> : <Garment kind={x.kind} color={x.color} size={x.kind === 'shoe' || x.kind === 'bag' ? 90 : 80} />}
              <span className="n">{x.name}</span>
            </div>
          );
        })}
      </div>
    </JourneyShell>
  );
}

/* ================= S10 One piece, 3 styles (+ A4) ================= */
function LookPanel({ style, dim }: { style: (typeof THREE)[number]; dim?: boolean }) {
  const { s } = useApp();
  const look = buildLook(s, style);
  return (
    <div className={`look-panel${dim ? ' dim' : ''}`} key={style}>
      {look.slots.map((x) => (
        <div key={x.key} className="slot" style={{ animation: 'pop .3s var(--ease)' }}>
          {x.tag === 'Your piece' && s.favourite?.image ? <img src={s.favourite.image} alt="" style={{ maxHeight: 96, maxWidth: 110, objectFit: 'contain' }} /> : <Garment kind={x.kind} color={x.missing ? '#CFCBD8' : x.color} size={x.kind === 'shoe' || x.kind === 'bag' ? 84 : 96} />}
          <small>{x.tag === 'Your piece' ? <Tag color="lavender">Your piece</Tag> : x.missing ? 'Suggested' : x.name}</small>
        </div>
      ))}
      <span className="caption">{look.caption}</span>
    </div>
  );
}

function StyleTabs({ value, onChange, first }: { value: string; onChange: (v: (typeof THREE)[number]) => void; first: string }) {
  return (
    <>
      <div className="segmented" role="tablist">
        {[...THREE].sort((a, b) => (a === first ? -1 : b === first ? 1 : 0)).map((k) => <button key={k} role="tab" aria-selected={value === k} onClick={() => onChange(k)}>{k}</button>)}
      </div>
      <p className="first-note"><i />Your style first</p>
    </>
  );
}

export function ThreeStyles() {
  const { s, set, go } = useApp();
  const first = topThree(s);
  const { saveLook, seeStyle } = useApp();
  useEffect(() => { seeStyle(s.activeStyle); }, [s.activeStyle, seeStyle]);
  const save = () => { saveLook(s.activeStyle); go('j/saved'); };
  return (
    <JourneyShell step={3} stepLabel="One piece"
      footer={<>
        <div className="row"><Button variant="secondary" full={false} style={{ width: 130 }} onClick={() => go('j/alt-notforme')}>Not for me</Button><Button onClick={save}>Save this look</Button></div>
        <p style={{ textAlign: 'center', font: '400 12px var(--mono)', color: 'var(--grey-600)' }}>+{XP.look} XP when you save</p>
      </>}>
      <h2 className="j-title">Same piece, 3 new ways</h2>
      <StyleTabs value={s.activeStyle} first={first} onChange={(v) => set({ activeStyle: v })} />
      <LookPanel style={s.activeStyle} />
    </JourneyShell>
  );
}

export function NotForMe() {
  const { s, set, go, back, grant, unlock } = useApp();
  const rejected = s.activeStyle;
  const top = topThree(s);
  const towards = rejected === top ? THREE.find((x) => x !== rejected)! : top;
  const done = useRef(false);
  const applied = true;
  useEffect(() => {
    if (done.current) return;
    done.current = true;
    set((p) => ({ rejected: { ...p.rejected, [rejected]: (p.rejected[rejected] ?? 0) + 10 } }));
    grant('feedback', XP.feedback, 'Thanks for the feedback');
    unlock('honest');
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const nextStyle = THREE[(THREE.indexOf(rejected) + 1) % 3];
  return (
    <JourneyShell step={3} stepLabel="One piece" alt footer={<Button onClick={() => { set({ activeStyle: nextStyle }); go('j/styles', { replace: true }); }}>See the next style</Button>}>
      <h2 className="j-title">Same piece, 3 new ways</h2>
      <StyleTabs value={rejected} first={top} onChange={() => undefined} />
      <LookPanel style={rejected} dim />
      {applied && (
        <div className="dark-toast" style={{ marginTop: 14 }} role="status">
          <span className="ck"><Icon name="check" size={16} stroke={2.6} /></span>
          <span>Got it: less {STYLE_LABEL[rejected]}, more {STYLE_LABEL[towards]}.<small>Your style profile is updated.</small></span>
          <button className="undo" onClick={() => { set((p) => ({ rejected: { ...p.rejected, [rejected]: Math.max(0, (p.rejected[rejected] ?? 0) - 10) } })); back(); }}>Undo</button>
        </div>
      )}
    </JourneyShell>
  );
}

/* ================= S11 Saved ================= */
export function Saved() {
  const { s, go } = useApp();
  return (
    <JourneyShell step={4} stepLabel="Your reward" hideBack
      footer={<><Button variant="secondary" onClick={() => go('j/streak')}>Plan it in my Planner</Button><Button onClick={() => go('j/level')}>Continue</Button></>}>
      <div className="dark-toast"><span className="ck"><Icon name="check" size={16} stroke={2.6} /></span>Saved to your outfits</div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', margin: '20px 0 12px' }}>
        <h2 className="j-title" style={{ margin: 0 }}>{STYLE_LABEL[s.activeStyle]} look</h2>
        <XpChip amount={XP.look} />
      </div>
      <LookPanel style={s.activeStyle} />
    </JourneyShell>
  );
}

/* ================= S12 Level ================= */
export function Level() {
  const { s, set, go } = useApp();
  const lv = levelInfo(s.xp);
  const [w, setW] = useState(0);
  useEffect(() => { set({ journeyDone: true }); const t = setTimeout(() => setW(lv.progress), 120); return () => clearTimeout(t); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const owned = ownedPieces(s).slice(0, 2);
  return (
    <JourneyShell step={4} stepLabel="Your reward" hideBack bg="var(--lavender-tint)"
      footer={<><Button onClick={() => go('j/favourite')}>Add another piece</Button><Button variant="text" onClick={() => go('j/streak')}>See my weekly streak</Button></>}>
      <Confetti />
      <h2 className="j-title pop-in" style={{ fontSize: 42 }}>Level up!</h2>
      <p className="j-sub" style={{ color: 'var(--ink)' }}>You styled 1 piece 3 ways, without buying anything.</p>
      <div className="level-card" style={{ transform: 'rotate(-3deg)', margin: '8px 10px 0' }}>
        <div className="k">LEVEL {lv.level}</div>
        <h2>{lv.name}</h2>
        <div style={{ display: 'flex', gap: 14, alignItems: 'end', justifyContent: 'center', margin: '6px 0 22px' }}>
          {s.favourite && <Garment kind={s.favourite.kind} color={s.favourite.color === C.ink ? C.lavender : s.favourite.color} size={70} />}
          {owned.map((o) => <Garment key={o.id} kind={o.kind} color={o.color} size={o.kind === 'shoe' ? 60 : 70} />)}
        </div>
        <div className="xpbar"><i style={{ width: `${w * 100}%` }} /></div>
        <div className="xp-row"><span><CountUp from={lv.min} to={s.xp} ms={1100} /> / {lv.max} XP</span><span>Next: {lv.next?.name ?? 'Max level'}</span></div>
      </div>
      <div className="badge-row">{s.badges.map((b, i) => <span key={b} className="pop-in" style={{ background: badge(b).color, animationDelay: `${400 + i * 120}ms` }} title={badge(b).name}><Icon name={badge(b).icon} size={18} /></span>)}</div>
      <p style={{ textAlign: 'center', font: '400 12px var(--mono)', color: 'var(--grey-600)', marginTop: 8 }}>{s.badges.length} badges earned</p>
    </JourneyShell>
  );
}

/* ================= S13 Streak ================= */
export function WeekDots({ onToday }: { onToday?: () => void }) {
  const { s } = useApp();
  return (
    <div className="week">
      {WEEKDAYS.map((d, i) => {
        const done = s.wornDays.includes(i);
        const isToday = i === TODAY;
        const cls = done ? 'done' : isToday ? 'today' : i > TODAY ? 'future' : '';
        const inner = <><span key={done ? 'd' : 'n'}>{done ? <Icon name="check" size={16} stroke={2.6} /> : isToday ? <Icon name="camera" size={16} /> : null}</span>{d}</>;
        return isToday && !done && onToday
          ? <button key={i} className={cls} onClick={onToday} aria-label="I'm wearing an outfit today">{inner}</button>
          : <div key={i} className={cls} aria-label={done ? `${d}: outfit worn` : undefined}>{inner}</div>;
      })}
    </div>
  );
}

export function Streak() {
  const { s, go, closeJourney, wearOutfit } = useApp();
  const wornToday = s.wornDays.includes(TODAY);
  const cam = useRef<HTMLInputElement>(null);
  const takePicture = () => cam.current?.click();
  const onPhoto = (f?: File) => {
    if (!f) return;
    const r = new FileReader();
    r.onload = () => wearOutfit(String(r.result), true);
    r.readAsDataURL(f);
  };
  const today = s.selfies.find((x) => x.day === TODAY);
  return (
    <JourneyShell step={4} stepLabel="Your reward"
      footer={<>
        {!wornToday && <Button icon={<Icon name="camera" size={20} />} onClick={takePicture}>Take a picture</Button>}
        <Button variant={wornToday ? 'primary' : 'secondary'} onClick={() => { closeJourney(); setTimeout(() => go('agenda'), 0); }}>Plan Saturday's outfit</Button>
      </>}>
      <input ref={cam} type="file" accept="image/*" capture="user" hidden onChange={(e) => onPhoto(e.target.files?.[0])} />
      {wornToday && <Confetti n={26} />}
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <span style={{ width: 48, height: 48, borderRadius: 12, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--orange)' }}><Icon name="flame" size={28} fill="currentColor" /></span>
        <h2 className="j-title" style={{ margin: 0 }}>{s.streakWeeks}-week streak</h2>
      </div>
      <p className="j-sub" style={{ marginTop: 10 }}>{wornToday ? 'Today is checked. Your outfit selfie is saved.' : 'Wearing your outfit today? Take a picture to check today.'}</p>
      <WeekDots onToday={takePicture} />
      {today && (
        <div className="today-shot pop-in">
          <img src={today.image} alt="Your outfit today" />
          <span><b>Today’s fit</b><small>{today.caption}</small></span>
          <Tag color="lime">+{XP.worn} XP</Tag>
        </div>
      )}
      <div style={{ margin: '12px 0 16px' }}><Tag color="lavender" style={{ height: 28, background: 'var(--lavender-light)', fontSize: 12 }}>❄ {s.freezes} freeze left · no guilt</Tag></div>
      <div className="card" style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
        <div style={{ flex: 1 }}>
          <p className="eyebrow">This week</p>
          <b style={{ display: 'block', font: '700 16px/1.3 var(--sans)', margin: '6px 0 12px' }}>Style your {s.favourite?.name.toLowerCase() ?? 'favourite piece'} 3 more ways</b>
          <div style={{ display: 'flex', gap: 6, alignItems: 'center', font: '400 12px var(--mono)' }}>
            {[0, 1, 2].map((i) => <span key={i} style={{ width: 16, height: 16, borderRadius: '50%', background: i < Math.min(3, s.savedLooks.length) ? 'var(--lime)' : 'var(--grey-50)', boxShadow: 'inset 0 0 0 1.2px var(--ink)' }} />)}
            &nbsp;{Math.min(3, s.savedLooks.length)} of 3
          </div>
        </div>
        {s.favourite && <Garment kind={s.favourite.kind} color={s.favourite.color} size={64} />}
      </div>
    </JourneyShell>
  );
}

/* ================= A1 Mixed profile ================= */
export function AltMixed() {
  const { set, go, likes, s } = useApp();
  return (
    <JourneyShell step={1} stepLabel="Your vibe · done" alt
      footer={<><Button variant="secondary" disabled={s.extraRound} onClick={() => { set({ extraRound: true }); go('j/swipe', { replace: true }); }}>Swipe 5 more looks</Button><Button onClick={() => go('j/basics')}>Tick my basics</Button></>}>
      <div className="profile-card">
        <div className="k">YOUR STYLE</div>
        <h2>A mix of styles</h2>
        <p>We'll learn as you go.</p>
        <div className="gar" style={{ display: 'flex', gap: 6 }}><Garment kind="tee" color="#fff" size={44} /><Garment kind="hoodie" color={C.lavender} size={50} /></div>
      </div>
      <p className="j-sub" style={{ marginTop: 18, color: 'var(--ink)' }}>You liked {likes} looks out of {looksFor(s).length}. That's fine: your profile gets sharper every time you use Whering.</p>
      <div className="chips-wrap">{['Casual', 'Minimal', 'Streetwear'].map((c) => <Chip key={c} tone="soft">{c}</Chip>)}</div>
    </JourneyShell>
  );
}

/* ================= A3 Demo outfit ================= */
export function AltDemo() {
  const { s, set, go } = useApp();
  const owned = ownedPieces(s);
  const base = owned.find((o) => o.category === 'top') ?? owned[0] ?? { ...BASICS[0], state: 'owned' as const };
  const items = [base, ...owned.filter((o) => o.id !== base.id).slice(0, 2)];
  return (
    <JourneyShell step={3} stepLabel="One piece" alt
      footer={<Button onClick={() => { set({ favourite: { id: base.id, name: base.name, kind: base.kind, color: base.color, category: base.category }, activeStyle: topThree(s) }); go('j/styles'); }}>Continue with this outfit</Button>}>
      <h2 className="j-title">A first outfit from your basics</h2>
      <div className="card" style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center', minHeight: 220, marginTop: 12 }}>
        {items.map((o) => <div key={o.id} style={{ display: 'grid', placeItems: 'center', gap: 8 }}><Garment kind={o.kind} color={o.color} size={o.kind === 'shoe' ? 76 : 86} /><Tag color="lime">Owned</Tag></div>)}
      </div>
      <button className="action-card" style={{ marginTop: 14, background: 'var(--lavender-tint)', boxShadow: 'none' }} onClick={() => go('j/favourite')}>
        <span style={{ flex: 1 }}><b>Make it yours</b><small>Add one piece you love and we'll style it 3 ways.</small></span>
        <span className="round-dark"><Icon name="plus" size={20} /></span>
      </button>
    </JourneyShell>
  );
}
