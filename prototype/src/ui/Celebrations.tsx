import { useEffect, useState } from 'react';
import { Icon } from './Icon';
import { Button } from './kit';
import { levelInfo, useApp } from '../store';
import { LEVELS, XP } from '../data';
import { BADGES, badge } from '../xp';

const CONF = ['#C8FF00', '#CEB4FD', '#00C2FF', '#FF7515', '#EA417A', '#FEC8A2'];

export function Confetti({ n = 46 }: { n?: number }) {
  const [bits] = useState(() => Array.from({ length: n }, (_, i) => ({
    left: Math.random() * 100,
    delay: Math.random() * 0.5,
    dur: 1.6 + Math.random() * 1.2,
    rot: Math.random() * 360,
    drift: (Math.random() - 0.5) * 120,
    color: CONF[i % CONF.length],
    w: 6 + Math.random() * 6,
    round: Math.random() > 0.6,
  })));
  return (
    <div className="confetti" aria-hidden>
      {bits.map((b, i) => (
        <i key={i} style={{ left: `${b.left}%`, background: b.color, width: b.w, height: b.round ? b.w : b.w * 1.6, borderRadius: b.round ? '50%' : 2, animationDelay: `${b.delay}s`, animationDuration: `${b.dur}s`, ['--rot' as string]: `${b.rot}deg`, ['--drift' as string]: `${b.drift}px` }} />
      ))}
    </div>
  );
}

