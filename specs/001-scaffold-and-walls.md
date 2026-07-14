# Scaffold and Walls

**Status:** Active
**Date:** 2026-07-14
**Related plans:** [001-astro-ssg-rebuild](../plans/001-astro-ssg-rebuild/README.md)

---

## Overview

Wave 1 of the Astro rebuild. Stands up the Astro 5 + TypeScript toolchain and — before any
product code exists — the automated gates that govern it: tests, linting, and accessibility
checks that fail CI rather than advise it.

The order is deliberate. *"A rule in CLAUDE.md is a suggestion; a lint rule that fails CI is
a wall."* Walls added after the code they govern never get added — the current repo is the
proof: it has an ESLint config with no React or a11y plugins, `node_modules` was never
installed, and no CI ever ran it. This wave exists so that every later wave lands against
a gate that can actually reject it.

No product code, no content, no design ships in this wave. If it renders a page, it is out
of scope.

---

## Goals

1. `npm run build` produces a static Astro build in `dist/` from a TypeScript source tree.
2. `npm run test` runs Vitest; a failing test exits non-zero.
3. `npm run lint` runs ESLint with `jsx-a11y` and Astro plugins; a violation exits non-zero.
4. CI runs all three on every push and **fails the build** when any one fails.
5. The a11y wall is *proven*, not assumed: a deliberate violation is caught, then removed.

## Non-Goals

- Any page, layout, component, or style. (Waves 3–5.)
- Content collections and the `src/data/` migration. (Wave 2.)
- Deleting the old `src/` SPA — it stays until the new build is verified. (Wave 8.)
- Deploy config changes. Cloudflare keeps serving `main` until cutover.
- Test coverage thresholds. A number picked before there is code to cover is theater.

---

## Requirements

### Functional

| ID | Requirement | Priority | Status |
|----|-------------|----------|--------|
| FR-1 | Astro 5 configured for `output: 'static'`, React integration enabled for islands | Must | Active |
| FR-2 | TypeScript in **strict** mode (`astro/tsconfigs/strict`); build fails on type error | Must | Active |
| FR-3 | Vitest configured; `npm run test` runs and reports; failing test → non-zero exit | Must | Active |
| FR-4 | ESLint flat config with `eslint-plugin-jsx-a11y` + `eslint-plugin-astro`; violation → non-zero exit | Must | Active |
| FR-5 | GitHub Actions workflow runs lint + test + build on push and PR; any failure fails the run | Must | Active |
| FR-6 | The old SPA (`src/main.jsx`, `src/pages/*.jsx`) still builds or is cleanly excluded — no half-broken tree | Must | Active |
| FR-7 | `@dnd-kit/utilities` becomes a direct dependency; `react-draggable` and dead `src/App.css` removed | Should | Active |

### Non-Functional

| ID | Requirement | Target |
|----|-------------|--------|
| NFR-1 | Cold CI run (install + lint + test + build) | < 3 min |
| NFR-2 | `npm install` completes with 0 high/critical audit findings | 0 |

---

## Acceptance Criteria

Each one is a command with an observable result. No criterion is met by reading the code.

| # | Check | Passes when |
|---|-------|-------------|
| AC-1 | `npm run build` | exits 0; `dist/index.html` exists |
| AC-2 | `npx tsc --noEmit` (or `astro check`) | exits 0 |
| AC-3 | `npm run test` | exits 0; ≥1 test runs (a smoke test asserting the toolchain works) |
| AC-4 | Introduce `<div onClick={...}>` with no keyboard handler, run `npm run lint` | **exits non-zero**, naming the jsx-a11y rule. Then remove it and lint exits 0. |
| AC-5 | Introduce a deliberately failing test, run `npm run test` | **exits non-zero**. Then remove it. |
| AC-6 | Push the branch | GitHub Actions run appears; all three jobs green |

AC-4 and AC-5 are the point of this wave. A gate that has never been seen to **reject** something
is not known to be a gate. Both are verified red-then-green, and the red proof is recorded in
the changelog entry.

---

## Resolved Questions

- **Package manager: npm.** Confirmed — repo has `package-lock.json`, no pnpm/bun lockfile.
- **GitHub remote: exists** (`github.com/9sntg/my-portfolio`). AC-6 is therefore verifiable on push,
  not deferred.

## Deviations from spec (recorded in the same pass, per rules)

- `@astrojs/check` was added as a devDependency. Not in the original dep list: `astro check` (FR-2)
  requires it, and without it the build hangs on an interactive install prompt. Discovered by the
  build hanging; fixed by adding the dep.
- `scripts/resize-images.js:61` had an unused `ext` variable. Not planned work — the new lint wall
  caught it on first run, which is the wall doing its job. Removed.
