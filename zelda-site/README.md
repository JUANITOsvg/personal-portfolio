# Zelda site (archived)

Astro static site, "Navigator" direction (see DIRECTION.md, BUILD.md).

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs dist/ — deploy to Cloudflare Pages, Netlify or Vercel
```

## Adding content (no code)

All content is YAML. Save the file and the dev server reloads. A typo or missing
field stops the build with a message that names the file and field.

| To add…                | Do this                                                                                   |
| ---------------------- | ----------------------------------------------------------------------------------------- |
| A case-study deck      | Copy `src/content/decks/_TEMPLATE.yaml.example` to `src/content/decks/<name>.yaml`        |
| A real PDF deck        | Put the PDF (and an optional cover image) in `public/decks/`, set `pdf:` / `cover:`       |
| A "Watch Me Present" video | Copy `src/content/videos/_TEMPLATE.yaml.example` to `src/content/videos/<name>.yaml` |
| Hide something         | Decks: `featured: false`. Videos: delete the file.                                        |
| Reorder                | Change `order:` (lower comes first)                                                       |

Videos accept Loom, YouTube or Vimeo links — share/watch links are converted to
embeds automatically. The video with the lowest `order` becomes the big featured
player; the rest appear under "More walkthroughs". Set `deck:` to a deck file
name (without `.yaml`) to add an "Open the deck" link under the video.

With no video files, the section shows a "recording coming soon" placeholder.

## Everything else

Headline, links, pillars, experience and certifications: `src/data/site.ts`.

- `calendlyUrl` — your 15-min booking link (empty falls back to email).
- Resume: replace `public/Juan-Suazo-Verger-Resume.pdf`.
- Set `site` in `astro.config.mjs` to your final domain before deploying.
