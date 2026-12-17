import { useState } from 'react';
import { Icon } from '../../ui/Icon';
import { Garment, PhotoImg } from '../../ui/Garment';
import { StreakPill, XpPill } from '../../ui/Celebrations';
import { FEED_ITEMS, MOODBOARDS, OUTFIT_POSTS, PEOPLE, SELFIES } from '../../photos';
import type { ItemScope } from '../../photos';
import { Avatar, Button, Chip, Doodles, StatusBar, Tag, TabBar } from '../../ui/kit';
import { buildLook, levelInfo, ownedPieces, topThree, useApp } from '../../store';
import { C, THREE } from '../../data';
import { badge } from '../../xp';
import { WeekDots } from '../journey/Journey';
import type { ThreeStyle } from '../../data';

const completion = (n: number) => Math.min(100, 30 + n * 5);

/* ================= HOME (Community) ================= */
const FEEDS = ['For You', 'Outfits', 'Moodboards', 'Items', 'Outfit Selfies', 'Style Submissions'] as const;
type Feed = (typeof FEEDS)[number];
const SCOPES = [['all', 'All'], ['wardrobe', 'Wardrobe'], ['wishlist', 'Wishlist'], ['friends', 'Friends only']] as const;

function Who({ i, sub }: { i: number; sub?: string }) {
  const p = PEOPLE[i];
  return (
    <div className="feed-head">
      <span className="mini-av" style={{ background: p.color }}>{p.name[0]}</span>
      <div style={{ flex: 1 }}><b>{p.name}</b> <span style={{ color: 'var(--grey-600)' }}>{p.handle}</span>{sub && <small>{sub}</small>}</div>
    </div>
  );
}

function LikeButton({ base, id }: { base: number; id: string }) {
  const { s, likePost } = useApp();
  const [on, setOn] = useState(s.likedPosts.includes(id));
  return (
    <button className={`like${on ? ' on' : ''}`} onClick={() => { if (!on) likePost(id); setOn((v) => !v); }} aria-pressed={on} aria-label="Like">
      <Icon name="heart" size={22} fill={on ? 'var(--pink)' : 'none'} color={on ? 'var(--pink)' : 'currentColor'} />
      <span>{base + (on ? 1 : 0)}</span>
    </button>
  );
}

function OutfitPost({ post, i }: { post: (typeof OUTFIT_POSTS)[number]; i: number }) {
  const [burst, setBurst] = useState(0);
  const { likePost, showToast } = useApp();
  return (
    <article className="feed-card rise" style={{ animationDelay: `${i * 70}ms` }}>
      <Who i={post.who} sub="suggested for you" />
      <div className="post-photo" onDoubleClick={() => { setBurst((b) => b + 1); likePost(post.id); }}>
        <PhotoImg id={post.photo} w="100%" h={360} radius={10} alt={post.caption} />
        {burst > 0 && <span key={burst} className="burst"><Icon name="heart" size={84} fill="#fff" color="#fff" /></span>}
        <div className="post-tags">{post.tags.map((t) => <Tag key={t} color="white">{t}</Tag>)}</div>
      </div>
      <p className="post-cap">{post.caption}</p>
      <div className="post-actions"><LikeButton base={post.likes} id={post.id} /><span style={{ display: 'flex', gap: 4 }}><button className="icon-btn" aria-label="Save to moodboard" onClick={() => showToast('Saved to your moodboard')}><Icon name="board" /></button><button className="icon-btn" aria-label="Share" onClick={() => showToast('Link copied, send it to a friend')}><Icon name="send" /></button></span></div>
    </article>
  );
}

