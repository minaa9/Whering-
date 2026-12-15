import { useEffect, useState } from 'react';
import { AppProvider, useApp } from './store';
import type { Route } from './store';
import { ToastHost } from './ui/kit';
import { CelebrationHost, XpPops } from './ui/Celebrations';
import { Progress } from './screens/app/Progress';
import { Agenda, Home, Style, Wardrobe } from './screens/app/AppScreens';
import {
  Added, AltDemo, AltMixed, Basics, Confirm, Favourite, Level, NotForMe, Outfit, Profile, Saved, Streak, Swipe, ThreeStyles, Welcome, WhatWear,
} from './screens/journey/Journey';
import type { ComponentType } from 'react';

const SCREENS: Record<Route, ComponentType> = {
  home: Home, agenda: Agenda, style: Style, wardrobe: Wardrobe,
  'j/welcome': Welcome, 'j/wear': WhatWear, 'j/swipe': Swipe, 'j/profile': Profile, 'j/basics': Basics, 'j/added': Added,
  'j/favourite': Favourite, 'j/confirm': Confirm, 'j/outfit': Outfit, 'j/styles': ThreeStyles, 'j/saved': Saved,
  'j/level': Level, 'j/streak': Streak, 'j/alt-mixed': AltMixed, 'j/alt-demo': AltDemo, 'j/alt-notforme': NotForMe, progress: Progress,
};

/** Scale the 390×844 phone so it always fits the window height (no page scroll). */
function useFitScale() {
  const calc = () => Math.min((window.innerHeight - 40) / 866, (window.innerWidth - 40) / 412);
  const [k, setK] = useState(calc);
  useEffect(() => {
    const on = () => setK(calc());
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);
  return k;
}

function Phone() {
  const { route } = useApp();
  const Screen = SCREENS[route] ?? Home;
  const k = useFitScale();
  return (
    <div className="stage">
      <div className="device" style={{ zoom: k }}>
        <div className="island" />
        <Screen key={route} />
        <ToastHost />
        <XpPops />
        <CelebrationHost />
        <div className="home-indicator" />
      </div>
    </div>
  );
}

export default function App() {
  return <AppProvider><Phone /></AppProvider>;
}
