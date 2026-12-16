# Handoff: Whering × HETIC · "Style Journey"

> **For the Claude reading this:** this file sums up everything built so far on this project, so you can pick it up without the previous conversation. The team (pair "Amina & Racha", HETIC students) talks to you in **French, informally**. All deliverables (app copy, docs, Figma) are in **English**. Today's context: sprint week, **pitch on 18 Dec 2026**.

---

## 1. The project

- **Brief:** Whering × HETIC international R&D sprint. Challenge: make Gen Z use the clothes they already own instead of buying more.
- **Our concept:** **"Style Journey: one piece, many looks."** A short, gamified 4-step journey:
  1. **Your vibe:** swipe outfits (Tinder-style) → you get a style profile.
  2. **Your basics:** tick the basics you own (white tee, jeans, trainers…).
  3. **Your piece:** snap or upload one piece you never wear → see it styled in **3 different styles** → save a look.
  4. **Your reward:** XP, level-up ("Add it to my wardrobe"), weekly streak, then **"Take a picture"** of yourself wearing the outfit to check today.
- **Second piece onwards:** the Style Journey shortcut goes straight to "Snap the piece" (no swipe again) → 3 looks → save → "Add it to my wardrobe" / Done. Added pieces are stored in `myPieces` and shown in Wardrobe.
- **Entry:** on app start, a pop-up "Make your outfit of the day" explains the 4 steps; "Let's go" starts the journey, "Not now" stays on Home.
- **Alternative paths:** mixed profile (fewer than 3 likes), "an outfit needs 2 pieces" sheet, "Not for me" feedback.
- **Removed on purpose (keep the flow short):** the "pieces added" recap screen, sample pieces, "Skip for now" and the demo-outfit screen, the "Style your piece 3 more ways" card on the streak screen.

## 2. What's in the repo

GitHub: `https://github.com/minaa9/Whering-` (branch `main`). Folder layout:

```
Whering /                ← note: the folder name ends with a space; always quote paths
  HANDOFF.md             ← this file
  design-system-doc/
    DESIGN_SYSTEM.md     ← design system of the REAL Whering app (tokens, components, rules)
    app-screens/         ← 23 real app screenshots (source of truth for the look)
    assets/              ← 13 exports of our Figma journey screens (01-welcome … 13-streak) + Recoleta font
  screens /              ← raw screenshots of the real app (WhatsApp exports)
  prototype/             ← the coded, clickable prototype (see §4)
```

- **Figma:** file key `mZu6It6xA3yvyVPASEHEcG`. It contains the journey screens and a user-flow map. **Never modify the flow-map page.**

## 3. Design system (short version, details in DESIGN_SYSTEM.md)

- Built from the **real app screenshots**, colours measured pixel by pixel. The screenshots win if anything disagrees.
- Colours: **lime `#C8FF00`** = action (one lime primary button per view, ink text on lime), **lavender `#CEB4FD`** = identity, **ink `#242424`**, plus accents (cyan, orange, pink).
- Fonts: **Recoleta** (serif, for personal/editorial titles only), **Manrope** (UI), **Space Mono** (numbers, counters, dates, labels).
- Frame: 390 × 844 (iPhone), light mode.
- **Users shown must be fictional:** "Léa" / `@lea.styles`, friends Emma, Noah, Inès, Sam, Jade. Never use the team members' real names or social handles in the app.

## 4. The prototype (`prototype/`)

**Stack:** Vite + React 19 + TypeScript, no backend, all mock data in memory.

**Run it:**
```bash
cd "/path/to/Whering /prototype"
npm install
npm run dev -- --host
```
Then open http://localhost:5173. If Vite says "Found another Vite dev process", a server is already running: just open the URL, or stop the old process first.

Checks: `npx tsc -b` (typecheck: `noUnusedLocals` is on, use `import type` for types) and `npm run build`.

