# Build Spec

Keep the existing section structure exactly. Rebuild the design, CSS, markup, and animations.

## Page sections (keep this order)

1. `#top` — Hero. Triangle emblem, h1 in Cormorant at 80–96px, eyebrow, sub, 2 CTAs, trust line.
2. `#value` — "How I Drive Value." 3 pillar cards (Architecture & Cost / Stakeholder Alignment / Executive Storytelling).
3. `#decks` — "Featured Strategy Decks." 3 deck cards, open viewer dialog on click.
4. `#present` — "Watch Me Present." Video placeholder (no real videos yet — slot for future Loom).
5. `#journey` — "The Journey." Timeline (experience) + Certification Quest aside (certs).
6. `#contact` — CTA + email/LinkedIn/Calendly links.
7. Footer — name, location, GMT-3, year.

Nav: Value · Case Studies · Watch Me Present · Journey · Book Intro (CTA)

## What to keep (do not rewrite)

| File | Action |
|---|---|
| `src/data/site.ts` | Keep as-is. Source of all copy. |
| `src/components/Slide.astro` | Keep. Used in deck viewer. |
| `src/content/decks/*.yaml` | Keep. 3 real case studies. |
| `src/content/content.config.ts` | Keep. Zod schemas. |
| `src/lib/embed.ts` | Keep. |
| `public/favicon.svg` | Keep. Triangle brand mark. |
| `public/Juan-Suazo-Verger-Resume.pdf` | Keep. |

## What to gut and rebuild

| File | Action |
|---|---|
| `src/pages/index.astro` | Rebuild from scratch. Clean semantic markup, no inline SVG blobs. |
| `src/styles/global.css` | Rebuild. New token system from DIRECTION.md palette. |
| `src/scripts/main.ts` | Strip fireflies canvas + IntersectionObserver reveals. Keep deck viewer dialog + scroll-spy. |
| `src/components/SectionMark.astro` | Replace or drop. No ringed medallion. |
| `src/layouts/Layout.astro` | Update head: new fonts (Cormorant Garamond + DM Sans via @fontsource-variable), new theme-color. |

## Design tokens (from DIRECTION.md)

```css
--page:    #F5F1E8;
--ink:     #1A1510;
--accent:  #B8762A;
--surface: #EDE7D6;
--muted:   #8A7E6A;
--display: 'Cormorant Garamond', serif;   /* h1 only, 80–96px desktop */
--sans:    'DM Sans', sans-serif;          /* everything else */
--wrap:    1180px;
--radius:  8px;  /* soft */
```

## Motion rules

- Hero text: single entrance on load (`data-enter`), slow fade-up. No bounce.
- Cards: 2px lift on hover. No tilt.
- Nav links: underline draws on hover.
- Deck viewer: keep existing open/close logic.
- Fireflies: remove entirely.
- Scroll reveals: remove entirely. Content is visible on load.
- Reduced motion: everything static.

## Build sequence

1. Update `Layout.astro` — swap fonts, update meta/theme-color.
2. Write new `global.css` — tokens, grid, type scale, button styles, card styles.
3. Rebuild `index.astro` section by section, pulling copy from `site.ts`.
4. Strip `main.ts` — remove fireflies + reveals, keep viewer + scroll-spy.
5. Test at 1440, 1024, 768, 390.

## No photographs

Zero raster images exist. Type, layout, and case study deck cards carry the page. Do not add placeholder images.
