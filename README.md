# Juan Suazo — sites

| Folder | What | Stack | Dev URL |
| --- | --- | --- | --- |
| `portfolio-site/` | Live portfolio ("Field Report" design). Deployed to Netlify. | Static HTML/CSS/JS in `site/` | http://localhost:5500 |
| `zelda-site/` | Earlier "Navigator" (Zelda-calibrated) build. Archived. | Astro 6 | http://localhost:4321 |

## Dev

```bash
npm --prefix zelda-site install          # first time only
npm --prefix zelda-site run dev & npm --prefix portfolio-site run dev
```

## Deploy (portfolio-site)

Netlify, base directory `portfolio-site`, publish `site` (see `portfolio-site/netlify.toml`).
The contact form is a Netlify Form (`site/contact.html`, form name `contact`).
