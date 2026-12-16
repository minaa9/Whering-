import { useState } from 'react';
import type { ReactNode, CSSProperties } from 'react';
import { Icon } from './Icon';
import { useApp } from '../store';
import type { Route } from '../store';
import { XpPill } from './Celebrations';

/* ---------- Status bar ---------- */
export function StatusBar({ dark = false }: { dark?: boolean }) {
  const c = dark ? '#fff' : 'var(--ink)';
  return (
    <div className="statusbar" style={{ color: c }} aria-hidden>
      <span>9:41</span>
      <span className="sb-icons">
        <svg width="18" height="12" viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx="1" fill={c} /><rect x="5" y="5.5" width="3" height="6.5" rx="1" fill={c} /><rect x="10" y="3" width="3" height="9" rx="1" fill={c} /><rect x="15" y="0" width="3" height="12" rx="1" fill={c} /></svg>
        <svg width="26" height="12" viewBox="0 0 26 12"><rect x=".5" y=".5" width="22" height="11" rx="3.5" fill="none" stroke={c} opacity=".5" /><rect x="2" y="2" width="19" height="8" rx="2" fill={c} /><rect x="24" y="4" width="1.5" height="4" rx=".7" fill={c} opacity=".5" /></svg>
      </span>
    </div>
  );
}

/* ---------- Buttons ---------- */
type BtnVariant = 'primary' | 'secondary' | 'dark' | 'lavender' | 'text';
export function Button({ children, variant = 'primary', size = 'l', onClick, full = true, icon, style, disabled, ariaLabel }: {
  children: ReactNode; variant?: BtnVariant; size?: 'l' | 's'; onClick?: () => void; full?: boolean; icon?: ReactNode; style?: CSSProperties; disabled?: boolean; ariaLabel?: string;
}) {
  return (
    <button type="button" className={`btn btn-${variant} btn-${size}${full ? ' btn-full' : ''}`} onClick={onClick} style={style} disabled={disabled} aria-label={ariaLabel}>
      {icon}
      <span>{children}</span>
    </button>
  );
}

export function Chip({ children, selected, onClick, tone }: { children: ReactNode; selected?: boolean; onClick?: () => void; tone?: 'outline' | 'soft' }) {
  return (
    <button type="button" className={`chip${selected ? ' chip-on' : ''}${tone ? ' chip-' + tone : ''}`} onClick={onClick} aria-pressed={selected}>
      {children}
    </button>
  );
}

export function Tag({ children, color = 'lime', style }: { children: ReactNode; color?: 'lime' | 'lavender' | 'cyan' | 'orange' | 'peach' | 'white' | 'ink'; style?: CSSProperties }) {
  return <span className={`tag tag-${color}`} style={style}>{children}</span>;
}

export function XpChip({ amount, label }: { amount: number; label?: string }) {
  return <span className="xp-chip" key={amount}>+{amount} XP{label ? ` ${label}` : ''}</span>;
}

/* ---------- Tab bar + FAB ---------- */
const TABS: { r: Route; label: string; icon: string }[] = [
  { r: 'home', label: 'Community', icon: 'globe' },
  { r: 'agenda', label: 'Agenda', icon: 'calendar' },
  { r: 'style', label: 'Style', icon: 'sparkle' },
  { r: 'wardrobe', label: 'Wardrobe', icon: 'wardrobe' },
];

export function TabBar() {
  const { route, go } = useApp();
  const [menu, setMenu] = useState(false);
  const item = (t: (typeof TABS)[number]) => {
    const on = route === t.r;
    return (
      <button key={t.r} type="button" className={`tab${on ? ' tab-on' : ''}`} onClick={() => go(t.r)} aria-label={t.label} aria-current={on ? 'page' : undefined}>
        <Icon name={t.icon} size={24} stroke={on ? 2.2 : 1.8} fill={on && t.icon !== 'globe' ? 'currentColor' : 'none'} color="currentColor" />
        {on && <span>{t.label}</span>}
      </button>
    );
  };
  return (
    <>
      {menu && <FabMenu onClose={() => setMenu(false)} />}
      <nav className="tabbar" aria-label="Main">
        {item(TABS[0])}
        {item(TABS[1])}
        <div className="fab-slot">
          <button type="button" className={`fab${menu ? ' fab-open' : ''}`} onClick={() => setMenu((m) => !m)} aria-label={menu ? 'Close menu' : 'Add'} aria-expanded={menu}>
            <Icon name="plus" size={28} color="#fff" stroke={2} />
          </button>
        </div>
        {item(TABS[2])}
        {item(TABS[3])}
      </nav>
    </>
  );
}

