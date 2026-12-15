import { useEffect, useState } from 'react';
import { Icon } from '../../ui/Icon';
import { Button, StatusBar } from '../../ui/kit';
import { CountUp } from '../../ui/Celebrations';
import { levelInfo, useApp } from '../../store';
import { LEVELS, XP } from '../../data';
import { BADGES, EARN } from '../../xp';

export function Progress() {
  const { s, back, go } = useApp();
  const lv = levelInfo(s.xp);
  const [w, setW] = useState(0);
  useEffect(() => { const t = setTimeout(() => setW(1), 80); return () => clearTimeout(t); }, []);
  const goal = Math.min(1, s.todayXp / XP.dailyGoal);
  const circ = 2 * Math.PI * 30;
  return (
    <div className="screen" style={{ background: 'var(--grey-50)' }}>
      <div style={{ background: '#fff' }}>
        <StatusBar />
        <div className="j-bar"><button className="icon-btn" onClick={back} aria-label="Back"><Icon name="back" /></button><h1>My progress</h1><span className="icon-btn" /></div>
      </div>
      <div className="j-body" style={{ paddingBottom: 40 }}>
        {/* Level card */}
        <div className="level-card rise">
          <div className="k">LEVEL {lv.level}</div>
          <h2>{lv.name}</h2>
          <div className="xpbar"><i style={{ width: `${w * lv.progress * 100}%` }} /></div>
          <div className="xp-row"><span><CountUp from={0} to={s.xp} /> / {lv.max} XP</span><span>{lv.next ? `${lv.max - s.xp} XP to ${lv.next.name}` : 'Max level'}</span></div>
        </div>

        {/* Daily goal + streak */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 10 }}>
          <div className="card stat rise" style={{ animationDelay: '60ms' }}>
            <svg width="70" height="70" viewBox="0 0 70 70"><circle cx="35" cy="35" r="30" fill="none" stroke="var(--grey-100)" strokeWidth="8" /><circle cx="35" cy="35" r="30" fill="none" stroke="var(--lime)" strokeWidth="8" strokeLinecap="round" strokeDasharray={`${circ * goal * w} ${circ}`} transform="rotate(-90 35 35)" style={{ transition: 'stroke-dasharray .9s var(--ease)' }} /></svg>
            <b>{Math.min(s.todayXp, XP.dailyGoal)} / {XP.dailyGoal} XP</b><small>Daily goal</small>
          </div>
          <div className="card stat rise" style={{ animationDelay: '120ms' }}>
            <span className="flame-mid"><Icon name="flame" size={44} fill={s.weekDone ? 'currentColor' : 'none'} stroke={1.6} /></span>
            <b>{s.streakWeeks}-week streak</b><small>❄ {s.freezes} freeze left</small>
          </div>
        </div>

        {/* Level path, Duolingo style */}
        <h3 className="sec-title">Your style path</h3>
        <div className="path">
          {LEVELS.map((l, i) => {
            const state = s.xp >= l.max ? 'done' : s.xp >= l.min ? 'current' : 'locked';
            return (
              <div key={l.level} className={`node ${state}`} style={{ marginLeft: [0, 90, 30, 120][i], animationDelay: `${i * 90}ms` }}>
                <span className="dot">{state === 'done' ? <Icon name="check" size={26} stroke={3} /> : state === 'locked' ? <Icon name="pin" size={20} /> : <Icon name="journey" size={28} stroke={2} />}</span>
                <div><b>{l.name}</b><small>{state === 'locked' ? `From ${l.min} XP` : `Level ${l.level}`}</small></div>
              </div>
            );
          })}
        </div>

        {/* Badges */}
        <h3 className="sec-title">Badges <span>{s.badges.length}/{BADGES.length}</span></h3>
        <div className="badges">
          {BADGES.map((b, i) => {
            const on = s.badges.includes(b.id);
            return (
              <div key={b.id} className={`badge${on ? ' on' : ''}`} style={{ animationDelay: `${i * 40}ms` }} title={on ? b.desc : b.xpHint}>
                <span style={{ background: on ? b.color : 'var(--grey-100)' }}><Icon name={b.icon} size={24} fill={on && ['heart', 'sparkle', 'flame'].includes(b.icon) ? 'currentColor' : 'none'} color={on ? 'var(--ink)' : 'var(--grey-400)'} /></span>
                <b>{b.name}</b>
                <small>{on ? b.desc : b.xpHint}</small>
              </div>
            );
          })}
        </div>

        {/* How to earn */}
        <h3 className="sec-title">How to earn XP</h3>
        <div className="card" style={{ padding: '4px 16px' }}>
          {EARN.map((e) => (
            <div key={e.label} className="earn"><span>{e.label}</span><b>+{e.xp} XP</b></div>
          ))}
        </div>
        <div style={{ marginTop: 16 }}><Button onClick={() => go(s.journeyDone ? 'j/favourite' : 'j/welcome')}>{s.journeyDone ? 'Style another piece' : 'Start my Style Journey'}</Button></div>
      </div>
    </div>
  );
}
