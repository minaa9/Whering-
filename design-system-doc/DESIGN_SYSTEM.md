# Whering — App Design System (AI coding spec)

> **What this is.** The design system of the **real Whering iOS app**, reverse-engineered from 23 original screenshots of the app (Home, Agenda, Style, Garde-robe, Statistiques, Calendrier, Thoughts, Réalisations, Notifications, Communauté, menus).
> Colours were **measured pixel by pixel** on the screenshots (JPEG, ±2 per channel). Sizes are in **iOS points** (screenshots are 945 px wide = 390 pt, so 1 pt ≈ 2.42 px).
> Reference screenshots: [`app-screens/`](app-screens/). **Always compare your output with them.**

---

## 0. Rules for the AI (read first)

1. **The screenshots in `app-screens/` are the source of truth.** If this file and a screenshot disagree, follow the screenshot and flag it.
2. **Use only the tokens in §2.** No new colours, fonts, radii or shadows. If something is missing, use the closest token and add `// TODO(design):`.
3. **Frame: 390 × 844 pt** (iPhone 14/15), light mode only. In CSS, 1 pt = 1 px. Centre a 390 px column on desktop.
4. **The app UI is in French** (copy in §7 is the real copy). Keep French unless told otherwise.
5. **Lime `#C8FF00` = action.** One lime primary button per view. Text on lime is always ink, never white.
6. **Serif only for "personal" titles** (greeting, profile name, page title "Style", editorial banners). Everything else is Manrope. **Numbers, counters, dates and placeholders are Space Mono.**
7. Users shown in examples must be fictional (e.g. "Léa", `@lea.styles`). Never reuse names visible in the screenshots.
8. Tap targets ≥ 44 pt, icon-only buttons need `aria-label`.

---

## 1. Brand in one line

Clean white/grey canvas, **lime** for every action, **lavender** for identity (headers, invites, illustrations), **ink black** for the central + button, dark banners and menus, and a few **loud accents** (cyan, orange, pink) for stats, tags and the avatar. Playful touches: outfit-card collages slightly rotated, sparkle and smiley doodles, sticker tags.

---

## 2. Tokens

### 2.1 Colours (measured)