function FabMenu({ onClose }: { onClose: () => void }) {
  const { go, s } = useApp();
  const rows: { label: string; act: () => void; accent?: boolean }[] = [
    { label: 'Style Journey', accent: true, act: () => go(s.journeyDone ? 'j/favourite' : 'j/welcome') },
    { label: 'Upload', act: () => go('j/favourite') },
    { label: 'Plan', act: () => go('agenda') },
    { label: 'Create', act: () => go('style') },
  ];
  return (
    <div className="scrim" onClick={onClose}>
      <div className="fab-menu" role="menu" onClick={(e) => e.stopPropagation()}>
        {rows.map((r) => (
          <button key={r.label} type="button" role="menuitem" className={r.accent ? 'accent' : ''} onClick={() => { onClose(); r.act(); }}>
            {r.accent && <Icon name="journey" size={20} stroke={2} />} {r.label}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------- Journey shell (modal flow inside the app) ---------- */
export function JourneyShell({ step, stepLabel, counter, alt, children, footer, bg = 'var(--grey-50)', hideBack }: {
  step?: number; stepLabel?: string; counter?: ReactNode; alt?: boolean; children: ReactNode; footer?: ReactNode; bg?: string; hideBack?: boolean;
}) {
  const { back, canBack, closeJourney } = useApp();
  return (
    <div className="screen journey" style={{ background: bg }}>
      <header className="j-header">
        <StatusBar />
        <div className="j-bar">
          {!hideBack && canBack ? (
            <span style={{ width: 92 }}><button type="button" className="icon-btn" onClick={back} aria-label="Back"><Icon name="back" /></button></span>
          ) : <span className="icon-btn" style={{ width: 92 }} />}
          <h1>Style Journey</h1>
          <span style={{ display: 'flex', alignItems: 'center' }}><XpPill /><button type="button" className="icon-btn" onClick={closeJourney} aria-label="Close Style Journey"><Icon name="close" /></button></span>
        </div>
      </header>
      <div className="j-body">
        {(step || stepLabel) && (
          <div className="j-step">
            <span>{step ? `STEP ${step}/4 · ` : ''}{stepLabel}</span>
            {alt ? <Tag color="white" style={{ border: '1px solid var(--ink)' }}>Alternative path</Tag> : counter}
          </div>
        )}
        {step ? <div className="j-progress" aria-hidden>{[1, 2, 3, 4].map((i) => <i key={i} className={i <= step ? 'on' : ''} />)}</div> : null}
        {children}
      </div>
      {footer && <div className="j-footer">{footer}</div>}
    </div>
  );
}

/* ---------- Toast ---------- */
export function ToastHost() {
  const { toast } = useApp();
  if (!toast) return null;
  return (
    <div className="toast" role="status" aria-live="polite">
      <span className="toast-check"><Icon name="check" size={16} stroke={2.4} /></span>
      {toast}
    </div>
  );
}

/* ---------- Avatar ---------- */
export function Avatar({ size = 52, pct = 30, initial = 'L' }: { size?: number; pct?: number; initial?: string }) {
  const r = size / 2 + 4;
  const circ = 2 * Math.PI * r;
  return (
    <div className="avatar" style={{ width: size + 12, height: size + 12 }}>
      <svg width={size + 12} height={size + 12} className="avatar-ring" aria-hidden>
        <circle cx={size / 2 + 6} cy={size / 2 + 6} r={r} fill="none" stroke="var(--cyan)" strokeWidth={3.5} strokeDasharray={`${(circ * pct) / 100} ${circ}`} strokeLinecap="round" transform={`rotate(-90 ${size / 2 + 6} ${size / 2 + 6})`} />
      </svg>
      <div className="avatar-face" style={{ width: size, height: size, fontSize: size * 0.55 }}>{initial}</div>
      <span className="avatar-pct">{pct}%</span>
    </div>
  );
}

/* ---------- Empty state ---------- */
export function Doodles() {
  return (
    <>
      <svg className="doodle d1" width="22" height="22" viewBox="0 0 24 24"><path d="M12 2l2 8 8 2-8 2-2 8-2-8-8-2 8-2z" fill="var(--cyan)" /></svg>
      <svg className="doodle d2" width="16" height="16" viewBox="0 0 24 24"><path d="M12 2l2 8 8 2-8 2-2 8-2-8-8-2 8-2z" fill="var(--orange)" /></svg>
      <svg className="doodle d3" width="26" height="16" viewBox="0 0 26 16"><path d="M3 3c3 9 17 9 20 0" fill="none" stroke="var(--pink)" strokeWidth="2.4" strokeLinecap="round" /></svg>
    </>
  );
}
