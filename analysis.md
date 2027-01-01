# Luxury Royal Indian Wedding Invitation — Project Analysis

## 1. Executive Summary

This project is a rich, sophisticated **Luxury Royal Indian Wedding Invitation Website** built with **React 19**, **Vite 8**, **Tailwind CSS v4**, and **Framer Motion**. It combines warm champagne, ivory, dusty rose, mauve, and sage backgrounds with deep **Antique Gold (`#98713B`)**, **Royal Bronze (`#80603C`)**, **Burgundy (`#713B48`)**, and **Deep Plum (`#59404F`)** accents.

The website is **100% silent** (no music or audio controls anywhere), keeps all editable wedding information centralized inside `src/config/weddingConfig.js`, and showcases:
- A **full-height (~80–90vh) Rajasthani Haveli & Mughal carved palace double door** on the first page (`#home`).
- **Three distinct, clearly visible antique-gold & bronze royal frame variations** (`SectionFrame.jsx`) applied to every section.
- A **Heart-Shaped HTML Canvas Gold-Foil Scratch Card** with a **two-stage 3D double-door reveal** and **3D split-flap countdown timer**.
- A **compact, zero-gap 12-column editorial Bento photo gallery** with keyboard & mobile-swipe lightbox.
- An **interactive 5-chapter wedding events showcase** with sliding pill tabs and unique event animations.

---

## 2. Technology Stack

| Layer | Tool / Package | Version | Role |
| --- | --- | --- | --- |
| UI Framework | `react` / `react-dom` | `^19.3.1` | Component architecture and state |
| Build Tool | `vite` | `^8.4.5` | Dev server, HMR, and production bundling |
| Styling | `tailwindcss` / `@tailwindcss/vite` | `^4.3.5` | Responsive layout & royal theme tokens |
| Animations | `framer-motion` | `^15.0.3` | 3D door swings, flips, scroll progress, Bento reveals, tabs |
| Icons | `lucide-react` | `^1.94.0` | Clean modern UI icons |
| Confetti | `canvas-confetti` | `^1.9.4` | Celebration bursts on door open and heart reveal |
| Scratch Card | HTML5 `<canvas>` + SVG `<clipPath>` | Native | Symmetrical heart-clipped mouse & touch scratching |
| Calendar Export | `.ics` generator (`calendar.js`) | Native | Real downloadable calendar event |

---

## 3. Architecture & File Map

```text
Wedding/
├── index.html                        # SEO metadata, Google Fonts (Alex Brush, Cormorant Garamond, Plus Jakarta Sans)
├── vite.config.js                    # Vite + React + Tailwind v4 configuration
├── package.json                      # Dependencies & scripts
├── public/
│   └── images/                       # Bespoke sunlit garden wedding photography
│       ├── pastel-couple.jpg
│       ├── pastel-hands.jpg
│       ├── pastel-haldi.jpg
│       ├── pastel-sangeet.jpg
│       ├── pastel-reception.jpg
│       └── pastel-venue.jpg
└── src/
    ├── main.jsx                      # React root entry point
    ├── index.css                     # Rich royal palette, section gradients, royal button & keyframes
    ├── App.jsx                       # Page assembly with floating festive petals
    ├── config/
    │   └── weddingConfig.js          # Single source of truth for all editable wedding details
    ├── utils/
    │   ├── calendar.js               # Generates and downloads .ics calendar file
    │   └── exportPdf.js              # Optional PDF helper
    └── components/
        ├── SectionFrame.jsx          # 3 visible royal frame styles: palace, floral, modern
        ├── RoyalBotanicals.jsx       # Reusable SVGs (FloralCorner, GoldCornerOrnament, RoyalDivider, Rings, Mandala)
        ├── FloatingNav.jsx           # 7-link royal pill nav, scroll progress ribbon, mobile drawer
        ├── MainInvitationCard.jsx    # Full-height Rajasthani palace double door (first page only)
        ├── ScratchDateCard.jsx       # Heart-shaped gold-foil scratch card + two-stage 3D door reveal
        ├── CountdownTimer.jsx        # 3D split-flap countdown (Days, Hours, Minutes, Seconds)
        ├── CoupleIntro.jsx           # Opposite-sliding bride & groom portraits + pulsing heart
        ├── PhotoGallery.jsx          # Compact zero-gap 12-column Bento grid + swipe lightbox
        ├── EventsStorybook.jsx       # Interactive 5-event chapter showcase
        ├── VenueSection.jsx          # Mask-reveal venue photo, bouncing pin, Google Maps embed
        ├── RsvpSection.jsx           # Validated RSVP with honest backend/fallback handling
        └── Footer.jsx                # Deep Plum & Champagne closing blessing card
```

---

## 4. Visual Design System

