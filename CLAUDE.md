# my-portfolio

Personal portfolio site for Santiago Bolaños — projects, experience, and about pages.
Client-rendered single-page app, deployed as a static build to Cloudflare Pages.

## Start Here

**Every task starts at [rules/crossroads.md](rules/crossroads.md).** It routes the task to its rule.
Rules are a ported subset of the RV Academy rulebook; see [rules/_index.md](rules/_index.md)
for what was ported and what was deliberately left out.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 19 (SPA, client-rendered) |
| Build | Vite 6 |
| Language | JavaScript (JSX) — **not** TypeScript, no `tsconfig.json` |
| Routing | react-router-dom 7 (`src/main.jsx`) |
| Styling | One global stylesheet (`src/index.css`) + inline `style={{}}` objects |
| Content | Hardcoded JS arrays in `src/data/` — no CMS, no fetch, no API |
| Hosting | Cloudflare Pages (`wrangler.toml`, `pages_build_output_dir = "dist"`) |
| Package manager | npm (`package-lock.json`) |
| Tests | **none yet** |

## Commands

```bash
npm install        # Install dependencies
npm run dev        # Vite dev server
npm run build      # Production build → dist/
npm run preview    # Serve the built dist/
npm run lint       # ESLint (flat config)
npm run resize-images  # sharp: regenerate webp derivatives
```

## Layout

```
src/
  main.jsx        # Router — all 8 routes, no layout route, no catch-all
  App.jsx         # Home page
  pages/          # About, Projects, Experience, Blog, PostDetail, Contact, Resume
  components/     # Navbar, Footer, BlogPostCard (+ two orphaned: ProjectCard, ExperienceItem)
  data/           # projects.js, experience.js — the content lives here
  index.css       # 1,287 lines, global
public/
  small_images/   # the webp derivatives the app actually loads
  images/         # SOURCE pngs — see warning below
specs/            # Behavior contracts. Implement only against Active specs.
rules/            # Style contract. Front door: crossroads.md
```

## Known Issues (do not be surprised by these)

Documented, not yet fixed. Each has a rule that governs the fix:

- **`public/images/` is ~100 MB of PNGs that nothing references.** The app loads only
  `/small_images/**.webp`. Vite copies `public/` verbatim into `dist/`, so these ship to
  the CDN on every build. They are inputs to `scripts/resize-images.js` and belong outside `public/`.
- **Placeholder content is live.** `/contact` posts to `formspree.io/f/your-form-id` and lists
  `santiagobv@example.com` (not the real address — see `Footer.jsx`). `/resume` says
  `MS in [Your Program] – Expected [Year]`. `/blog` has three lorem posts. None are linked
  from the Navbar, but all are reachable and indexable.
- **No error boundary and no `path="*"`** — one throw blanks the app; an unknown URL renders nothing.
- **Modals are not keyboard-operable** — `Projects.jsx` / `Experience.jsx` cards and overlays are
  `<div onClick>` with no `role`, `tabIndex`, `onKeyDown`, focus trap, or Escape-to-close.
- **Zero SEO** — `index.html` is the stock Vite template. No description, no Open Graph, no
  canonical, no JSON-LD. Client-rendered, so crawlers and link unfurlers see an empty `<div id="root">`.
- **`@dnd-kit/utilities`** is imported by `About.jsx` but is not a direct dependency — it only
  resolves transitively. `react-draggable` is installed and unused. `src/App.css` is dead Vite boilerplate.

## Conventions

- **Spec first** for anything touching 3+ files or with ambiguous requirements. `specs/`, lifecycle
  Draft → Active → Deprecated. Implement only against **Active**. Mark unknowns `[NEEDS CLARIFICATION]` —
  never guess. When code diverges from the spec, fix the spec in the same pass.
- **The loop, every change**: red → green → refactor for spec → refactor for rules → changelog line →
  simplifier pass + reviewer pass → apply all findings.
- **Changelog**: one line under `[Unreleased]` in `CHANGELOG.md`, committed *with* the code.
- **Verification is adversarial and by a fresh agent.** "It looks done" is not done. Every claim needs a
  receipt: a file path, a command, a test name, a browser step.
