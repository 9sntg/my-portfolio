# Changelog

All notable changes to this project are documented here.
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

Every code change lands one line under `[Unreleased]`, committed **with** the code —
not after, not in a batch.

## [Unreleased]

### Added
- **Wave 3 — design system** (spec `003-design-system`). Off-white canvas (`#f1efeb`), ONE
  grotesque (Bricolage) at weight 300, tight negative tracking, sub-100% leading, zero texture,
  near-full-bleed with no max-width container, soft corners, and exactly ONE blue accent
  (`#0017FE`) used as a fill — ~3% of pixels. Derived from a raw-source teardown of three
  references that independently agree: bunch.agency, stefanvitasovic.dev, ngan-nguyen.com.
- `BaseLayout.astro` — one shell with header/nav/main/footer and a skip link. The old SPA had all
  eight pages separately render their own nav and footer, and `PostDetail.jsx` forgot the footer.
- Work is a **square media grid**: uniform 1:1 crops, a client pill, and a typographic hover
  overlay. Ordinary screenshots read as a curated set because the grid does the work.
- Real pages on the shell: `/`, `/work`, `/work/[slug]` (one per project — 26 of them), `/about`,
  `/contact`, and a `404`. The old SPA rendered a blank page on an unknown URL.
- Design-constitution walls: contrast asserted in unit tests; no hardcoded hex outside
  `tokens.css`; no mono; no texture; no `font-weight > 500`. The bold-weight wall immediately
  caught three `font-weight: 700` leftovers that would otherwise have shipped.

- **Wave 2 — content collections** (spec `002-content-collections`). All content moved out of
  hand-written JS arrays into typed, Zod-validated Astro content collections. 26 projects
  (14 professional, 12 academic) and 6 experience entries migrated **mechanically**, not retyped.
  Field-by-field parity against the legacy arrays is asserted by tests, not claimed.
- The professional/academic split is now an explicit **discriminated union** on `kind`. The old
  code inferred it from a missing field (`isAcademic = project.course !== undefined`), so adding
  `course` to a professional project would silently switch its template.
- **Placeholder gate**: schema refinement rejects `[Your Program]`, `[Year]`, `your-form-id`,
  `example.com`, `lorem ipsum`, `TODO`/`FIXME`/`TBD` in any string field. **Proven red** — the
  literal string on the live `/resume` page now fails the build, naming the entry and the field.
- `slug` replaces the numeric `id` as the stable content key.

- **Wave 1 — scaffold and walls** (spec `001-scaffold-and-walls`, plan `001-astro-ssg-rebuild`).
  Astro 5 + React islands + TypeScript (strict). Build is now `astro check && astro build`, so a
  type error fails the build. First prerendered output: `dist/index.html` ships a real `<h1>` —
  the SPA's empty `<div id="root">` is gone.
- Test wall: Vitest + Testing Library + jsdom. **Proven red** (a deliberate failing test exits
  non-zero) then green.
- Lint wall: ESLint flat config with `eslint-plugin-jsx-a11y` (a11y rules as `error`, not `warn`),
  `eslint-plugin-astro`, `typescript-eslint`. **Proven red** — a `<div onClick>` with no keyboard
  handler is rejected by `jsx-a11y/click-events-have-key-events` and
  `jsx-a11y/no-static-element-interactions`, the exact defect the old SPA shipped — then green.
- CI (`.github/workflows/ci.yml`): lint + test + build on every push and PR, plus a guard that
  fails the run if `dist/index.html` ever stops containing prerendered content.
- `rules/` — ported subset (69 files) of the RV Academy rulebook, filtered to Astro + React +
  TypeScript + Cloudflare Pages. Front door: `rules/crossroads.md`.
- `specs/` — behavior contracts. Draft → Active → Deprecated; implement only against Active.
- `plans/001-astro-ssg-rebuild/` — the stack decision, with a weighted matrix over four candidates.
- `CLAUDE.md` — project orientation for a fresh agent, including the known-issues list.
- `CHANGELOG.md` — this file.

### Changed
- Nav is a floating dark pill (bunch.agency's `.nav_inner`: `border-radius: 100vw`, detached from
  the top edge, inverted against the light canvas). Tabs only — the name lives in the hero.
- Work tiles are **typographic, not photographic**. No `<img>` ships anywhere on the site.
  Oversized index numeral, client, title, tech stack; a deterministic fill rhythm (every 4th ink,
  every 7th blue) so the grid reads as a composition. Tile labels strip the parenthetical
  descriptors baked into the data (`Atria (AI Agents Startup)` → `Atria`).
- `CLAUDE.md` rewritten. It still described the React SPA — every word of it had gone stale across
  three waves, which is precisely the failure mode the rules warn about.
- `src/` → `legacy-spa/`. Astro claims `src/pages/` for its router; the old SPA is preserved intact
  for the wave-2 content migration and is removed at cutover. Untouched on `main`.
- `@dnd-kit/utilities` promoted to a direct dependency — `About.jsx` imported it while it resolved
  only transitively, a latent break.

### Fixed
- `scripts/resize-images.js`: removed an unused `ext` variable. Found by the new lint wall on its
  first run — the defect predates this wave and had never been caught because ESLint had no plugins,
  no installed `node_modules`, and no CI.

### Removed
- The three lorem-ipsum blog posts were **not migrated**. The `posts` collection ships with a
  schema and zero entries. Fake content is not information.

- `react-draggable` (installed, never imported), `react-router-dom` (Astro does file-based routing),
  `vite` + `@vitejs/plugin-react` (Astro bundles Vite), `eslint-plugin-react-refresh` (Vite-specific).
- `react-simple-typewriter` — used by the old home page. Dropped pending the design rebuild; re-add
  as an island dependency if the typewriter effect survives wave 3.
