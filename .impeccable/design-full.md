---
name: Juan Suazo Portfolio
description: A light, square-cornered strategy portfolio — graphite on limestone with a single petrol-teal accent.
colors:
  page: "#EEECE6"
  surface: "#E4E1D9"
  surface-2: "#DAD6CC"
  ink: "#15191B"
  ink-2: "#22282A"
  text-secondary: "#4A4F51"
  muted: "#8E8C85"
  accent: "#1D6A6C"
  accent-text: "#134C4E"
  accent-hover: "#175759"
  accent-on-dark: "#9FC9C9"
  danger: "#A8322A"
typography:
  display:
    fontFamily: "'Schibsted Grotesk', sans-serif"
    fontSize: "clamp(48px, 7.4vw, 96px)"
    fontWeight: 500
    lineHeight: 1.02
    letterSpacing: "-0.018em"
  stat:
    fontFamily: "'Schibsted Grotesk', sans-serif"
    fontSize: "clamp(40px, 5.2vw, 76px)"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "'IBM Plex Sans', sans-serif"
    fontSize: "clamp(28px, 3.4vw, 44px)"
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: "-0.028em"
  title:
    fontFamily: "'IBM Plex Sans', sans-serif"
    fontSize: "clamp(18px, 1.8vw, 21px)"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "-0.015em"
  lead:
    fontFamily: "'IBM Plex Sans', sans-serif"
    fontSize: "clamp(17px, 1.5vw, 19px)"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "'IBM Plex Sans', sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.65
  small:
    fontFamily: "'IBM Plex Sans', sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.4
  label:
    fontFamily: "'IBM Plex Sans', sans-serif"
    fontSize: "11px"
    fontWeight: 500
    letterSpacing: "0.18em"
  mono:
    fontFamily: "'IBM Plex Mono', ui-monospace, monospace"
    fontSize: "12px"
    fontWeight: 400
    letterSpacing: "0.04em"
rounded:
  none: "0px"
spacing:
  gutter: "24px"
  section: "140px"
  section-sm: "96px"
  wrap: "1180px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.page}"
    rounded: "{rounded.none}"
    padding: "0 24px"
  button-primary-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.page}"
    rounded: "{rounded.none}"
    padding: "0 24px"
  button-secondary:
    backgroundColor: "rgba(21,25,27,0.04)"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0 24px"
  button-secondary-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.page}"
    rounded: "{rounded.none}"
    padding: "0 24px"
  panel:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.none}"
    padding: "32px 36px 32px 44px"
  tag:
    backgroundColor: "transparent"
    textColor: "{colors.text-secondary}"
    rounded: "{rounded.none}"
    padding: "6px 12px"
---

# Design System: Juan Suazo Portfolio

## Overview

**Creative North Star: "The Field Report"**

The page reads as a strategy briefing: a document a hiring manager or VP of Data would recognise from their own work. It takes its grammar from the YoRHa interface (square corners, measured ruler dividers, ink-fill buttons, square markers, arrow labels) and edits out everything that reads as a game. There are no emblems, no all-caps headings and no in-world wording. What remains is precision: the visual language of measurement, which suits a data strategist.

The audience is a time-pressed recruiter or technical leader deciding fit in under five minutes. The first screen has to establish credibility with hard numbers and leave nothing between arrival and a booked intro call.

**Key Characteristics:**
- Light-first: limestone paper, graphite ink, one petrol-teal accent
- Zero border-radius everywhere
- Text leads every screen: no emblem, illustration or decorative symbol above a heading
- Caps and tracking are reserved for 11px labels; headings stay in sentence case
- Numbers are data: big Schibsted Grotesk figures with lining numerals and a faint teal offset shadow

## Colors

Graphite on limestone with a single cool accent. The palette is cooler than cream on purpose, so it reads as a consulting report rather than artisan stationery.