```css
:root {
  /* ---------- Action ---------- */
  --lime:            #C8FF00; /* primary buttons, selected date, toggle on, "Suivre", notification toast */

  /* ---------- Lavender family ---------- */
  --lavender:        #CEB4FD; /* Wardrobe header band, "Inviter des amis" button, accordion bar, SUMMER tag */
  --lavender-light:  #E6D7FF; /* Stats header (top of gradient), icon tile in dark banner */
  --lavender-deep:   #A891E9; /* illustration shapes (loading petals, pebbles), "Créer" menu title */
  --lavender-banner-from: #DDD3F5; /* promo banner gradient (left) */
  --lavender-banner-to:   #B49FEB; /* promo banner gradient (right) */

  /* ---------- Ink & neutrals ---------- */
  --ink:             #242424; /* FAB, dark banners, selected chip, filter button, "Partager" bar, text */
  --black:           #000000; /* "Ajouter des articles" drawer bar on Canvas */
  --sheet:           #37363B; /* rows of the floating dark menu */
  --sheet-divider:   #2A2A2D;
  --white:           #FFFFFF;
  --grey-50:         #F5F5F5; /* app background AND card background (see §4 surface rule) */
  --grey-200:        #D7D7D7; /* date dots, ring track, disabled */
  --grey-400:        #A0A0A0; /* inactive tab text, placeholders */
  --grey-450:        #A9A9A9; /* inactive tab-bar icons */
  --grey-600:        #6B6B6B; /* secondary body text (empty-state text, captions) */
  --text:            #242424; /* primary text */

  /* ---------- Accents ---------- */
  --cyan:            #00C2FF; /* avatar progress ring, "Qu'y a-t-il dans mon dressing?" bar, OFFICE tag, camera tile */
  --orange:          #FF7515; /* "Mon utilisation" bar, usage slider, count badges, "30% complet", CELEB INSPO tag, step icon */
  --pink:            #EA417A; /* avatar fill, smiley doodles */
  --peach:           #FEC8A2; /* small counter tag ("60 jours") */

  /* ---------- Overlays ---------- */
  --scrim:           rgba(0,0,0,.45); /* behind menus, drawers, system sheets */

  /* ---------- Fonts ---------- */
  --font-serif: 'Recoleta Condensed', 'Recoleta', 'Fraunces', Georgia, serif; /* Whering uses Recoleta Condensed (commercial). Fallback: Fraunces 400 */
  --font-sans:  'Manrope', system-ui, sans-serif;
  --font-mono:  'Space Mono', ui-monospace, monospace;

  /* ---------- Spacing (pt) ---------- */
  --space-1: 4px; --space-2: 8px; --space-3: 12px; --space-4: 16px;
  --space-5: 18px; /* screen side margin */
  --space-6: 24px; --space-8: 32px; --space-10: 40px;

  /* ---------- Radius ---------- */
  --r-xs:   4px;  /* small buttons ("Suivre", "Ajouter un widget"), counter tag */
  --r-sm:   6px;  /* primary buttons, calendar cells, date pill, search, icon buttons, item thumbs */
  --r-md:   8px;  /* accordion bars, "Partager" bar, dark menu */
  --r-lg:   12px; /* cards, banners, feed cards, profile card */
  --r-xl:   20px; /* white sheet over the Agenda header, top of tab-bar notch */
  --r-pill: 999px;/* chips, tags, location pill, avatar, circles */

  /* ---------- Elevation ---------- */
  --shadow-soft:  0 1px 4px rgba(0,0,0,.06);   /* white cards on grey */
  --shadow-float: 0 4px 16px rgba(0,0,0,.12);  /* tab bar, FAB halo, floating menu */

  /* ---------- Motion ---------- */
  --dur-fast: 150ms; --dur-base: 250ms; --ease: cubic-bezier(.2,.8,.2,1);
}
```

### 2.2 Fonts

```html
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500&family=Manrope:wght@400;500;600;700;800&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet">
```
If Recoleta Condensed is licensed, load it and keep Fraunces only as fallback (set Fraunces `font-stretch`/letter-spacing −0.5 to mimic the condensed look).

---

## 3. Typography

| Token | Font | Size / weight | Where in the app |
|---|---|---|---|
| `serif-xl` | Serif 400 | 26 | Profile name ("Léa"), empty Agenda title "Tenues sélectionnées sans IA" |
| `serif-l` | Serif 400 | 22–24 | Greeting "Hé Léa !", page title "Style" |
| `serif-m` | Serif 400 | 18–20 | Promo banner title "Les matins viennent de devenir plus simples" |
| `header` | Manrope 700 | 20 | Centered screen headers: "Mes statistiques", "Notifications", "Ma communauté", "Thoughts", "Réalisations" |
| `title-section` | Manrope 700 | 20, centered | Card titles in Agenda: "Ajoute plus de pièces pour des looks prêts pour la météo" |
| `title-card` | Manrope 700 | 16–18 | "Unpacked est de retour", "Défi Style de 60 Jours", "Valeur du dressing", "Calendrier" |
| `empty-title` | Manrope 700 | 16, centered | "De nouveaux looks vous attendent !" |
| `body` | Manrope 400–500 | 14 / 1.4 | Descriptions, banner text |
| `body-s` | Manrope 500 | 12–13 | "suggéré pour vous", sub-lines |
| `tab-top` | Manrope 500 (inactive) / 700 (active) | 16 | Habillez-moi / Toile / Moodboard, Aperçu / Mois |
| `chip` | Manrope 500 | 14 | For You / Outfit Selfies |
| `button` | Manrope 600 | 15–16 | Button labels |
| `button-s` | Manrope 600 | 13–14 | "Suivre", "Ajouter un widget", "Jette un œil" |
| `nav` | Manrope 600 | 12 | Tab-bar label (**only shown for the active tab**) |
| `shortcut` | Manrope 500 | 13 | Labels under Home shortcuts |
| `mono-count` | Space Mono 400/700 | 13–14 | Profile counters ("1 / Articles"), calendar numbers, "Ajouter Hauts" placeholders |
| `mono-number` | Space Mono 400 | 20 | Stats values "€0", "100%", "0%" |
| `mono-caps` | Space Mono 400 | 13, UPPERCASE | Dates "23 SEPTEMBRE 2026", "1 MIN" |
| `mono-display` | Space Mono 700 | 24, UPPERCASE, white | Editorial headline over a photo ("WHAT ARE YOU WHERING AT…") |
| `mono-tag` | Space Mono 700 | 12 | "60 jours" counter tag |
| `sticker` | Manrope 500 | 13, UPPERCASE | OFFICE / PARTY / SUMMER / CELEB INSPO tags |