### Rich Royal Palette
- **Backgrounds**: Royal Champagne (`#EAD8B8`), Warm Ivory (`#F7F0E5`), Pearl Cream (`#F3EBDD`), Soft Sand (`#E6D5BC`), Warm Beige (`#DCC8AA`), Dusty Rose (`#D6A5A0`), Muted Peach (`#E8B9A4`), Elegant Mauve (`#B99BAA`), Soft Sage (`#A9B39A`).
- **Rich Accents**: Deep Antique Gold (`#98713B`), Royal Bronze (`#80603C`), Champagne Gold (`#B18A4B`), Dark Rose Gold (`#A96F68`), Burgundy (`#713B48`), Deep Plum (`#59404F`), Espresso Brown (`#49372F`).

### Section Background & Frame Matrix

| Section | Background Theme | Frame Style (`SectionFrame`) |
| --- | --- | --- |
| Main Invitation (`#home`) | Royal Champagne + Warm Ivory | `palace` (Style A) |
| Scratch Date (`#wedding-date`) | Champagne + Warm Beige | `palace` (Style A) |
| Countdown (inside `#wedding-date`) | Soft Sand + Ivory | Rounded double-gold border |
| Couple Introduction (`#couple`) | Dusty Rose + Pearl Cream | `floral` (Style B) |
| Photo Gallery (`#gallery`) | Warm Ivory + Muted Peach | `floral` (Style B) |
| Events Showcase (`#events`) | Royal Champagne + Soft Mauve | `modern` (Style C) |
| Venue (`#venue`) | Pearl Cream + Sage | `floral` (Style B) |
| RSVP (`#rsvp`) | Dusty Rose + Warm Ivory | `modern` (Style C) |
| Footer | Deep Plum (`#3C2935` → `#59404F`) + Champagne | `modern` (`dark`) |

---

## 5. Key Interactive Features

1. **Full-Height Rajasthani Palace Double Door (`MainInvitationCard.jsx`)**:
   - Appears **only on the first page (`#home`)** occupying ~80–90% of viewport height.
   - Carved Mughal floral/geometric relief, recessed panels, split central mandala, antique-brass handles, **"YOU ARE CORDIALLY INVITED"**, and **"OPEN YOUR INVITATION"**.
   - Click sequence: mandala glow → vertical golden seam light → smooth 3D outward swing (`rotateY(±114deg)`) → confetti burst → reveals the main invitation card inside, with a **Close Palace Doors** toggle below.
2. **Heart-Shaped Scratch Card + Double-Door Reveal (`ScratchDateCard.jsx`)**:
   - Symmetrical heart SVG clip-path applied to both card and HTML Canvas gold-foil layer.
   - Stage 1: Mouse/touch scratch auto-triggers at ~48% erased.
   - Stage 2: Foil dissolves; miniature ivory/champagne double doors swing outward in 3D.
   - Stage 3: Reveals **THE BIG DAY**, date, confetti, floating hearts, blooming corner flowers, **Add to Calendar** (`.ics`), and **Scratch Again**.
3. **3D Split-Flap Countdown (`CountdownTimer.jsx`)**:
   - Animated 3D `rotateX` digit flips with distinct idle motion (**Days** float, **Hours** tilt, **Minutes** glow, **Seconds** pulse) plus **"Today Is The Day!"** completion celebration.
4. **Compact Zero-Gap Bento Gallery (`PhotoGallery.jsx`)**:
   - 12-column `grid-flow-dense` layout with tight `gap-3.5 / sm:gap-4`, filling 100% of width with zero empty cells, rich antique-gold borders, unique reveals, and keyboard/swipe lightbox.
5. **Interactive Events Showcase (`EventsStorybook.jsx`)**:
   - Horizontal chapter tabs with sliding `layoutId` highlight transitioning a featured card across **Haldi, Mehendi, Sangeet, Wedding, and Reception**, plus a mini timeline strip.
6. **Honest RSVP (`RsvpSection.jsx`)**:
   - Full validation with **Joyfully Accept** / **Regretfully Decline** buttons. Submits to `rsvp.endpointUrl` when configured; otherwise clearly discloses no backend is connected with optional WhatsApp/Email links.

---

## 6. Build & Performance Metrics

Latest production build (`npm.cmd run build`):
- `dist/index.html`: **`1.49 kB`** (gzip `0.83 kB`)
- `dist/assets/index-*.css`: **`63.63 kB`** (gzip `11.29 kB`)
- `dist/assets/index-*.js`: **`471.23 kB`** (gzip `150.02 kB`)
- Build time: **`1.23s`**
- Status: **0 errors, 0 warnings** (under `500 kB`).

### Launch Checklist
1. Update placeholder names, parents, dates, venue, and map links in `src/config/weddingConfig.js`.
2. Replace images inside `public/images/` with final couple and venue photos.
3. Configure `rsvp.endpointUrl` (or add `rsvp.whatsappNumber` / `rsvp.contactEmail`) in `src/config/weddingConfig.js`.
