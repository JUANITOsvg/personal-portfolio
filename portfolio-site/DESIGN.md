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

<!-- impeccable:design-map -->
Name: Juan Suazo Portfolio
Colors: primary: accent #1D6A6C; neutral: page #EEECE6; functional: danger #A8322A; primary: accent-text #134C4E; primary: accent-hover #175759; primary: accent-on-dark #9FC9C9 (+6 more in the sidecar)
Fonts: Schibsted Grotesk (display, stat); IBM Plex Sans (headline, title, lead, body, small, label); IBM Plex Mono (mono)
Spacing: gutter 24px, section 140px, section-sm 96px, wrap 1180px
Radius: none 0px
North Star: "The Field Report"
Rules:
- The One Accent Rule. Teal is the only hue on the page.
- The Teal-Text Rule. Running teal text uses #134C4E on light grounds and #9FC9C9 on graphite.
- The Caps-Are-Labels Rule. Uppercase with tracking is only for text at 13px and below.
- The Lining Figures Rule. `body` sets `font-variant-numeric: lining-nums`, so figures stay lining across every face and fallback.
Elevation:
- Card lift: 0 14px 30px -18px rgba(21,25,27,0.35)
- Offset text shadow: on h1, h2 and stat numbers, as above.
Don't:
- Don't add emblems, triangles, diamonds, circles or eye shapes anywhere.
- Don't set headings in all caps or track anything above 13px.
- Don't round a corner.
- Don't use raw #1D6A6C for body-size text, or #8E8C85 for any text.
- Don't use game wording ("unit data", "quest", "mission") in copy.
- Don't animate width, padding or margin.
Do:
- Do lead every screen with text and real numbers taken from the resume.
- Do use squares for markers, → for eyebrows, and rulers between sections.
- Do keep one primary and one secondary button per action group.
Full: .impeccable/design-full.md (read a section when you need its detail)