---

## 4. Layout

### 4.1 Global

| Element | Spec |
|---|---|
| Status bar | 0–47 pt (system) |
| Side margin | **18 pt** (cards are 354 pt wide) |
| Gap between cards | 12–16 pt |
| Bottom tab bar | top at y ≈ 760, white, 5 slots, raised notch for the FAB, `--shadow-float` |
| FAB | **52 pt** `--ink` circle, white `+` 24 pt, sits in a **64 pt white halo** that overlaps the top of the bar |
| Safe area bottom | 34 pt (home indicator) |

### 4.2 Surface rule (important)
- **White page** (Home feed, Style, Calendar, Thoughts, Notifications) → content blocks and cards are **`--grey-50`**.
- **Grey page `--grey-50`** (Agenda content sheet, Garde-robe, Statistiques, Réalisations) → cards are **white**.
- Never put a white card on a white page or a grey card on a grey page.

### 4.3 Header patterns
1. **Personal header** (Home): avatar 44 with progress ring + greeting serif + 3 icon buttons right (flame, bell, search).
2. **Centered header** (sub-pages): back `‹` or close `✕` at x 18, title Manrope 700 20 centered, optional action icon right (⋮, ⚙, add-friend).
3. **Lavender band header** (Garde-robe, Statistiques): band `--lavender` (or `--lavender-light`→white gradient for Stats) ~175 pt high; a white rounded card overlaps it.
4. **Agenda header**: grey area with location pill + week strip, then a white sheet with `--r-xl` top corners slides over it.

---

## 5. Iconography

- Line icons, **1.75 pt stroke**, rounded caps, 24 pt (22 in lists, 20 in inputs). Colour `--ink`; inactive tab-bar icons `--grey-450`.
- Tab bar uses **filled/solid glyphs** when active (calendar, globe, sparkle, wardrobe) and greyed glyphs when inactive.
- Shortcut icons on Home are small **coloured duotone** illustrations (blue upload, lavender tee, lime calendar, orange chart, ink book) inside 48 pt `--grey-50` circles.
- Needed set: globe, calendar, sparkle (4-point star), wardrobe (two-door closet), plus, close, chevron left/right/down, bell, search, flame/drop (streak), lightning (bolt counter), location arrow, sliders (filters), pin, dice, rewind, undo, eye-off, heart, flag, send/paper plane, share, layout-grid, bookmark-heart, chart, camera, image search, browser, gear, help, star, logout, person-plus, contacts, facebook, briefcase/luggage, book (read time), more (⋮).

Use Lucide or Phosphor (regular weight) as a close match, recoloured to the tokens.

---

## 6. Components