export function Home() {
  const { s, set, go, showToast } = useApp();
  const [feed, setFeed] = useState<Feed>('For You');
  const [scope, setScope] = useState<'all' | ItemScope>('all');
  const owned = ownedPieces(s).length + s.myPieces.length;
  const items = FEED_ITEMS.filter((x) => scope === 'all' || x.scope === scope);
  const { likePost } = useApp();
  const [saved, setSaved] = useState<string[]>([]);
  const [wish, setWish] = useState<string[]>(FEED_ITEMS.filter((x) => x.scope === 'wishlist').map((x) => x.id));
  const toggleSave = (id: string) => { setSaved((v) => (v.includes(id) ? v.filter((x) => x !== id) : [...v, id])); showToast(saved.includes(id) ? 'Removed from your moodboards' : 'Moodboard saved'); };
  const toggleWish = (id: string) => { setWish((v) => (v.includes(id) ? v.filter((x) => x !== id) : [...v, id])); showToast(wish.includes(id) ? 'Removed from your wishlist' : 'Added to your wishlist'); };
  const selfies = [...s.selfies.filter((x) => x.shared).map((x) => ({ key: x.id, img: x.image, mine: true, cap: x.caption })), ...SELFIES.map((ph, i) => ({ key: ph, img: ph, mine: false, cap: '', i }))];
  return (
    <div className="screen app-screen">
      {!s.introSeen && !s.journeyDone && (
        <div className="sheet-wrap intro">
          <div className="scrim" onClick={() => set({ introSeen: true })} />
          <div className="intro-sheet" role="dialog" aria-label="Your outfit of the day">
            <div className="intro-words" aria-hidden="true">
              <svg className="blob b1" viewBox="0 0 100 100"><circle cx="50" cy="50" r="50" /></svg>
              <svg className="blob b2" viewBox="0 0 100 120"><path d="M50 0C62 22 100 50 100 78a50 42 0 0 1-100 0C0 50 38 22 50 0z" /></svg>
              <svg className="blob b3" viewBox="0 0 120 100"><path d="M60 100C30 82 0 62 0 34 0 14 16 0 34 0c12 0 21 6 26 15C65 6 74 0 86 0c18 0 34 14 34 34 0 28-30 48-60 66z" /></svg>
              <span className="w1">SWIPE YOUR VIBE</span>
              <span className="w2">TICK BASICS</span>
              <span className="w3">ONE PIECE</span>
              <span className="w4">three looks</span>
              <span className="w5">WEAR IT</span>
              <span className="w6">SNAP IT</span>
            </div>
            <h3>Your outfit of the day</h3>
            <p>Style the piece you never wear in 3 new looks, with clothes you already own.</p>
            <div className="intro-btns">
              <button className="later" onClick={() => set({ introSeen: true })}>Maybe later</button>
              <button className="go" onClick={() => { set({ introSeen: true }); go('j/wear'); }}>Let's go</button>
            </div>
          </div>
        </div>
      )}
      <div style={{ background: 'var(--grey-50)' }}><StatusBar /></div>
      <div className="home-head">
        <Avatar size={52} pct={completion(owned)} />
        <h1 className="serif-l">Hey Léa!</h1>
        <StreakPill onClick={() => go('progress')} />
        <XpPill onClick={() => go('progress')} />
        <button className="icon-btn" aria-label="Notifications" style={{ width: 36 }} onClick={() => showToast(s.selfies.length ? 'Emma hyped your outfit selfie 🙌' : 'No new notifications')}><Icon name="bell" /></button>
      </div>
      <div className="scroll">
        <div className="shortcuts">
          <button className="shortcut hot" onClick={() => go(s.journeyDone ? 'j/favourite' : 'j/welcome')}>
            <span className="c pulse"><Icon name="journey" size={28} stroke={2} /></span>
            Style Journey
            <span className="new"><Tag color="ink">NEW</Tag></span>
          </button>
          {[['upload', 'Upload'], ['tee', 'Create'], ['calendar', 'Plan'], ['chart', 'Review']].map(([i, l]) => (
            <button key={l} className="shortcut" onClick={() => (l === 'Plan' ? go('agenda') : l === 'Create' ? go('style') : l === 'Review' ? go('progress') : go('j/favourite'))}>
              <span className="c"><Icon name={i} /></span>{l}
            </button>
          ))}
        </div>
        <div className="chip-row" role="tablist">
          {FEEDS.map((c) => <Chip key={c} selected={feed === c} onClick={() => setFeed(c)}>{c}</Chip>)}
        </div>
        {feed === 'Items' && (
          <div className="scope-row" role="tablist">
            {SCOPES.map(([k, l]) => <button key={k} role="tab" aria-selected={scope === k} onClick={() => setScope(k)}>{l}</button>)}
          </div>
        )}
        {!s.homeBannerClosed && feed === 'For You' && (
          <div className="promo">
            <div className="tile floaty"><Garment kind="tank" color={C.ink} size={30} drawn /><Garment kind="jeans" color={C.denim} size={30} drawn /></div>
            <div>
              <h3>{s.journeyDone ? 'Style another piece' : 'Style Journey is here'}</h3>
              <p>{s.journeyDone ? 'Every piece you add unlocks 3 new looks.' : 'Find your style in 2 minutes, from one piece you already own.'}</p>
              <Button size="s" full={false} onClick={() => go(s.journeyDone ? 'j/favourite' : 'j/welcome')} style={{ height: 38, padding: '0 22px', fontSize: 15 }}>
                {s.journeyDone ? 'Add a piece' : 'Start my Style Journey'}
              </Button>
            </div>
            <button className="icon-btn x" aria-label="Dismiss" onClick={() => set({ homeBannerClosed: true })}><Icon name="close" size={20} /></button>
          </div>
        )}

        <div key={feed + scope}>
          {feed === 'For You' && OUTFIT_POSTS.slice(0, 4).map((p, i) => <OutfitPost key={p.id} post={p} i={i} />)}

          {feed === 'Outfits' && (
            <div className="masonry">
              {OUTFIT_POSTS.map((p, i) => (
                <button key={p.id} className={`tile-card rise${s.likedPosts.includes(p.id) ? ' liked' : ''}`} style={{ animationDelay: `${i * 60}ms` }} onClick={() => likePost(p.id)} aria-label={`Like: ${p.caption}`}>
                  <PhotoImg id={p.photo} w="100%" h={i % 3 === 0 ? 250 : 200} radius={10} alt={p.caption} />
                  {s.likedPosts.includes(p.id) && <span className="corner"><Icon name="heart" size={16} fill="var(--pink)" color="var(--pink)" /></span>}
                  <div className="tile-meta"><span className="mini-av xs" style={{ background: PEOPLE[p.who].color }}>{PEOPLE[p.who].name[0]}</span>{p.caption}</div>
                </button>
              ))}
            </div>
          )}

          {feed === 'Moodboards' && (
            <div style={{ display: 'grid', gap: 12, padding: '0 18px' }}>
              {MOODBOARDS.map((m, i) => (
                <div key={m.id} className="mood rise" style={{ animationDelay: `${i * 80}ms` }}>
                  <div className="mood-grid">{m.photos.map((ph, j) => <PhotoImg key={j} id={ph} w="100%" h={j === 0 ? 220 : 106} radius={8} />)}</div>
                  <div className="mood-meta"><div><b>{m.title}</b><small>by {PEOPLE[m.who].name} · {m.photos.length + 8} pins</small></div><Button size="s" variant={saved.includes(m.id) ? 'dark' : 'secondary'} full={false} onClick={() => toggleSave(m.id)}>{saved.includes(m.id) ? 'Saved' : 'Save'}</Button></div>
                </div>
              ))}
            </div>
          )}

          {feed === 'Items' && (items.length ? (
            <div className="wgrid">
              {items.map((x, i) => (
                <div key={x.id} className="item-card rise" style={{ animationDelay: `${i * 50}ms` }}>
                  <div style={{ position: 'relative' }}>
                    <PhotoImg id={x.photo} w="100%" h={170} radius={10} alt={x.name} />
                    {x.scope !== 'wardrobe' && <button className="corner heart-btn" style={x.scope === 'friends' ? { left: 8, right: 'auto' } : undefined} aria-pressed={wish.includes(x.id)} aria-label="Wishlist" onClick={() => toggleWish(x.id)}><Icon name="heart" size={16} fill={wish.includes(x.id) ? 'var(--pink)' : 'none'} color="var(--pink)" /></button>}
                    {x.scope === 'friends' && x.who !== undefined && <span className="corner av" style={{ background: PEOPLE[x.who].color }}>{PEOPLE[x.who].name[0]}</span>}
                    {x.scope === 'wardrobe' && <span className="corner tagc"><Tag color="lime">Mine</Tag></span>}
                  </div>
                  <b>{x.name}</b>
                  <small>{x.brand}{x.scope === 'friends' && x.who !== undefined ? ` · ${PEOPLE[x.who].name}'s` : ''}</small>
                </div>
              ))}
            </div>
          ) : <div className="empty"><h3>Nothing here yet</h3></div>)}

          {(feed === 'Outfit Selfies' || feed === 'Style Submissions') && (
            <div className="wgrid">
              {(feed === 'Outfit Selfies' ? selfies : selfies.filter((x) => !x.mine)).map((x, i) => (
                <button key={x.key} className={`tile-card rise${s.likedPosts.includes(x.key) ? ' liked' : ''}`} style={{ animationDelay: `${i * 60}ms` }} onClick={() => !x.mine && likePost(x.key)}>
                  {x.mine ? <img className="photo loaded" src={x.img} alt="My outfit selfie" style={{ width: '100%', height: 230, borderRadius: 10 }} /> : <PhotoImg id={x.img} w="100%" h={230} radius={10} />}
                  {s.likedPosts.includes(x.key) && <span className="corner"><Icon name="heart" size={16} fill="var(--pink)" color="var(--pink)" /></span>}
                  <div className="tile-meta">{x.mine ? <><span className="mini-av xs" style={{ background: 'var(--pink)' }}>L</span>You · today</> : <><span className="mini-av xs" style={{ background: PEOPLE[i % 5].color }}>{PEOPLE[i % 5].name[0]}</span>{feed === 'Outfit Selfies' ? 'Today’s fit' : 'Style me for a date'}</>}</div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
      <TabBar />
    </div>
  );
}

/* ================= AGENDA ================= */
export function Agenda() {
  const { s, go, showToast } = useApp();
  const [day, setDay] = useState(1);
  const [open, setOpen] = useState(false);
  const days = [['M', 14], ['T', 15], ['W', 16], ['T', 17], ['F', 18], ['S', 19], ['S', 20]] as const;
  const look = s.savedLooks.length ? buildLook(s, s.savedLooks[s.savedLooks.length - 1].style) : null;
  return (
    <div className="screen app-screen">
      <div className="scroll" style={{ background: 'var(--grey-50)' }}>
        <div className="agenda-top">
          <StatusBar />
          <div className="pill-row">
            <span className="wpill"><Icon name="location" size={18} /> Paris, France</span>
            <span style={{ display: 'flex', gap: 10, alignItems: 'center' }}><button className="icon-btn" style={{ width: 36 }} aria-label="Back to today" onClick={() => setDay(1)}><Icon name="calendar" /></button><span className="wpill" style={{ height: 32, fontFamily: 'var(--mono)' }}><Icon name="bolt" size={16} />{s.savedLooks.length}</span></span>
          </div>
          <div className="weekstrip">
            {days.map(([d, n], i) => (
              <button key={i} className={i === day ? 'sel' : ''} onClick={() => setDay(i)} aria-pressed={i === day}>
                <b style={{ fontWeight: i === 1 ? 700 : 400 }}>{d}</b>
                <span className="num">{n}</span>
                <span className={`dot${(i === 5 && s.savedLooks.length) ? ' on' : ''}`} />
              </button>
            ))}
          </div>
        </div>
        <div className="agenda-sheet" style={{ paddingBottom: 120 }}>
          <div className="weather">
            <button className="w" onClick={() => setOpen((v) => !v)} aria-expanded={open}><Icon name="cloud" color="#9E9EA3" fill="#C9C9C9" /> <b>11°C</b> <span style={{ color: 'var(--grey-200)' }}>|</span> Feels like 10°C <span style={{ marginLeft: 'auto', transform: open ? 'rotate(180deg)' : 'none', transition: 'transform .2s' }}><Icon name="chevronDown" size={18} /></span></button>
            <button className="f" aria-label="Filters" onClick={() => showToast('Looks adapted to: rain, 11°C, casual day')}><Icon name="sliders" /></button>
          </div>
          <button className="streak-card" onClick={() => go('j/streak')}>
            <span className="sc-head"><span className="sc-flame"><Icon name="flame" size={20} fill="currentColor" /></span><b>{s.streakWeeks}-week streak</b><small>{s.wornDays.length}/7 days</small><Icon name="chevronRight" size={18} /></span>
            <WeekDots />
          </button>
          {open && <div className="hours rise">{[['9h', 9], ['12h', 12], ['15h', 13], ['18h', 10], ['21h', 8]].map(([h, t]) => <span key={h}><small>{h}</small><Icon name="cloud" size={18} color="#9E9EA3" /><b>{t}°</b></span>)}</div>}
          {look && day === 5 ? (
            <div className="card" style={{ background: 'var(--grey-50)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}><span className="eyebrow">Saturday · planned</span><Tag color="lavender">{s.savedLooks[s.savedLooks.length - 1].style}</Tag></div>
              <div style={{ display: 'flex', justifyContent: 'center', gap: 14, alignItems: 'center', padding: '22px 0' }}>
                {look.slots.filter((x) => !x.missing).map((x) => <Garment key={x.key} kind={x.kind} color={x.color} photo={x.photo} size={70} />)}
              </div>
              <p className="body" style={{ textAlign: 'center' }}>{look.caption}</p>
            </div>
          ) : (
            <div className="card" style={{ background: 'var(--grey-50)', textAlign: 'center', padding: '22px 20px', position: 'relative' }}>
              <span style={{ position: 'absolute', right: 12, top: 10, fontSize: 12, color: 'var(--grey-600)' }}>Beta</span>
              <div className="petals" aria-hidden>{Array.from({ length: 8 }).map((_, i) => <i key={i} style={{ transform: `rotate(${i * 45}deg)` }} />)}</div>
              <h2 style={{ font: '400 26px/1.15 var(--serif)' }}>Outfits picked<br />without AI</h2>
              <p className="body" style={{ margin: '12px 0 18px', color: 'var(--ink)' }}>Want new looks? Built with style logic and adapted to the weather. Otherwise, we just show your existing looks.</p>
              <Button onClick={() => go(s.journeyDone ? 'style' : 'j/welcome')}>{s.journeyDone ? 'See my looks' : 'See new looks'}</Button>
              <Button variant="text" onClick={() => setDay(5)}>{s.savedLooks.length ? 'See Saturday' : 'No thanks'}</Button>
            </div>
          )}
        </div>
      </div>
      <TabBar />
    </div>
  );
}

/* ================= STYLE ================= */
export function Style() {
  const { s, go, saveLook, showToast } = useApp();
  const [view, setView] = useState(1);
  const [tab, setTab] = useState<'Dress Me' | 'Canvas' | 'Moodboard' | '1 Piece'>(s.favourite ? '1 Piece' : 'Dress Me');
  const [style, setStyle] = useState<ThreeStyle>(s.favourite ? topThree(s) : 'streetwear');
  const look = buildLook(s, style);
  const fav = look.slots[0];
  const others = look.slots.slice(1);
  const missing = others.find((x) => x.missing);
  const present = others.filter((x) => !x.missing);
  return (
    <div className="screen app-screen">
      <StatusBar />
      <div className="style-head"><h1 className="serif-l">Style</h1></div>
      <div className="toptabs" role="tablist">
        {(['Dress Me', 'Canvas', 'Moodboard', '1 Piece'] as const).map((t) => (
          <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)}>
            {t}{t === '1 Piece' && <span className="new"><Tag color="ink">NEW</Tag></span>}
          </button>
        ))}
      </div>
      <div className="scroll">
        {tab === '1 Piece' && (s.favourite ? (
          <>
            <div className="style-tools">
              <button className="dark-sq" aria-label="Filters" onClick={() => showToast('Filter: only pieces I own')}><Icon name="sliders" /></button>
              <Button size="s" full={false} style={{ height: 40, padding: '0 26px', fontSize: 17 }} onClick={() => saveLook(style)}>Save</Button>
            </div>
            <div className="style-chips">
              {THREE.map((k) => <button key={k} className="style-chip" aria-pressed={style === k} onClick={() => setStyle(k)}>{k}</button>)}
            </div>
            <div className="canvas">
              <div className="ghost">{present[1] && <Garment kind={present[1].kind} color={present[1].color} photo={present[1].photo} size={80} />}</div>
              <div className="mid">
                <div className="piece"><span className="pin"><Icon name="pin" size={18} /></span><Garment kind={fav.kind} color={fav.color} size={112} /><span className="your-piece">YOUR PIECE</span></div>
                {present[0] && <div className="piece"><span className="pin"><Icon name="pin" size={18} /></span><Garment kind={present[0].kind} color={present[0].color} photo={present[0].photo} size={110} /></div>}
              </div>
              <div>{missing ? (
                <div className="got-one"><Garment kind={missing.kind} color="#D9D6E0" size={44} />Got one like this?</div>
              ) : present[2] ? <Garment kind={present[2].kind} color={present[2].color} photo={present[2].photo} size={70} /> : null}</div>
            </div>
            <p className="caption-mono">{fav.name} + {present.map((p) => 'your ' + p.name.toLowerCase()).join(' + ') || 'your basics'}</p>
            <div style={{ height: 70 }} />
          </>
        ) : (
          <div className="empty">
            <Doodles />
            <div className="collage"><div><Garment kind="tank" color={C.ink} size={70} /></div><div><Garment kind="jeans" color={C.denim} size={80} /></div><div><Garment kind="shoe" color="#fff" size={70} /></div></div>
            <h3>One piece, many looks</h3>
            <p>Pick one piece you love and we'll style it 3 ways with what you already own.</p>
            <Button onClick={() => go('j/welcome')}>Start my Style Journey</Button>
          </div>
        ))}
        {tab === 'Dress Me' && (
          <>
            <div className="style-tools"><button className="dark-sq" aria-label="Filters" onClick={() => showToast('Filter: only pieces I own')}><Icon name="sliders" /></button><Button size="s" full={false} style={{ height: 40, padding: '0 20px', fontSize: 16 }} onClick={() => showToast('Add a top and a bottom first')}>Save</Button></div>
            <p className="ph-mono">Add Tops</p>
            <p className="ph-mono">Add Bottoms</p>
            <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'end', padding: '0 10px' }}>
              {ownedPieces(s).filter((p) => p.category === 'shoes').concat().slice(0, 1).map((p) => <Garment key={p.id} kind={p.kind} color={p.color} photo={p.photo} size={90} />)}
              {!ownedPieces(s).some((p) => p.category === 'shoes') && <p className="ph-mono" style={{ padding: 0 }}>Add Shoes</p>}
            </div>
          </>
        )}
        {tab === 'Canvas' && (
          <div className="canvas-area">
            <div className="ctrls"><button className="round-dark" aria-label="Undo" onClick={() => showToast('Nothing to undo yet')}><Icon name="back" size={18} /></button><Button size="s" full={false} style={{ height: 36 }} onClick={() => showToast('Add items to your canvas first')}>Save</Button><button className="round-dark" aria-label="Clear canvas" onClick={() => showToast('Canvas cleared')}><Icon name="refresh" size={18} /></button></div>
          </div>
        )}
        {tab === 'Moodboard' && (
          <div className="empty">
            <Doodles />
            <div className="collage"><div style={{ background: 'var(--lavender-light)' }} /><div style={{ background: 'var(--peach)' }} /><div style={{ background: 'var(--grey-100)' }} /></div>
            <Tag color="orange" style={{ position: 'absolute', top: 40, left: 46, boxShadow: 'inset 0 0 0 1px var(--ink)' }}>CELEB INSPO</Tag>
            <h3>All your inspiration in one place</h3>
            <p>Save the looks you love in a Moodboard, then pin them to your Canvas while you build an outfit.</p>
          </div>
        )}
      </div>
      {tab === 'Canvas' ? (
        <button className="black-bar" style={{ position: 'absolute', left: 0, right: 0, bottom: 86, width: '100%' }} onClick={() => go('wardrobe')}>Add items</button>
      ) : (
        <div className="dock"><div className="views">{['layers1', 'layers2', 'layers3'].map((ic, i) => <button key={ic} className={view === i ? 'on' : ''} aria-pressed={view === i} aria-label={`Layout ${i + 1}`} onClick={() => setView(i)}><Icon name={ic} size={22} /></button>)}</div><button className="dark-sq" style={{ width: 40, height: 40 }} aria-label="Shuffle" onClick={() => { if (tab === '1 Piece' && s.favourite) { const next = THREE.filter((x) => x !== style)[Math.floor(Math.random() * 2)]; setStyle(next); } else showToast('Shuffle needs a few items first'); }}><Icon name="dice" size={22} /></button></div>
      )}
      <TabBar />
    </div>
  );
}

/* ================= WARDROBE ================= */
export function Wardrobe() {
  const { s, go, set, showToast } = useApp();
  const [ptab, setPtabState] = useState(s.wardrobeTab || 'Items');
  const setPtab = (t: string) => { setPtabState(t); set({ wardrobeTab: t }); };
  const [cat, setCat] = useState('All');
  const owned = ownedPieces(s);
  const items = [...[...s.myPieces].reverse().map((p) => ({ ...p, state: 'owned' as const, fav: true })), ...owned.map((o) => ({ ...o, fav: false }))];
  const lv = levelInfo(s.xp);
  const filtered = items.filter((i) => cat === 'All' || (cat === 'Tops' && i.category === 'top') || (cat === 'Bottoms' && i.category === 'bottom') || (cat === 'Basics' && !i.fav));
  return (
    <div className="screen app-screen wardrobe">
      <div className="scroll" style={{ position: 'relative' }}>
        <div className="wardrobe-band" />
        <div style={{ position: 'relative' }}><StatusBar /></div>
        <div style={{ position: 'absolute', right: 8, top: 54 }}><button className="icon-btn" aria-label="More" onClick={() => showToast('Share profile · Settings')}><Icon name="more" /></button></div>
        <div className="profile-box">
          <div className="av"><Avatar size={92} pct={completion(items.length)} /></div>
          <div className="acts"><button aria-label="Lookbooks" onClick={() => setPtab('Lookbooks')}><Icon name="bookmark" size={20} /></button><button aria-label="Looks" onClick={() => setPtab('Looks')}><Icon name="grid" size={20} /></button><button aria-label="My progress" onClick={() => go('progress')}><Icon name="chart" size={20} /></button></div>
          <h2>Léa</h2>
          <p className="handle">@lea.styles</p>
          <div className="ptabs" role="tablist">
            {[['Items', items.length], ['Looks', s.savedLooks.length], ['Selfies', s.selfies.length], ['Lookbooks', 0]].map(([l, n]) => (
              <button key={l} role="tab" aria-selected={ptab === l} onClick={() => setPtab(String(l))}>{n}<br />{l}</button>
            ))}
          </div>
        </div>

        <div style={{ padding: '14px 18px 0', display: 'grid', gap: 12 }}>
          <div className="level-card" role="button" tabIndex={0} onClick={() => go('progress')} style={{ cursor: 'pointer' }}>
            <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
              <span className="tile"><Icon name="journey" size={26} stroke={2} /></span>
              <div style={{ flex: 1 }}>
                <div className="k">LEVEL {lv.level}</div>
                <h2 style={{ marginBottom: 12 }}>{lv.name}</h2>
                <div className="xpbar"><i style={{ width: `${lv.progress * 100}%` }} /></div>
                <div className="xp-row"><span>{s.xp} / {lv.max} XP</span><span style={{ color: '#fff' }}>🔥 {s.streakWeeks}-WEEK STREAK</span></div>
                <div className="mini-badges">{s.badges.slice(-4).map((b) => <span key={b} style={{ background: badge(b).color }}><Icon name={badge(b).icon} size={14} /></span>)}<small>{s.badges.length} badges · see all ›</small></div>
<div onClick={(e) => e.stopPropagation()}>
                <Button size="s" onClick={() => go(s.journeyDone ? 'j/favourite' : 'j/welcome')} style={{ marginTop: 14, height: 38, width: '100%' }}>
                  {s.journeyDone ? 'Style another piece' : 'Start my Style Journey'}
                </Button></div>
              </div>
            </div>
          </div>
          {items.length < 5 && (
            <div className="next-card">
              <Garment kind="jacket" color={C.denim} size={30} />
              <div style={{ flex: 1 }}>
                <b style={{ fontSize: 15 }}>{s.basics['denim-jacket'] ? 'Add your favourite piece' : 'Add your jacket: 6 new looks'}</b>
                <div style={{ fontSize: 12, color: 'var(--grey-600)' }}>Wardrobe {items.length}/5 items · <span style={{ color: 'var(--orange)' }}>{Math.round((items.length / 5) * 100)}% complete</span></div>
              </div>
              <button className="icon-btn" aria-label="Add" onClick={() => set({ basics: { ...s.basics, 'denim-jacket': 'owned' } })}><Icon name="plus" /></button>
            </div>
          )}
        </div>

        {ptab === 'Items' ? (
          <>
            <div className="cats" style={{ marginTop: 14 }}>
              {[['All', 'tank', C.ink], ['Basics', 'tee', C.lavender], ['Tops', 'tank', C.ink], ['Bottoms', 'jeans', C.denim]].map(([l, k, c]) => (
                <button key={l} className={`cat${cat === l ? ' on' : ''}`} onClick={() => setCat(l)}><span><Garment kind={k as 'tee'} color={c} size={36} /></span>{l}</button>
              ))}
            </div>
            {filtered.length ? (
              <div className="wgrid">
                {filtered.map((i) => (
                  <div key={i.id} className="witem">
                    {i.fav ? <Tag color="lavender">Your piece</Tag> : i.state === 'similar' ? <Tag color="white">Similar</Tag> : null}
                    {i.fav && 'image' in i && typeof i.image === 'string' ? <img src={i.image} alt={i.name} style={{ maxHeight: 100, maxWidth: 120, objectFit: 'contain' }} /> : <Garment kind={i.kind} color={i.color} photo={'photo' in i ? (i.photo as string | undefined) : undefined} size={80} />}
                    {i.name}
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty"><h3>No items yet</h3><p>Start your Style Journey: tick the basics you own in a few taps.</p></div>
            )}
          </>
        ) : ptab === 'Selfies' && s.selfies.length ? (
          <div className="wgrid" style={{ marginTop: 14 }}>
            {s.selfies.map((x, i) => (
              <div key={x.id} className="tile-card rise" style={{ animationDelay: `${i * 60}ms` }}>
                <img className="photo loaded" src={x.image} alt="Outfit selfie" style={{ width: '100%', height: 220, borderRadius: 10 }} />
                <div className="tile-meta"><Tag color="lavender">{x.style}</Tag>{['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][x.day]}</div>
              </div>
            ))}
          </div>
        ) : ptab === 'Selfies' ? (
          <div className="empty">
            <Doodles />
            <div className="collage"><div><Icon name="camera" size={36} /></div></div>
            <h3>No outfit selfies yet</h3>
            <p>Wear one of your looks and snap it to check today on your streak.</p>
            <Button onClick={() => go(s.savedLooks.length ? 'j/streak' : 'j/welcome')}>{s.savedLooks.length ? 'Snap today’s outfit' : 'Start my Style Journey'}</Button>
          </div>
        ) : ptab === 'Looks' && s.savedLooks.length ? (
          <div className="wgrid" style={{ marginTop: 14 }}>
            {s.savedLooks.map((l) => {
              const b = buildLook(s, l.style);
              return (
                <div key={l.id} className="witem" style={{ height: 190 }}>
                  <Tag color="lavender">{l.style}</Tag>
                  <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>{b.slots.filter((x) => !x.missing).slice(0, 3).map((x) => <Garment key={x.key} kind={x.kind} color={x.color} photo={x.photo} size={44} />)}</div>
                  <span style={{ fontSize: 11, color: 'var(--grey-600)' }}>{b.caption}</span>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="empty">
            <Doodles />
            <div className="collage"><div><Garment kind="tank" color={C.ink} size={60} /></div><div><Garment kind="jacket" color={C.brown} size={70} /></div><div><Garment kind="skirt" color={C.lavender} size={56} /></div></div>
            <h3>New looks are waiting for you!</h3>
            <p>Tap the plus button to start styling.</p>
          </div>
        )}
      </div>
      <TabBar />
    </div>
  );
}
