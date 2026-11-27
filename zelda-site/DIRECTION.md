# Design Direction: The Navigator (Zelda-calibrated)

**Kind:** service  
**Vibe reference:** Breath of the Wild UI — large type, ruthless whitespace, nothing decorative. Epic scale, not artisan scale.

---

## Typography

| Role | Font | Notes |
|---|---|---|
| Display (h1 only) | Cormorant Garamond | Large. 72px+ at desktop. This is the Zelda move — ancient, epic, not delicate. |
| Body + UI | DM Sans | Everything else. 16px body, 14px meta. Clean, no personality fights. |

**Rule:** Cormorant only appears in h1 and one statement moment. Everything else is DM Sans. Cormorant small = jewelry. Cormorant huge = legend.

---

## Color Palette

| Token | Hex | Use |
|---|---|---|
| `--page` | `#F5F1E8` | Page ground. Warm Hyrule limestone, not parchment. |
| `--ink` | `#1A1510` | Body text, headings. Deep warm black. |
| `--accent` | `#B8762A` | Deep amber gold. Ancient, not shiny. CTAs, active states, triangle mark tint. |
| `--surface` | `#EDE7D6` | Cards, code frames, inset areas. |
| `--muted` | `#8A7E6A` | Secondary text, dividers, eyebrows. |

No violet. No orange-red. No bright gold. The amber is the only warm accent — used sparingly.

---

## Layout

- **Hero:** Full screen. Triangle emblem top-left. h1 in Cormorant at 80–96px. One hard fact inline. Two CTAs max.
- **Sections:** One idea per screen. Strong left-axis. Horizontal rule dividers. No diagonal cuts, no overlapping elements.
- **Cards:** Case study cards feel like mission briefings — labeled, structured, numbered. Not portfolio pieces.
- **Whitespace:** Ruthless. 120–160px section gaps at desktop.
- **Grid:** `.wrap` max 1180px, equal left/right edges.
- **Nav:** `nav-split` — brand mark left, links right. No mega nav.
- **Footer:** `footer-columns` — name, links, location, timezone.
- **Buttons:** `arrow` style — directional, decisive. Not rounded pill.
- **Radius:** `soft` — not sharp (crypto), not round (consumer app).

---

## Motion

**Level:** Low-medium. Deliberate, never decorative.

- Hero text enters once on load (`data-enter`). Slow reveal, not bounce.
- Card lifts 2px on hover. No tilt, no float.
- Photo/visual zoom 1.02 inside frame on hover.
- Underlines draw on nav links.
- Nothing animates on scroll except dealt moments.
- Reduced motion: everything rests, nothing hidden.

---

## Taste Dials

```
radius:     soft
buttons:    arrow
nav:        nav-split
footer:     footer-columns
close:      close-type
rhythm:     space
mark:       wordmark
```

---

## What to Avoid

- Cormorant at small sizes → reads jewelry/editorial
- Decorative dividers, ornamental patterns, micro-illustrations
- Organic/asymmetric layouts (Zelda's UI is grid-precise)
- Bright gold or yellow (#d4af37 from old site is too "jewelry store")
- Any animation triggered by scroll position (except dealt moments)

---

## What Makes It Zelda

1. **Scale of type** — h1 that takes up real estate, not timid
2. **Restraint** — few elements on screen, each with purpose
3. **The triangle** — existing brand mark, ancient/geometric, keep prominent
4. **Amber accent** — warm light, not decoration, used like a waypoint marker
5. **Whitespace as world-building** — empty space isn't empty, it's the landscape

---

## Existing Assets to Carry Forward

| Asset | Location | Action |
|---|---|---|
| Triangle SVG | `public/favicon.svg` + inline hero | Keep. Scale up in hero. |
| `site.ts` copy | `src/data/site.ts` | Keep. Source of truth. |
| `Slide.astro` | `src/components/Slide.astro` | Keep. Reuse in deck viewer. |
| Deck YAMLs | `src/content/decks/*.yaml` | Keep. 3 real case studies. |
| Deck viewer logic | `src/scripts/main.ts` | Keep. Gut animation/firefly code, keep viewer. |
| `embed.ts` | `src/lib/embed.ts` | Keep. |
| Resume PDF | `public/Juan-Suazo-Verger-Resume.pdf` | Keep. |
| `content.config.ts` | Zod schemas | Keep. |

Gut: `index.astro` (rebuild from scratch), `global.css` (new token system), `SectionMark.astro` (replace), fireflies canvas, all inline SVG icon blobs.
