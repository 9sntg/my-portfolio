# 00 — Synthesis: Stack Decision

**Decision: Astro 5 + React islands + TypeScript, deployed static to Cloudflare Pages.**
Design rebuilt on a token system rather than ported as-is.

---

## The problem, stated once

A portfolio's job is to be found, opened, and read — by a recruiter, by a crawler, by
whoever a link gets pasted to. The current build fails at step one. It is a client-rendered
SPA: `index.html` ships an empty root div and every route renders the same `<title>`.
Crawlers and unfurlers get nothing.

Everything else on the fix list (100 MB of dead images, dead placeholder routes, unreachable
modals) is a *consequence* of having no contracts and no enforcement, not an independent bug.
So the rebuild has to deliver both: a rendering model that produces real HTML, and the
spec/rules/tests triad that keeps it honest.

---

## Candidates

### A. Astro 5 + React islands ✅ CHOSEN

Static-first. Ships zero JS unless a component explicitly opts in (`client:*`). Content
collections give typed, schema-validated content with a single source of truth.

**Steelman:** This is a content site. Nine routes, no auth, no server state, no realtime.
Astro is built exactly for that shape and nothing more. The SEO problem disappears by
construction — every page is real HTML at build time. Content collections directly fix the
duplicated blog data (title/date currently copy-pasted between `Blog.jsx` and `PostDetail.jsx`)
and would have made the `[Your Program]` placeholder a *schema violation*, not a silent
deploy. React survives where it earns its place: the dnd-kit About cards become one island.

**Steelman against:** Two mental models (`.astro` + `.tsx`) instead of one. Smaller ecosystem
than Next. If this ever grows a real backend, some of it gets rewritten.

### B. Next.js App Router

SSG/ISR, largest ecosystem, strongest "industry standard" signal.

**Steelman:** Everyone knows it; it is the safe answer; Server Components are genuinely good;
if the portfolio ever grows into a product, nothing gets thrown away.

**Steelman against:** It ships a React runtime to render what is fundamentally static text
and images. Deploying to Cloudflare Pages needs `@opennextjs/cloudflare` — an adapter layer
between us and the platform, for a site with no server needs. We would pay Next's complexity
budget and use approximately none of it.

### C. Keep Vite + React, add prerendering

Add `vite-plugin-ssg` or a prerender step. Keep every component.

**Steelman:** Smallest diff by a wide margin. Fixes the one blocking defect (SEO) in a day.
No new framework to learn. The pack's own advice is to be suspicious of scaffolding.

**Steelman against:** It fixes the symptom and preserves every cause. The 1,287-line global
stylesheet, the inline-style duplication, the duck-typed `isAcademic = project.course !== undefined`
discriminators, the orphaned components, the two sources of truth for blog data — all survive.
You asked to start from scratch precisely because patching keeps failing.

### D. TanStack Start / Remix

Full-stack React, SSR, real routing and data loading.

**Steelman:** The most headroom. Excellent if this becomes an app.

**Steelman against:** It is a server framework for a site with no server. Solving a problem
we do not have, at the cost of one we do (simplicity, static hosting, zero runtime cost).

---

## Decision matrix

Weights reflect this project's actual goals: being found matters most; being maintainable by
one person matters next; headroom for a hypothetical future matters least.

| Criterion | Weight | A: Astro | B: Next | C: Vite+prerender | D: TanStack |
|---|---|---|---|---|---|
| SEO / crawlability out of the box | 30% | 5 | 5 | 4 | 5 |
| Performance (JS shipped, LCP, CLS) | 20% | 5 | 3 | 3 | 3 |
| Content model (single source of truth) | 20% | 5 | 3 | 2 | 3 |
| Fit to problem (no unused complexity) | 15% | 5 | 3 | 4 | 1 |
| Migration cost from current code | 10% | 3 | 3 | 5 | 2 |
| Future headroom (if it becomes an app) | 5% | 3 | 5 | 2 | 5 |
| **Weighted total** | | **4.75** | **3.60** | **3.35** | **3.30** |

Astro wins on the two things weighted highest, and its only real loss (migration cost) is the
one criterion we deliberately discounted — because the ask was an explicit rebuild, not a patch.

---

## What carries over, what dies

**Carries over:** the content in `src/data/projects.js` and `src/data/experience.js`
(becomes typed content collections), the images in `public/small_images/`, the résumé PDF,
and the Cloudflare Pages deploy target.

**Dies:** `src/index.css` (1,287 lines, global) → design tokens. Every inline `style={{}}`
object. The two orphaned components (`ProjectCard.jsx`, `ExperienceItem.jsx`). `src/App.css`
(dead Vite boilerplate). The `public/images/` source PNGs move out of `public/` so they stop
shipping. `react-draggable` (installed, never imported).

**Deleted, not ported:** the placeholder `/contact`, `/resume`, and `/blog` content. Each route
either gets real content or does not ship. A live route with `[Your Program]` in it is worse
than no route.

---

## Build order

Each wave is spec-first, then red → green → refactor(spec) → refactor(rules) → changelog →
simplifier + reviewer. Waves land in this order because each is verifiable on its own.

1. **Scaffold + walls.** Astro + TS + Vitest + `eslint-plugin-jsx-a11y` + CI that fails on
   lint/test/a11y. The wall goes up *before* the code it governs — otherwise it never goes up.
2. **Content collections.** `projects`, `experience`, `posts` with Zod schemas. Migrate
   `src/data/*.js`. A placeholder like `[Your Program]` must fail schema validation.
3. **Design tokens + layout shell.** OKLCH palette, type scale, spacing. One `<BaseLayout>`
   with nav + footer — fixes the eight pages that each re-render their own.
4. **Static pages.** Home, About, Projects, Experience — real HTML, real `<title>`/OG per route.
5. **Islands.** Only what needs JS: the dnd-kit About cards, the project modal (now keyboard-
   operable, with focus trap and Escape, per `rules/accessibility/keyboard-nav.md`).
6. **SEO + assets.** Per-route meta, JSON-LD, sitemap, `robots.txt`. Source images out of
   `public/`. Responsive `srcset` via Astro's `<Image>`.
7. **404 + error boundaries.** Both currently absent.
8. **Cutover.** Verify against spec in a real browser, then point Cloudflare at the new build.

---

## Risks

Named here so they are not surprises. A full pre-mortem lands as `04-pre-mortem.md` if this
grows past ~80% plan completeness.

- **Content migration is the real work**, not the framework swap. `projects.js` is 441 lines of
  rich objects; About's copy is JSX fragments with `<br>` tags embedded in a component, so it
  cannot be lifted into a data file without rewriting the prose.
- **Design rebuild has no acceptance criterion yet.** "Better" is not testable. Needs a spec
  with something falsifiable in it before wave 3, or it will sprawl.
- **The old site stays live** on `main` until wave 8 verifies. No cutover before a browser pass.