### Primary
- **Petrol Teal** (#1D6A6C): The only accent. Used for button fills, square markers, ruler lead bars and the selection colour. It reaches 5.3:1 against the page, so it is safe for large text but is mainly used as a fill.
- **Teal Text** (#134C4E): Teal for running text, tags and links on light grounds (8.2:1).
- **Teal on Dark** (#9FC9C9): Teal for text and markers on the graphite band (9.8:1).

### Functional
- **Danger** (#A8322A): Form validation errors only (field border and error message). It is not a design accent.

### Neutral
- **Limestone** (#EEECE6): Page ground.
- **Surface** (#E4E1D9): Inset panels such as timeline items, video slots and form fields.
- **Surface 2** (#DAD6CC): Focused or pressed inset.
- **Graphite** (#15191B): Headings, body text, the CTA band and the button fill colour on hover.
- **Text Secondary** (#4A4F51): Supporting copy and labels (7.0:1 on the page).
- **Muted** (#8E8C85): Decorative only: resting nav markers and separators. Never used for text (2.8:1).

### Named Rules
**The One Accent Rule.** Teal is the only hue on the page. Status, emphasis and interactivity all come from teal, graphite or weight, never a second colour.

**The Teal-Text Rule.** Running teal text uses #134C4E on light grounds and #9FC9C9 on graphite. Raw #1D6A6C is for fills and markers.

## Typography

**Display Font:** Schibsted Grotesk 600 (h1, brand name and stat numbers)
**Body Font:** IBM Plex Sans 400/500/600
**Readout Font:** IBM Plex Mono 400/500 (panel counters, rail labels, slide heads, proof labels: the 'readout' layer)

**Character:** All sans (palo seco). Schibsted Grotesk is a dense newspaper grotesk: it gives the h1 and figures a report-headline voice and is set tight (-0.03 to -0.035em). IBM Plex Sans carries everything else in plain sentence case; its open apertures and tall x-height keep body and 11px labels readable, and it shares skeletons with IBM Plex Mono.

### Hierarchy
- **Display** (Schibsted Grotesk 600, clamp(40px, 5.8vw, 76px), lh 1.04, -0.035em, balanced): The h1 only. Emphasis uses `<em>` in upright teal. Text shadow `0.06em 0.06em 0 rgba(21,25,27,0.07)`.
- **Stat** (Schibsted Grotesk 600, 30–60px): Proof numbers, set with `font-variant-numeric: lining-nums tabular-nums`. Text shadow `0.12–0.15rem` offset in `rgba(29,106,108,0.2)`.
- **Headline** (IBM Plex Sans 500, clamp(28px, 3.4vw, 44px), -0.028em): Section h2, with a faint 0.12rem offset shadow.
- **Title** (IBM Plex Sans 500, 18–21px): h3 and case titles.
- **Body** (IBM Plex Sans 400, 16px, lh 1.65); **Lead** (17–19px, text-secondary).
- **Label** (IBM Plex Sans 500, 11px, 0.18em tracking, uppercase): Eyebrows, nav, tags, meta rows. Never smaller than 11px.
- **Button** (IBM Plex Sans 500, 12.5px, 0.14em tracking, uppercase).

### Named Rules
**The Caps-Are-Labels Rule.** Uppercase with tracking is only for text at 13px and below. Headings are never all-caps.

**The Lining Figures Rule.** `body` sets `font-variant-numeric: lining-nums`, so figures stay lining across every face and fallback.

## Layout

- `.wrap` is `min(1180px, 100% − 48px)`. Every block sits on the wrap edges.
- Sections are `padding-block: 140px` (96px on mobile). A section next to a ruler uses 96px (72px on mobile) on that side, so the gap is shared rather than doubled.
- Section intros sit on a 12-column grid spanning 8 columns.
- **Hero:** full viewport. It runs: ruler, a meta row (identity left, location right), a two-line h1 across the wrap, a dashed divider, then a 12-column row with the lead and CTAs in cols 1–5 and a "Track record" box in cols 7–12 (6–12 at ≤1100px), then a closing ruler. Below 900px the row stacks with lead and CTAs first, so the main button stays on the first screen.
- Breakpoints: 1100px (hero columns rebalance), 1024px (journey stacks), 900px (nav collapses, value grid and hero stack), 768px (timeline stacks), 600px (proof rows go horizontal), 480px (buttons go full width).

## Elevation & Depth

Flat. Depth comes from rules, inset surfaces and the graphite band.

### Shadow Vocabulary
- **Card lift** (`0 14px 30px -18px rgba(21,25,27,0.35)`): Only on hover of linked cards, together with `translateY(-2px)`.
- **Offset text shadow**: on h1, h2 and stat numbers, as above. It is the system's one nod to the YoRHa offset print.

### Ground
A fixed `body::before` layer draws a 4px measurement grid at 2.8% graphite plus a soft edge vignette. The graphite CTA band repeats the grid at 3% limestone.

## Shapes

- **Radius: 0 everywhere.** The reset sets `border-radius: 0` on every element.
- **Markers:** 5–6px solid squares (teal for active or earned, muted at rest, outlined for in-progress). Never diamonds or circles.
- **Brand mark:** two horizontal bars (16px teal over a 62%-width graphite bar). No triangle or emblem.
- **Ruler (`.nier-rule`):** a 1px graphite hairline at 55% opacity, a 44×4px teal lead bar on the left, and 1px tick marks every 8px that fade out by 62% of the width. It goes between major sections, aligned to the wrap.
- **Panel bars (`.nier-panel`):** a 3px teal bar plus a 1px graphite hairline drawn as a background gradient on the left edge of inset panels (timeline items).
- **Viewfinder corners:** 18px L-brackets on video slots.

## Components

### Buttons — ink fill
- Min height 48px (40px for `.btn--sm` in the nav), padding 0 24px, uppercase 12.5px label, arrow glyph.
- `::before` fill with `transform: scaleX(0)`, origin right. On hover it goes to `scaleX(1)` with origin left over 240ms `cubic-bezier(0.23,1,0.32,1)`: it wipes in from the left and exits to the right.
- **Primary:** teal at rest; graphite fills in. On the graphite band, limestone fills in and the text flips to graphite.
- **Secondary:** a 4% graphite tint with top and bottom rules only (rails); graphite fills in and the text flips to limestone.
- Press: `scale(0.97)` over 160ms. The arrow nudges 4px on hover.

### Navigation
Fixed, 68px tall with a 2px graphite top rule over 94% limestone with blur. Links are 11px labels, each led by a 5px square that turns teal on hover or `aria-current` (set by scroll-spy). Below 900px the links collapse into a full-screen panel with 56px rows.

### Case list
A full-width row on a 96px / 1fr / auto grid: a Schibsted Grotesk number, the tag, title and focus items, and a "Read →" link. Hover wipes in a 6% teal panel from the left (260ms, scaleX), turns the number and arrow teal, and advances the arrow 6px.

### Track record (hero)
A 1px bordered box with a label header row ("Track record" · employer and years) and three proof cells divided by hairlines. On phones each cell becomes a horizontal row.

### Panels (home)
Each home section is a full-screen panel that sticks (`top: min(0, 100vh − height)`), so the next one slides over it. While covered, the panel scales to 0.92, rises 6vh, blurs up to 8px (fine pointer only), fades to 25%, and a graphite veil rises to 55%. Every panel opens with a ruler head: a mono `01 / 06` counter, the section name and an optional right-aligned aside. Lenis provides smooth scrolling; Lenis Snap gives a proximity pull (40%) to each panel start and to the bottom of tall panels.

### Rail
A fixed right-edge progress rail (from 1280px wide): a dotted track with a teal scaleY fill, six 9px square nodes (the active one teal, scaled 1.25), and mono labels that appear on hover. It switches to a dark variant over the graphite band.

### Deck stage
On the left: case tabs (mono number, label, title) with a teal scaleX top bar on the selected tab. On the right: a 16:10 graphite screen with slides (title, bullets, flow, matrix, stats, bars, decision), then a bar with prev/next squares, tick progress, a mono counter and a "Full case study →" link. Arrow keys flip slides; at the end of a deck, next continues into the following deck.

### Certifications
A ruled list: name and issuer on the left, a square-marked status on the right.

## Motion

- Easing tokens: `--ease-out: cubic-bezier(0.23,1,0.32,1)` for UI and entrances; `--ease-in-out: cubic-bezier(0.77,0,0.175,1)` for the ruler draw. Colour changes use `ease`.
- **Hero entrance (once on load):** the rulers draw in with `clip-path` over 640ms, then the meta row, h1, divider, lead and record rise 14px over 700ms, staggered at 220, 300, 400, 480 and 560ms.
- **Scroll reveal:** each block fades in once, rising 12px over 500ms, behind a `.js` class so content shows without JS.
- Hover effects are gated behind `(hover: hover) and (pointer: fine)`. UI transitions stay at or under 260ms; exits are faster than entrances (nav panel: 220ms in, 160ms out).
- Reduced motion: no entrance, reveal or movement. Only colour and opacity transitions remain, and nothing is hidden.

## Do's and Don'ts

### Do:
- **Do** lead every screen with text and real numbers taken from the resume.
- **Do** use squares for markers, → for eyebrows, and rulers between sections.
- **Do** keep one primary and one secondary button per action group.

### Don't:
- **Don't** add emblems, triangles, diamonds, circles or eye shapes anywhere.
- **Don't** set headings in all caps or track anything above 13px.
- **Don't** round a corner.
- **Don't** use raw #1D6A6C for body-size text, or #8E8C85 for any text.
- **Don't** use game wording ("unit data", "quest", "mission") in copy.
- **Don't** animate width, padding or margin. Hover fills use `scaleX`.
