# Design System

**Status:** Active
**Date:** 2026-07-14
**Related plans:** [001-astro-ssg-rebuild](../plans/001-astro-ssg-rebuild/README.md)
**Related specs:** [001-scaffold-and-walls](./001-scaffold-and-walls.md), [002-content-collections](./002-content-collections.md)

---

## Overview

Wave 3. The design constitution and the layout shell.

This spec exists because "rebuild the design" was flagged in the plan as a risk with **no
acceptance criterion** — and "better" is not testable. The direction was settled empirically:
a v1 prototype (three hues, rounded card grid, floating geometric shapes, Jost + Work Sans) was
**rejected** — "too plain, colors wrong, too loud." A v2 prototype, built from a teardown of
[cloudstudio.es](https://cloudstudio.es), was accepted.

The rules below are derived from that teardown. They are not preferences; they are the
constitution this wave refactors against.

## The constitution

**1. One hue. There is no accent color.**
`--bg` and `--accent` are the same value. The background *is* the accent. The v1 failure was
three competing hues with no hierarchy — the eye could not tell wall from ornament.

**2. The hue is high-key and bright, never muted.**
Near-black on it must clear **≥ 15:1**. This is counterintuitive and it is the crux: *a bright
saturated color at high contrast reads calm; a muted color at low contrast reads muddy and loud.*
Mustard (`#E1A730`) failed because it is dark and low-luminance. Lemon (`#FFF48D`) succeeds at
17.09:1.

**3. Zero abstract decoration.**
No floating blobs, circles, or geometric filler. Every non-type element must depict something
real — the work, the process, the data. Decoration that means nothing is what made v1 feel
simultaneously loud and empty.

**4. No card grids.**
Work is a **ruled index**: full-width rows, 2.5px rules, mono row numbers, and a black panel
that wipes in from the left on hover while the text inverts to the hue. Rounded card grids are
the templated default and are banned.

**5. One characterful grotesque + a mono micro-layer.**
Bricolage Grotesque carries display *and* body (body copy at weight 600). Geist Mono carries
every kicker, tag, number, and caption at 12px / `+0.14em` / uppercase. **The sans/mono split is
the split that matters** — a display/body split between two lookalike sans buys nothing.

**6. Type is the artwork.**
`h1` runs to 176px at `line-height: .9`, `letter-spacing: -0.045em`. Nothing exists between the
extreme display sizes and the 12px mono layer. If the h1 is comfortable, it is too small.

**7. Grain + vignette over everything.**
Two `position: fixed` overlays, ~15 lines. This is the highest impact-per-byte move available
and the difference between "color field" and "unstyled div."

**8. Inversion is the rhythm.**
A one-hue site needs near-black sections to breathe. Dark panels use `border-radius: 36px 36px 0 0`
(a deck metaphor, not a card) and carry an oversized ghost numeral bleeding off the corner.

**9. One easing curve, site-wide.**
`cubic-bezier(.16, 1, .3, 1)` for every transition. The consistency is invisible and essential.

**10. Character comes from color, type, layout, and motion — in that order. Not imagery.**
The reference ships 3 images and zero photography. This is the most transferable finding for a
portfolio without great photography.

## Goals

1. Tokens (`src/styles/tokens.css`) encode the constitution; no hardcoded hex anywhere else.
2. One `<BaseLayout>` replaces the eight pages that each re-render their own nav and footer.
3. Semantic landmarks + skip link, so the a11y bar is reachable by construction.
4. Motion respects `prefers-reduced-motion` at every point.

## Non-Goals

- Page content (wave 4). This wave ships the shell and the system, not the pages.
- **three.js / Lottie / Matter.js.** The reference ships ~425 KB compressed JS for these and
  **does not itself hit Lighthouse 95**. None of it carries the design — the five moves that do
  are all CSS. Explicitly rejected, not deferred.
- A custom cursor that hides the native one. If built at all: gated on `(pointer: fine)`, never
  load-bearing for accessibility.

---

## Requirements

| ID | Requirement | Priority | Status |
|----|-------------|----------|--------|
| FR-1 | `src/styles/tokens.css`: 8 custom properties, one hue, `--accent` aliases `--bg` | Must | Active |
| FR-2 | `BaseLayout.astro` with `<header>`, `<nav>`, `<main>`, `<footer>` and a skip link | Must | Active |
| FR-3 | Grain + vignette overlays, `aria-hidden`, `pointer-events: none` | Must | Active |
| FR-4 | Ruled-index component for work rows (no card grid anywhere) | Must | Active |
| FR-5 | Self-hosted Bricolage Grotesque + Geist Mono, preloaded, subset — **not** a render-blocking Google Fonts `@import` | Must | Active |
| FR-6 | Every transition uses `--ease`; every animation is disabled under `prefers-reduced-motion` | Must | Active |
| FR-7 | Hue is swappable via one `data-theme` attribute (lemon default; cielo/coral/menta/melocoton available) | Should | Active |

---

## Acceptance Criteria

The bar the operator chose. Three are automated; the fourth is his.

| # | Check | Passes when |
|---|-------|-------------|
| AC-1 | Lighthouse CI on every built page | Performance ≥ 95, Accessibility = 100, SEO = 100 |
| AC-2 | axe-core against every built page in CI | **zero** violations |
| AC-3 | Contrast: ink on hue, ink on paper, hue on ink | all ≥ 15:1, asserted in a unit test |
| AC-4 | No hardcoded hex outside `tokens.css` | `grep -rE "#[0-9a-fA-F]{3,6}" src/ --exclude=tokens.css` → no matches |
| AC-5 | No `border-radius` on a work row; no `.card` class exists | grep → no matches (constitution rule 4) |
| AC-6 | Operator review in a browser | he says yes |

AC-1 and AC-2 are new walls and must be **proven red** — introduce a contrast violation, watch
CI fail, remove it — exactly as waves 1 and 2 did.

---

## Deviations

- The accepted prototype loads fonts via a Google Fonts `@import`, which is render-blocking.
  FR-5 requires self-hosting them before this ships. Recorded so it is not forgotten.
- The prototype's `[surface].astro` and `proto-tokens.css` are **throwaway** and are deleted in
  this wave once the real tokens and layout exist.