### Buttons
| Variant | Spec | Example |
|---|---|---|
| `Button/Primary` | bg `--lime`, text `--ink` Manrope 600 16, height **44**, radius **6**, full width of its card | "Voir de nouveaux looks", "Rejoindre maintenant", "Ajouter des articles" |
| `Button/Primary-S` | bg `--lime`, Manrope 600 13–14, height **28–32**, radius **4**, padding 0 12 | "Suivre", "Ajouter un widget", "Jette un œil", "Sauvegarder" |
| `Button/Text` | no bg, Manrope 600 15, `--ink`, centered | "Non merci" |
| `Button/Lavender` | bg `--lavender`, text `--ink` Manrope 500 16, height 44, radius 6, leading icon | "Inviter des amis" |
| `Button/Dark-Bar` | bg `--ink`, white Manrope 600 16, height 48, radius 8, leading icon, floating 18 pt from edges | "Partager" |
| `Button/Outline-On-Photo` | transparent, 1 pt white border, white text, radius 4 | "Suivre" on an Outfit Selfie |
| `Button/Grey-S` | bg `--grey-50`, `--ink` Manrope 500 14, radius 4 | "Synchroniser" |
| `Button/Reaction` | white pill, emoji + "Réagir" Manrope 500 14, `--shadow-soft` | Feed card |
| `IconButton/Square` | 44 × 44, white (on grey) radius 6 | heart / eye-off / sliders next to search |
| `IconButton/Dark` | 32 × 32 `--ink` radius 6, white icon | filter (Style), dice |
| `IconButton/Round-Dark` | 40 circle `--ink`, white icon | rewind / undo on Canvas |
| `IconButton/Round-Grey` | 40 circle `--grey-50`/white | profile shortcuts (bookmark, grid, chart) |

### FAB & tab bar
- `TabBar`: 5 items **Communauté (globe) · Agenda (calendar) · [FAB] · Style (sparkle) · Garde-robe (wardrobe)**. Active = ink solid icon + label below (Manrope 600 12). Inactive = grey icon, **no label**.
- `FAB`: ink 52 circle + white halo 64. Tap → icon rotates to `✕` and opens the **Floating menu**.
- `FloatingMenu` (dark): 260 wide, centered above the FAB, radius 12, rows 54 high, Manrope 500 16 white centered, divider `--sheet-divider`. Root: Télécharger / Planifier / Créer. Sub-menu has a header row with the title in `--lavender-deep` ("Créer") then Tenue / Lookbook / Liste de souhaits / Moodboard. Scrim on the rest of the screen.

### Chips, tags, tabs
- `Chip` (feed filter): height 30, radius pill, padding 0 12, Manrope 500 14. **Selected** = `--ink` bg + white text. **Default** = `--grey-50` bg + ink text. Can have a trailing chevron ("Style Submissions: All ⌄"). Horizontal scroll, overflow cut at the edge.
- `StickerTag`: pill, height 24, padding 0 12, **1 pt ink border**, Manrope 500 13 UPPERCASE, fill: cyan (OFFICE), lime (PARTY), lavender (SUMMER), orange (CELEB INSPO), lavender-deep (LISBON GIRLS TRIP). Used on illustrations/collages, slightly overlapping images.
- `CounterTag`: `--peach`, radius 4, Space Mono 700 12 ("60 jours"), top-right of a card.
- `Badge`: 18 circle `--orange`, Space Mono 700 11 ink ("1"), next to a title.
- `NewBadge` (not seen in app, avoid inventing).
- `TopTabs`: equal-width tabs, Manrope 16; active = ink 700 + **2 pt ink underline** under the label width; inactive = `--grey-400` 500. Light 1 pt divider below on white pages.
- `ProfileTabs`: 4 columns, Space Mono count on top (13) + label Space Mono (13); active = bold + 2 pt ink underline ("Articles / Looks / Selfies / Lookbooks").
- `SegmentHeader` (Stats, Achievements): same as TopTabs inside the lavender header.

