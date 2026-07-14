---
plan: 001-astro-ssg-rebuild
status: active
owner: Santiago Bolaños
created: 2026-07-14
type: feature
---

# 001 — Astro SSG Rebuild

Rebuild the portfolio from a client-rendered Vite + React SPA to a prerendered
Astro site with React islands, TypeScript, and a real design-token system.

## Why now

The current site is structurally unable to do the one job a portfolio has: **be seen.**
It is client-rendered with no SSR/SSG, so a crawler or a link unfurler fetching
`/projects` receives an empty `<div id="root">`. No amount of meta tags fixes that —
the fix is prerendering, which is an architecture change, not a patch.

Three further defects share the same root cause (no contracts, no walls):

- ~100 MB of unreferenced PNGs ship to the CDN on every build
- Three routes (`/contact`, `/resume`, `/blog`) are live with placeholder content
- No modal is keyboard-operable; no error boundary; no 404 route

See `CLAUDE.md` → Known Issues, and `rules/_index.md` → Known Gaps.

## Documents

| Doc | What |
|-----|------|
| [00-SYNTHESIS.md](00-SYNTHESIS.md) | The decision: candidates, matrix, chosen stack, build order |

## Status

Decided. Specs next → `specs/`.