### Code map (`prototype/src`)
| File | Role |
|---|---|
| `App.tsx` | Screen map (route → component). Phone frame auto-scaled to the window height (no page scroll, no side panel). |
| `store.tsx` | App state (React context `useApp`), navigation (`go`, `back`, `closeJourney`), XP engine (`grant`, `unlock`, `saveLook`, `likePost`, `wearOutfit`), celebration queue. **State resets on every page refresh** (no localStorage), start route is always Home. |
| `data.ts` | Mock data: basics, looks for the swipe deck (by gender: women / men / both), style recipes, `LEVELS`, `XP` values. |
| `photos.ts` | Photo ids (Unsplash, hotlinked via `U(id)`; ids starting with `/` are local files), community feed (outfits, moodboards, items, selfies). |
| `xp.ts` | 9 badges + the "How to earn XP" list. |
| `ui/` | `Icon` (SVG path map), `Garment` (garment drawing or photo), `kit` (Button, Chip, Tag, TabBar + FAB menu, JourneyShell), `Celebrations` (Duolingo-style pop-ups). |
| `screens/app/` | `AppScreens.tsx` (Home, Agenda, Style, Wardrobe) and `Progress.tsx` (My progress page). |
| `screens/journey/` | `Journey.tsx`: all journey screens (Welcome → Streak) + alternative paths. |
| `index.css` | All styles and animations. |
| `public/outfits/` | The team's own outfit photos used in the swipe deck. |
| `public/fonts/` | Recoleta. |

### Features built
- **App pages** recreated from the real app: Home (feeds For You / Outfits / Moodboards / Items with All · Wardrobe · Wishlist · Friends only / Outfit Selfies, real photos, small animations), Agenda (week, weather with hourly view), Style (Dress Me, Canvas, Moodboard, 1 Piece), Wardrobe (Items / Looks / Selfies / Lookbooks), My progress.
- **Style Journey entry point:** lime shortcut on Home with a "NEW" badge and a **custom icon (hanger + 3 growing dots = one piece → many looks)**. The team rejected the 4-point sparkle because it looked "AI"; the sparkle is kept only for the Style tab, as in the real app.
- **Swipe deck** filtered by "What do you wear" (women 10 cards, men 9, both 10), with a **Not for me / ↶ (round undo) / Love it** row.
- **3 styles screen:** pieces stacked like the app's "Dress me" (tops / bottoms / shoes rows on white), dark square ‹ › arrows (the app's own button style) and tabs to switch style. To change basics, use the back arrow.
- **Agenda:** shows the weekly streak card (tap → streak screen).
- **Welcome screen:** real Whering logo (`public/whering-logo.svg`), floating outfit-photo cards and animated stickers.
- **XP system (Duolingo-like):** levels Newcomer → Style Explorer → Street Stylist → Style Icon, XP pill in headers, +XP pops, badge sheets, full-screen level-up, daily goal ring, streak modal, confetti.
- **Weekly streak:** a day is checked **only when an outfit is worn and photographed**. Only today is tappable.
- **"Take a picture"** button on the Streak screen opens the phone camera directly (`<input type=file capture="user">`; on desktop, a file picker). The photo checks today (+20 XP, "Wore it!" badge, confetti), appears as "Today's fit", in **Wardrobe → Selfies** and first in **Home → Outfit Selfies**.
- **No dead buttons:** every button does something (navigates, toggles, or shows a toast).

### Things to know
- The project folder name ends with a space (`Whering `): always quote paths.
- Unsplash photos load from the internet; the demo needs a connection.
- Sharing on the same Wi-Fi: `npm run dev -- --host` and use the "Network" URL. If the school Wi-Fi blocks it, use a phone hotspot.
- **Don't publish the prototype publicly** (it uses Whering's name, branding and real app screenshots). The GitHub repo should be private.

## 5. Team preferences (keep following them)
- Explain in simple French, show the result, keep screens short ("ya trop d'écrans" → fewer steps is better).
- Base every visual decision on the real Whering app.
- Fictional personas only.
- Test in the browser after each change, then run `npm run build`.

## 6. Possible next steps
- Pitch prep (18 Dec): demo script following the journey, slides.
- Make the GitHub repo private and add the teammate as collaborator.
- Optional: download the Unsplash photos locally so the demo works offline.
