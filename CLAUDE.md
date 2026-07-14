# my-portfolio

Personal portfolio for Santiago Bolaños — IT and data consultant. A **prerendered static site**:
every route is real HTML at build time, deployed to Cloudflare Pages.

Currently mid-rebuild on branch `rebuild/astro-ssg`. The old React SPA still lives on `main` and
is preserved here in `legacy-spa/` until cutover. See
[plans/001-astro-ssg-rebuild](plans/001-astro-ssg-rebuild/README.md).

## Start Here

**Every task starts at [rules/crossroads.md](rules/crossroads.md).** It routes the task to its rule.
Rules are a ported subset of the RV Academy rulebook — see [rules/_index.md](rules/_index.md).

**Before touching anything visual, read [specs/003-design-system.md](specs/003-design-system.md).**
It is a constitution, not a style guide, and it is enforced by tests. Two earlier design directions
were built and rejected; the spec records why, so they don't get reintroduced.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | **Astro 5** — `output: 'static'`, every page prerendered |
| Islands | React 19, only where interactivity is genuinely needed |
| Language | **TypeScript, strict.** `npm run build` runs `astro check` first, so a type error fails the build |
| Content | **Astro content collections** (`src/content.config.ts`) — Zod-validated, discriminated unions |
| Styling | Design tokens (`src/styles/tokens.css`) + scoped `<style>` per component |
| Type | Bricolage Grotesque, self-hosted variable woff2. **No mono, no second family.** |
| Tests | Vitest + Testing Library (`tests/`) |
| Hosting | Cloudflare Pages (`wrangler.toml`, `pages_build_output_dir = "dist"`) |
| Package manager | npm |

## Commands

```bash
npm install
npm run dev          # Astro dev server → localhost:4321
npm run build        # astro check && astro build → dist/
npm run preview      # serve the built dist/
npm run lint         # ESLint + jsx-a11y + astro
npm run test         # Vitest
```

## Layout

```
src/
  pages/            # file-based routing. index, work/, work/[slug], about, contact, 404
  layouts/          # BaseLayout.astro — the ONE shell (nav, main, footer, skip link, SEO)
  components/       # Nav, Footer, WorkGrid
  content/          # projects.json, experience.json — the single source of truth
  content.config.ts # Zod schemas. THE content contract.
  styles/           # tokens.css (the only file allowed a hex value) + global.css
tests/              # content parity, design constitution, toolchain
specs/              # behavior contracts. Implement only against Active.
rules/              # style contract. Front door: crossroads.md
plans/              # decisions. 001 = the rebuild.
legacy-spa/         # the OLD React SPA. Dead code, ships nowhere. Deleted at cutover.
```

## The walls (these fail the build — they are not suggestions)

- **Type errors** — `astro check` runs before every build.
- **Placeholder text** — the content schema rejects `[Your Program]`, `example.com`, `your-form-id`,
  `lorem ipsum`, `TODO`/`FIXME`/`TBD` in any string field. The old site shipped
  `MS in [Your Program] – Expected [Year]` to production for months; it is now unshippable.
- **a11y** — `eslint-plugin-jsx-a11y` at `error`. A `<div onClick>` with no keyboard handler fails.
- **The design constitution** — tests assert: no hardcoded hex outside `tokens.css`, no monospace,
  no texture (grain/noise/vignette/blend-modes), no `font-weight > 500`, no raw `cubic-bezier`,
  and contrast ≥ 12:1 for ink on canvas.
- **Content parity** — every migrated entry is compared field-by-field against the legacy arrays.

## Conventions

- **Spec first** for anything touching 3+ files or with ambiguous requirements. `specs/`,
  lifecycle Draft → Active → Deprecated. Implement only against **Active**. Mark unknowns
  `[NEEDS CLARIFICATION]` — never guess. When code diverges from a spec, **fix the spec in the
  same pass**; reality wins arguments with documents.
- **The loop, every change**: red → green → refactor for spec → refactor for rules → changelog
  line → simplifier + reviewer → apply all findings.
- **Changelog**: one line under `[Unreleased]`, committed *with* the code.
- **Verification is adversarial and by a fresh agent.** "It looks done" is not done. Every claim
  needs a receipt: a file path, a command, a test name, a browser step.

## Open work

- About page: the copy is a **placeholder written from his CV**, not his voice. The original prose
  is welded into `legacy-spa/pages/About.jsx` as JSX fragments with `<br>` tags and cannot be
  lifted mechanically — it needs a human rewrite.
- `/contact` has **no form**. The old one posted to `formspree.io/f/your-form-id` and listed a fake
  address. No form ships until there is a real endpoint — a form that silently swallows messages is
  worse than none.
- **Lighthouse + axe-core walls are not yet in CI** (spec 003, AC-1/AC-2). Until they run, the
  performance and a11y bar is a promise, not a wall.
- **CI has never actually executed** — the branch has not been pushed.
- Cutover: delete `legacy-spa/`, point Cloudflare at the new build.
