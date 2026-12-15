# Whering × HETIC · Style Journey prototype

**One piece, many looks.** A clickable prototype of the Style Journey feature for Whering, built for the HETIC international R&D sprint (Gen Z inspiration challenge).

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:5173. To open it on a phone on the same Wi‑Fi: `npm run dev -- --host` and use the "Network" address.

The demo starts fresh on every page refresh.

## What's inside

- **App pages**: Home (For You, Outfits, Moodboards, Items with All / Wardrobe / Wishlist / Friends only, Outfit Selfies), Agenda, Style (Dress Me, Canvas, Moodboard, 1 Piece), Wardrobe, My progress.
- **Style Journey** (4 steps): Swipe your vibe (with undo) → style profile → tick your basics → add a favourite piece → one piece in 3 styles → save → level up → weekly streak + "Take a picture" to check today.
- **Alternative paths**: mixed profile (fewer than 3 likes), "an outfit needs 2 pieces" sheet, demo outfit (skip), "Not for me" feedback.
- **XP system**: XP, levels (Newcomer → Style Explorer → Street Stylist → Style Icon), 9 badges, daily goal, weekly streak, Duolingo-style pop-ups.

## Structure

```
src/
  data.ts          mock data: basics, looks, style recipes, levels, XP values
  photos.ts        photo ids (Unsplash) and community feed content
  xp.ts            badges and "how to earn XP"
  store.tsx        state, navigation and XP engine (grant, badges, streak)
  ui/              Icon, Garment, kit (buttons, tab bar, journey shell), Celebrations (pop-ups)
  screens/app/     Home, Agenda, Style, Wardrobe, Progress
  screens/journey/ all Style Journey screens + alternative paths
public/
  fonts/           Recoleta
  outfits/         outfit photos used in Swipe your vibe
```

## Stack

Vite + React + TypeScript. No backend: everything is mock data in memory.

## Credits

- Typeface: Recoleta.
- Community and product photos: [Unsplash](https://unsplash.com) (Unsplash License), loaded online.
- People in the feed (Emma, Noah, Inès, Sam, Jade) and the user "Léa" are fictional.
- Background removal and the camera are simulated for the demo.