### Inputs & controls
- `SearchField`: white (on grey) or white with 1 pt `--grey-200` border (on white), height 44, radius 6, search icon 20 `--grey-400`, placeholder Manrope 16 `--grey-400` "Rechercher".
- `Toggle`: 44 × 26, on = `--lime` track + white knob, off = `--grey-200`.
- `LocationPill`: white pill, location arrow + "Paris, France" Manrope 500 15.
- `CounterPill`: white pill, bolt icon + Space Mono "0".
- `WeatherPill`: `--grey-50` pill-ish (radius 10), cloud icon + "11°C" Manrope 700 + divider + "On dirait 10°C" + chevron; filter square button next to it.
- `UsageSlider`: orange track 3 pt, orange knob 14 with white center, min/max labels Space Mono 10 `--grey-200`.
- `ProgressRing`: 96 ring, 10 pt `--grey-50` track, value Space Mono 20 center, caption Space Mono 14 below ("0/0 Tenues portées").

### Dates
- `WeekStrip`: 7 columns; weekday letter Manrope 500 16 (today's letter bold); number Manrope 400 16; **selected day = `--lime` rounded rect 36 × 38 radius 6**; 4 pt grey dot under each day.
- `CalendarMonth`: header "‹ Décembre 2026 ›" Manrope 700 17, weekday row, cells white 48 × 82 radius 6 gap 6, number Space Mono 13 top center, today = `--lime` cell + bold number, cell may show an item thumbnail.

### Cards & banners
- `Card`: radius 12, padding 16–18, surface per §4.2.
- `FeedCard` (Home "For You"): `--grey-50` card radius 12: header (stacked avatars 32 + "Stylisé par **X** pour **Y**" + "suggéré pour vous" + lime `Suivre`), cut-out outfit collage on transparent bg, `Réagir` pill bottom-right; under the card a row of outline icons (save-to-board left, flag + send right).
- `OutfitSelfieCard`: full-bleed photo radius 12, avatar 52 white ring + handle white + "suggéré pour vous", outline `Suivre`; below: board icon, heart + count (Space Mono 12), flag, send.
- `DarkBanner` ("Unpacked est de retour"): `--ink` radius 12, padding 12, left icon tile 46 `--lavender-light` radius 8 with a coloured illustration, title Manrope 700 16 white, body 13 `#D9D9D9`, `Button/Primary-S` full width of the text column, close `✕` top-right white.
- `PromoBanner` (widget): gradient `--lavender-banner-from → to` radius 12, serif title 18, body 14 ink, `Button/Primary-S` lime, product image (phone widget mock) cropped on the right, close `✕`.
- `ProgressCard` ("Add 5 items to your Wardrobe"): white radius 12 height 56, coloured icon 24, title Manrope 600 14 + "Installation **30% complet**" (orange), close `✕`.
- `StatCard`: white radius 12, title Manrope 700 16, value Space Mono 20, optional chevron-circle.
- `AccordionBar`: height 52, radius 8, **full colour fill** (`--cyan`, `--orange`, `--lavender`), label Manrope 500 16 **white centered**, white 24 circle with ink chevron at right. Stacks with 16 gap.
- `ChallengeCard` (Réalisations): `--grey-50` radius 12, image 140 × 140 radius 8 with an orange star badge overlay, title Manrope 700 18, body 14 `--grey-600` (2 lines, ellipsis), lime `Button/Primary` (height 36), `CounterTag` top-right.
- `ArticleCard` (Thoughts): white radius 12; photo 320 high with `mono-display` white headline bottom-left; meta row Space Mono caps 13 (date left, book icon + "1 MIN" right); title Manrope 500 16; author Manrope 13 `--grey-400`. Compact variant: image left half + mono caps title right.
- `SuggestionCard` (Communauté): `--grey-50` radius 12 280 × 340, close `✕` top-left, "Suggéré pour vous" 14, avatar 72, name Manrope 700 16, handle 14, 3 white item thumbs 72 radius 6, lime `Suivre`. Horizontal carousel with page dots (active dot `--grey-450`).
- `ListRow`: icon 22 (or 52 `--grey-50` circle with icon) + title Manrope 600–700 16 + optional subtitle 13 + optional trailing `Button/Grey-S` or chevron; 1 pt `--grey-50` dividers.
- `StepCard` (side menu): `--grey-50` full-width block, orange person icon, "Étape 2 De 6" Manrope 700 16 + "Terminez la configuration pour recevoir votre badge !" 13, chevron right.

### Profile
- `Avatar`: pink `--pink` circle with lowercase initial in **white Manrope 400** (large), **cyan progress arc** around it (value = profile completion), white pill below with Manrope 600 11 "30%". Sizes: 44 (Home), 88 (Garde-robe), 72 (drawer).
- `ProfileCard` (Garde-robe): white radius 12 overlapping the lavender band, avatar top-left overflowing, 3 round shortcut buttons, name serif 26 centered, handle Manrope 14 `--grey-600`, `ProfileTabs`.
- `CategoryCircle`: 52 white circle with the item cut-out, label Manrope 500 14 below; selected = 1.5 pt `--lime` ring + bold label ("Tout").
- `ItemTile`: white radius 12, cut-out image, eye-off icon top-left, heart top-right (`--grey-200` fill).

### Overlays
- `FloatingMenu` — see FAB.
- `SideDrawer`: white panel 300 wide from the left, scrim on the rest; avatar 72 + name 700 + handle + "0 Suivre / 0 Abonnés" (Space Mono numbers); `StepCard`; list rows (Inviter des amis, Confidentialité et paramètres, Aide, Évaluer Whering); bottom: Partager le profil, Déconnexion.
- `BottomDrawerBar` (Canvas): black full-width bar 80 high, white Manrope 600 17 "Ajouter des articles", round ink handle with chevron-up on top edge.
- `ModalScreen`: close `✕` top-left + centered header; tabs with icons (Gallerie / Base de données / Web); dark album bar `--ink` (Space Mono-free, Manrope 14 white "Album : **Récentes**" + "Tous les albums ⌄").
- `NotificationToast` (illustration): lime card radius 8, avatar 32, "@user just styled you" Manrope 600 13, "Tap to review" 12, timestamp Space Mono 11, item thumb right.

### Empty states
Pattern used everywhere (Looks, Lookbooks, Selfies, Moodboard, Liste d'envies, Notifications):
1. **Collage illustration** centred, ~300 × 200: 2–3 white outfit cards or photos, radius 12, slightly **rotated (−6° / 0° / +6°)** and overlapping, soft shadow.
2. **Doodles** around it: 4-point sparkles (`--cyan`, `--orange`, `--lavender-deep`, `--pink`), a smiley `:)` stroke in `--pink` or `--lavender`, a globe sticker. Optional `StickerTag`s on the collage.
3. Title Manrope 700 16 centered `--ink` ("De nouveaux looks vous attendent !").
4. Body Manrope 400 14 centered `--grey-600`, max 300 wide ("Appuie sur le bouton plus pour commencer à styliser").
5. Optional CTA (`Button/Lavender` or FAB hint). Loading/AI states use **lavender petals** (8 ellipses in a ring, `--lavender-deep`) or **lavender pebbles** (row of ellipses).

### Canvas / outfit builder (Style tab)
- Top: `TopTabs` (Habillez-moi / Toile / Moodboard), `IconButton/Dark` filter left, lime `Sauvegarder` right.
- "Habillez-moi": vertical slots with Space Mono placeholders "Ajouter Hauts", "Ajouter Bas"; horizontal carousels of cut-outs with a pin icon above each; bottom dock (grey rounded) with 3 layout icons (selected = lavender fill) and a dark dice button.
- "Toile": `--grey-50` canvas, centered controls: round-dark rewind, lime `Sauvegarder`, round-dark undo; `BottomDrawerBar`.

---

## 7. Screens (reference)

| # | Screen | File | Key elements |
|---|---|---|---|
| 1 | Agenda · outfits sans IA | `app-screens/01-agenda-ai-outfits.jpg` | Location + bolt pills, WeekStrip (lime selected), WeatherPill, card "Bêta" with lavender petals, serif title "Tenues sélectionnées sans IA", lime "Voir de nouveaux looks", text "Non merci" |
| 2 | Home · For You | `02-home-for-you.jpg` | Avatar + "Hé Léa !", shortcuts Télécharger/Créer/Planifier/Réviser/Lire, chips, FeedCard |
| 3 | Agenda · FAB menu | `03-agenda-fab-menu.jpg` | FloatingMenu Télécharger / Planifier / Créer, FAB becomes ✕ |
| 4 | Garde-robe · Looks empty | `04-wardrobe-looks-empty.jpg` | Lavender band, ProfileCard, ProfileTabs, empty collage |
| 5 | FAB · Créer submenu | `05-fab-create-submenu.jpg` | Header "Créer" in lavender, Tenue / Lookbook / Liste de souhaits / Moodboard |
| 6 | Style · Habillez-moi | `06-style-dress-me.jpg` | Serif "Style", TopTabs, mono placeholders, pinned carousel, dock |
| 7 | Style · Toile | `07-style-canvas.jpg` | Grey canvas, rewind/Sauvegarder/undo, black "Ajouter des articles" bar |
| 8 | Style · Moodboard empty | `08-style-moodboard.jpg` | Photo collage + CELEB INSPO / LISBON GIRLS TRIP tags, doodles |
| 9 | Garde-robe · Articles | `09-wardrobe-items.jpg` | ProgressCard, DarkBanner "Unpacked", CategoryCircles, Search + 3 IconButtons, ItemTile |
| 10 | Ma liste d'envies | `10-wishlist-empty.jpg` | Centered header, product collage, floating FAB bottom-right (ink + grey halo) |
| 11 | Mes statistiques | `11-stats-overview.jpg` | Lavender gradient header, tabs Aperçu/Déballé, DarkBanner, StatCards, UsageSlider, ProgressRing, Badge |
| 12 | Mes statistiques (scroll) | `12-stats-accordions.jpg` | AccordionBars cyan / orange / lavender |
| 13 | Agenda · weather | `13-agenda-weather-widget.jpg` | PromoBanner gradient, card with pebbles "Ajoute plus de pièces…", lime CTA |
| 14 | Garde-robe · Lookbooks empty | `14-wardrobe-lookbooks-empty.jpg` | Collage with OFFICE / PARTY / SUMMER tags |
| 15 | Home · Outfit Selfies | `15-home-outfit-selfies.jpg` | OutfitSelfieCard, chip selected |
| 16 | Ajouter des articles | `16-add-items-gallery.jpg` | ModalScreen, icon tabs, dark album bar, cyan camera tile (system permission sheet on top) |
| 17 | Calendrier · Mois | `17-calendar-month.jpg` | Toggle lime, tabs, PromoBanner, CalendarMonth, Dark-Bar "Partager" |
| 18 | Thoughts | `18-thoughts-articles.jpg` | Search, ArticleCards with mono headlines |
| 19 | Réalisations · Défis | `19-achievements-challenges.jpg` | ChallengeCard, CounterTag "60 jours" |
| 20 | Notifications empty | `20-notifications-empty.jpg` | Phone mock collage, lime NotificationToast, Button/Lavender "Inviter des amis" |
| 21 | Ma communauté | `21-community.jpg` | Tabs Suggestion / Suivre / Abonnés, SuggestionCard carousel, ListRows with "Synchroniser" |
| 22 | Side menu | `22-side-menu.jpg` | SideDrawer, StepCard, list rows |
| 23 | Garde-robe · Selfies empty | `23-wardrobe-selfies-empty.jpg` | Selfie photo collage + doodles |

### Navigation map
```mermaid
flowchart LR
  TB((Tab bar)) --> C[Communauté · Home feed]
  TB --> A[Agenda]
  TB --> FAB{{+ FAB}}
  TB --> S[Style]
  TB --> G[Garde-robe]
  C --> N[Notifications] & SR[Search] & DR[Side drawer]
  C --> TH[Thoughts / Lire]
  DR --> CM[Ma communauté] & RE[Réalisations]
  A --> CAL[Calendrier mois]
  FAB --> T[Télécharger → Ajouter des articles]
  FAB --> P[Planifier → Calendrier]
  FAB --> CR[Créer → Tenue · Lookbook · Liste de souhaits · Moodboard]
  S --> S1[Habillez-moi] & S2[Toile] & S3[Moodboard]
  G --> G1[Articles · Looks · Selfies · Lookbooks]
  G --> ST[Mes statistiques] & WL[Liste d'envies]
```

---

## 8. Motion

| Interaction | Spec |
|---|---|
| Push sub-page | iOS slide from right, 300 ms |
| Modal (Ajouter des articles, Notifications, Thoughts) | slide up, close with ✕ |
| FAB → menu | `+` rotates 45° to `✕` (200 ms), scrim fades in, menu scales from 0.95 + fade (200 ms) from bottom center |
| Tabs | underline slides to the new tab (200 ms) |
| Side drawer | slides from left 280 ms + scrim |
| Chips / toggles / buttons | 150 ms colour change, press scale .97 |
| `prefers-reduced-motion` | opacity only |

---

## 9. Voice & copy

- French, **tutoiement** in most new copy ("Appuie sur le bouton plus…", "Découvre…"), friendly and short.
- Playful brand words: "Wherering", "Unpacked", "Jette un œil", "Habillez-moi".
- Empty states always say **what to do next** ("Appuie sur le bouton plus pour…").
- Numbers and dates in Space Mono, English editorial headlines in mono caps.

---

## 10. Accessibility (measured contrast)

| Pair | Ratio | Use |
|---|---|---|
| Ink `#242424` on lime | 13.1 : 1 | ✅ all lime buttons |
| White on lime | 1.2 : 1 | ❌ never |
| Ink on lavender `#CEB4FD` | 8.6 : 1 | ✅ |
| White on lavender (accordion "Longévité…") | 1.8 : 1 | ⚠️ seen in the app, avoid in new UI: use ink text |
| White on cyan `#00C2FF` | 2.1 : 1 | ⚠️ seen in the app, prefer ink text or bold 18+ |
| White on orange `#FF7515` | 2.7 : 1 | ⚠️ large/bold text only |
| `--grey-400` on white | 2.6 : 1 | placeholders / inactive only, never body text |
| `--grey-600` on white | 5.3 : 1 | ✅ secondary body |

Tap targets ≥ 44 pt; selected states never by colour alone (underline, bold, ring).

---

## 11. Do / Don't

**Do**
- Lime for the one main action; ink text on it.
- Respect the surface rule (§4.2).
- Use Space Mono for every number, counter, date and placeholder.
- Show the active tab label only; keep the FAB centred with its white halo.
- Build empty states with a rotated collage + doodles + bold title + grey helper text.

**Don't**
- Rounded-pill primary buttons (the app uses radius 6, not pills, for full-width CTAs).
- Serif for UI labels, buttons or headers of utility screens (those are Manrope 700).
- New accent colours or gradients other than the lavender banner gradient.
- Shadows on everything: the app is mostly flat.
- Real user names or photos.

---

## 12. Definition of done (for the AI)

- [ ] `tokens.css` with §2 only; no stray hex in components.
- [ ] Fonts loaded (Recoleta or Fraunces fallback, Manrope, Space Mono).
- [ ] Tab bar + FAB + floating menu identical to screenshots 02, 03, 05.
- [ ] Each component of §6 used where the app uses it; surface rule respected.
- [ ] Every screen you build compared side by side with its file in `app-screens/` at 390 × 844.
- [ ] Contrast and tap-target rules of §10 pass for new UI.
