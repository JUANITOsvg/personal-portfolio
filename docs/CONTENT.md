# Adding content

Videos, projects and case studies each live in their own folder under `site/`:

```
site/videos/videos.json              site/videos/assets/
site/projects/projects.json          site/projects/assets/
site/case-studies/case-studies.json  site/case-studies/assets/
```

1. Put images, diagrams, posters or video files in that folder's `assets/`.
2. Add an entry to the folder's JSON file. Each file ends with a commented sample
   entry between `COPY FROM HERE` and `TO HERE`: copy it into `"items": [ ]`, drop
   the `/* */`, change the values. Comments (`//`, `/* */`) and a trailing comma are
   fine; the build strips them. Order doesn't matter: lists sort by `date`.
3. Run `npm run dev` (it rebuilds on save) or `npm run build`.

The build writes the cards into the list page and the home page, and one page per
case study (`site/case-studies/<id>.html`). The built pages are committed, so
always run the build before committing; any static host serves `site/` as-is. `npm run check` validates without
writing. A bad entry (missing field, missing file, duplicate id) stops the build and
says which entry and why; nothing is half-written.

Rules for every entry:

- `id`: lowercase-with-dashes, unique. Becomes the anchor and, for case studies, the page name.
- `date`: `"2026-12"` or `"2026-12-04"`. Sorts newest first.
- `featured: true`: shown on the home page (two at most per section). If nothing is
  featured, the home page shows the two newest.
- `draft: true`: kept out of the site.
- Asset paths are relative to the folder: `"assets/lakehouse.png"`. Full URLs also work.
- Every sentence must be true. No numbers you can't show.

## Video — `site/videos/videos.json`

```json
{
  "items": [
    {
      "id": "lakehouse-in-12-minutes",
      "title": "A lakehouse in 12 minutes",
      "summary": "One sentence on what the viewer learns.",
      "date": "2026-12",
      "duration": "12:40",
      "topic": "Lakehouse",
      "youtube": "VIDEO_ID",
      "featured": true
    }
  ]
}
```

Source, one of: `"youtube": "VIDEO_ID"` (the part after `watch?v=`; embedded without
tracking until play), `"loom": "VIDEO_ID"`, or `"file": "assets/talk.mp4"` with an
optional `"poster": "assets/talk.jpg"`.

## Project — `site/projects/projects.json`

```json
{
  "items": [
    {
      "id": "governed-rag-blueprint",
      "title": "Governed RAG on a lakehouse",
      "kind": "Blueprint",
      "summary": "The problem and what the blueprint decides, in one or two sentences.",
      "date": "2026-12",
      "image": "assets/governed-rag.png",
      "imageAlt": "Ingest, index, orchestrate and evaluate layers",
      "tags": ["Databricks", "Unity Catalog", "MCP"],
      "link": "https://github.com/JUANITOss/governed-rag",
      "caseStudy": "governed-rag",
      "featured": true
    }
  ]
}
```

- `kind`: Blueprint, Build or Prototype.
- The card links to `link` if set (repo, write-up), otherwise to the case study named
  in `caseStudy`, otherwise it is a plain card. `image`, `tags`, `link`, `caseStudy` are optional.

## Case study — `site/case-studies/case-studies.json`

Each entry becomes a full page. Every block below `type` is optional: leave out what
you have nothing true for and that section is skipped.

```json
{
  "items": [
    {
      "id": "governed-rag",
      "title": "Governed RAG for a regulated support team",
      "summary": "Two sentences: the organization (say if fictional) and the decision.",
      "date": "2026-12",
      "domain": "Fintech support",
      "driver": "Compliance",
      "scope": "Retrieval + agents",
      "type": "Exercise",
      "image": "assets/governed-rag-card.png",
      "imageAlt": "Target architecture",
      "tags": ["Databricks", "MCP"],
      "featured": true,

      "context": {
        "lead": "Why this design fits this domain.",
        "constraints": [
          { "label": "Compliance", "text": "Answers must cite the source; PII never leaves the region." },
          { "label": "Cost", "text": "..." }
        ]
      },

      "options": {
        "lead": "What was chosen and what it gave up.",
        "rows": [
          { "option": "Fine-tune a model", "why": "Stale within weeks; no citations", "givesUp": "" },
          { "option": "Governed RAG", "why": "Citations and ACLs by design", "givesUp": "Higher latency per answer", "chosen": true }
        ]
      },

      "roadmap": {
        "lead": "Where the organization ends up.",
        "diagram": "assets/governed-rag-target.svg",
        "diagramAlt": "Target architecture",
        "phases": [
          { "when": "Phase 1 · 6 weeks", "name": "Crawl", "text": "What ships and the gate to move on." },
          { "when": "Phase 2 · Q2", "name": "Walk", "text": "..." },
          { "when": "Phase 3 · Q3", "name": "Run", "text": "..." }
        ]
      },

      "artifacts": {
        "lead": "The ADRs behind the design and the controls around it.",
        "adrs": [
          { "id": "ADR-001", "status": "Accepted", "title": "Hybrid retrieval", "text": "Context, decision, consequence.", "link": "https://github.com/..." }
        ],
        "controls": [
          { "label": "Cost control", "text": "Per-workspace budget alerts" },
          { "label": "Governance", "text": "Row-level access mirrored into the index" },
          { "label": "Outcome measured by", "text": "The metric and how it is measured" }
        ]
      }
    }
  ]
}
```

`type`: Blueprint, Real work or Exercise: say which, always.

## Other things the build owns

- The navbar on every page (order and links are at the top of `tools/build.mjs`).
- Anything between `<!-- build:… -->` and `<!-- /build:… -->` in a page is rewritten
  on every build; edit the JSON, not that block.
- Generated case-study pages start with a "generated" comment; the build deletes them
  when their entry is removed. Hand-written pages are never touched.