/** Number that counts up from `from` to `to`. */
export function CountUp({ from, to, ms = 900 }: { from: number; to: number; ms?: number }) {
  const [v, setV] = useState(from);
  useEffect(() => {
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / ms);
      setV(Math.round(from + (to - from) * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [from, to, ms]);
  return <>{v}</>;
}

/* XP pills that drop from the top, like "+20 XP" in Duolingo */
export function XpPops() {
  const { pops } = useApp();
  return (
    <div className="xp-pops" aria-live="polite">
      {pops.map((p) => (
        <div key={p.id} className="xp-pop">
          <span className="bolt"><Icon name="bolt" size={16} fill="currentColor" stroke={1.4} /></span>
          <b>+{p.amount} XP</b>
          <span>{p.reason}</span>
        </div>
      ))}
    </div>
  );
}

/* One modal at a time from the celebration queue */
export function CelebrationHost() {
  const { celebs, dismissCeleb, s, go } = useApp();
  const c = celebs[0];
  if (!c) return null;
  const close = () => dismissCeleb();

  if (c.type === 'badge') {
    const b = badge(c.badge);
    return (
      <div className="celeb-wrap" key={c.id}>
        <div className="scrim" onClick={close} />
        <div className="celeb-sheet" role="dialog" aria-label={`Badge unlocked: ${b.name}`}>
          <Confetti n={28} />
          <p className="celeb-k">BADGE UNLOCKED</p>
          <div className="badge-big" style={{ background: b.color }}>
            <span className="shine" />
            <Icon name={b.icon} size={46} fill={b.icon === 'heart' || b.icon === 'sparkle' || b.icon === 'flame' ? 'currentColor' : 'none'} stroke={2} />
          </div>
          <h2 className="celeb-title">{b.name}</h2>
          <p className="celeb-sub">{b.desc}</p>
          <p className="celeb-count">{s.badges.length} / {BADGES.length} badges</p>
          <Button onClick={close}>Continue</Button>
        </div>
      </div>
    );
  }

  if (c.type === 'level') {
    const lv = LEVELS.find((l) => l.level === c.level) ?? LEVELS[1];
    const info = levelInfo(s.xp);
    return (
      <div className="celeb-full" key={c.id} role="dialog" aria-label="Level up">
        <Confetti />
        <div className="rays" aria-hidden />
        <p className="celeb-k" style={{ color: 'var(--lime)' }}>LEVEL UP!</p>
        <div className="level-medal"><span>{lv.level}</span></div>
        <h2 className="celeb-title" style={{ color: '#fff', fontSize: 40 }}>{lv.name}</h2>
        <p className="celeb-sub" style={{ color: '#BDBDBD' }}>You reached level {lv.level}. New looks and challenges are unlocked.</p>
        <div style={{ width: '100%', marginTop: 8 }}>
          <div className="xpbar"><i style={{ width: `${info.progress * 100}%` }} /></div>
          <div className="xp-row"><span><CountUp from={lv.min} to={s.xp} /> / {lv.max} XP</span><span>Next: {info.next?.name ?? 'Max level'}</span></div>
        </div>
        <div style={{ marginTop: 'auto', width: '100%', display: 'grid', gap: 6 }}>
          <Button onClick={close}>Keep going</Button>
          <Button variant="text" style={{ color: '#fff' }} onClick={() => { close(); go('progress'); }}>See my progress</Button>
        </div>
      </div>
    );
  }

  if (c.type === 'streak') {
    return (
      <div className="celeb-full streak" key={c.id} role="dialog" aria-label="Streak extended">
        <Confetti n={24} />
        <div className="flame-big"><Icon name="flame" size={96} fill="currentColor" stroke={1.2} /><b><CountUp from={c.weeks - 1} to={c.weeks} ms={700} /></b></div>
        <h2 className="celeb-title" style={{ fontSize: 40 }}>{c.weeks}-week streak!</h2>
        <p className="celeb-sub">You styled an outfit this week. Keep it going next week.</p>
        <div className="week-dots">{Array.from({ length: 4 }).map((_, i) => <span key={i} className={i < c.weeks ? 'on' : ''} style={{ animationDelay: `${i * 140}ms` }}>W{i + 1}</span>)}</div>
        <p className="celeb-count">❄ {s.freezes} freeze left · no guilt</p>
        <div style={{ marginTop: 'auto', width: '100%' }}><Button variant="dark" onClick={close}>Continue</Button></div>
      </div>
    );
  }

  // daily goal
  return (
    <div className="celeb-wrap" key={c.id}>
      <div className="scrim" onClick={close} />
      <div className="celeb-sheet" role="dialog" aria-label="Daily goal reached">
        <Confetti n={30} />
        <p className="celeb-k">DAILY GOAL</p>
        <div className="goal-ring"><svg viewBox="0 0 120 120" width="120" height="120"><circle cx="60" cy="60" r="50" fill="none" stroke="var(--grey-100)" strokeWidth="12" /><circle className="goal-arc" cx="60" cy="60" r="50" fill="none" stroke="var(--lime)" strokeWidth="12" strokeLinecap="round" strokeDasharray="314" transform="rotate(-90 60 60)" /></svg><span><Icon name="check" size={40} stroke={3} /></span></div>
        <h2 className="celeb-title">Daily goal reached!</h2>
        <p className="celeb-sub">{XP.dailyGoal} XP today. That’s a real style session.</p>
        <Button onClick={close}>Continue</Button>
      </div>
    </div>
  );
}

/* Small XP counter for headers */
export function XpPill({ onClick, dark }: { onClick?: () => void; dark?: boolean }) {
  const { s, pops } = useApp();
  const [prev, setPrev] = useState(s.xp);
  useEffect(() => { const t = setTimeout(() => setPrev(s.xp), 1000); return () => clearTimeout(t); }, [s.xp]);
  return (
    <button className={`xp-pill${pops.length ? ' bump' : ''}${dark ? ' dark' : ''}`} onClick={onClick} aria-label={`${s.xp} XP, see my progress`}>
      <Icon name="bolt" size={15} fill="currentColor" stroke={1.4} />
      <CountUp from={prev} to={s.xp} ms={700} />
    </button>
  );
}

export function StreakPill({ onClick }: { onClick?: () => void }) {
  const { s } = useApp();
  return (
    <button className="streak-pill" onClick={onClick} aria-label={`${s.streakWeeks}-week streak`}>
      <Icon name="flame" size={16} fill={s.weekDone ? 'var(--orange)' : 'none'} color="var(--orange)" stroke={1.8} />
      {s.streakWeeks}
    </button>
  );
}
