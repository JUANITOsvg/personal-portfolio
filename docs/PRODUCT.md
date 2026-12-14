# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Primary:** US-based recruiters and hiring managers evaluating Juan for a staff-level Solutions Architect or Data Strategist role with real AI scope. They are browsing async, time-constrained, and deciding fit in under five minutes.

**Secondary:** Engineering leaders, presales managers, and founders considering a fractional SA or discovery engagement — typically mid-to-large orgs with an existing data estate and a business case to make.

Not targeting: early-stage data teams with no data estate, or companies that need a pure data scientist.

## Product Purpose

A professional portfolio and lead-generation site. Its job is to convert a visitor — recruiter, hiring manager, or technical leader — into a booked 30-minute intro call or a direct reply to a job posting. Success is an intro call scheduled. The site must establish credibility fast and remove friction from that one action.

## Positioning

Juan bridges infrastructure depth (200+ terabyte-scale pipelines in production) with executive communication (primary technical contact for a Fortune 500 client's data leadership) and production AI deployment (MCP servers, LLM agents shipped). Most candidates have one of those three; this site argues he has all three and that the gap between them is exactly what enterprise teams struggle to staff.

The differentiator is not "data consulting" — it is architecture that ships, narratives that get funded, and AI that reaches production instead of dying as a demo.

## Operating Context

Visitors arrive from a LinkedIn post, a job application, or a recruiter outreach. They are evaluating a resume-equivalent under time pressure. The contact CTA ("Book a 30-min intro") is the terminal action. Case studies function as proof artifacts — the kind of decision document a hiring manager or technical leader recognizes from their own work.

Juan is based in Buenos Aires (GMT-3), works with US teams daily in English (C1+), and is open to fully remote roles.

## Capabilities and Constraints

- Static HTML/CSS — no framework, no JavaScript build step, no CMS
- Host-independent static files: `site/` is served as-is by any static host, no host config or form service; contact is email + resume
- Google Fonts: Cormorant Garamond (display) + DM Sans (body)
- Five content pages: index, about, services, case-studies, contact; plus thanks.html (post-submit)
- Resume PDF linked from footer and about page at `../public/Juan-Suazo-Verger-Resume.pdf`
- No analytics, no CMS, no authentication layer
- Must work without JavaScript for content (JS only for nav toggle, year, FAQ accordion)

**Undecided:** Whether to add a Calendly or scheduling link in place of the form.

## Brand Commitments

- Full name: Juan Ignacio Suazo Verger; short form: Juan Suazo
- Contact email: suazoverger@gmail.com
- LinkedIn: linkedin.com/in/juan-suazo-verger-42281a24a
- GitHub: github.com/JUANITOss
- Warm stone palette — background #F5F1E8, dark #1A1510, gold accent #B8762A — committed and detector-pinned
- Voice: direct, specific, no hedging, no "data consulting" generics. First person. Confident without boasting.

## Evidence on Hand

- 200+ ETL/ELT pipelines owned at terabyte scale (Apache Spark, Presto, Hive) — EPAM Systems, Fortune 500 tech client
- 32% platform spend reduction case study (representative figure; real numbers shared under NDA)
- Self-serve analytics for 50+ stakeholders — 80% reduction in ad-hoc analyst requests (representative)
- Enterprise RAG & GenAI readiness blueprint (representative)
- Certifications earned: Claude Code Architect (Anthropic), Gemini Enterprise Deployment (Google Cloud)
- Certifications in progress: AWS Certified Solutions Architect – Associate, Databricks Certified Generative AI Engineer Associate
- Role: Software Engineer II, EPAM Systems, May 2026–present (Fortune 500 tech client)
- Previous role: Data Engineer I, EPAM Systems, Oct 2024–May 2026

**Absent:** Verifiable client names (NDA). Published writing or external press. Employer endorsements or public testimonials.

## Product Principles

1. **Architecture earns its weight by shipping.** Advisory without delivery is just advice; every engagement produces a written decision artifact.
2. **The gap is strategic, not technical.** Most data and AI problems fail at alignment — Finance, Product, Engineering, and Leadership pulling in different directions.
3. **Governed AI, not demo AI.** The gap between demo and production is access control, evaluation, and cost visibility. That layer is the product.
4. **Narrative makes architecture fundable.** A roadmap that Finance and Leadership cannot evaluate will not get approved, no matter how technically correct it is.
5. **Show the decision, not just the answer.** Case studies document the options considered and what leadership approved — the shape of a real decision, not a results slide.

## Accessibility & Inclusion

WCAG AA target. English-only content (no i18n requirement confirmed). `skip-link` present on all pages. Form errors announced via `role="alert"`. Nav dialog uses `aria-modal` and Escape-to-close.
