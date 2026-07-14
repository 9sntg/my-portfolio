# Design System

**Status:** Active
**Date:** 2026-07-14
**Related plans:** [001-astro-ssg-rebuild](../plans/001-astro-ssg-rebuild/README.md)
**Related specs:** [001-scaffold-and-walls](./001-scaffold-and-walls.md), [002-content-collections](./002-content-collections.md)

---

## Overview

Wave 3. The design constitution and the layout shell.

The plan flagged "rebuild the design" as a risk with **no acceptance criterion** — "better" is not
testable. The direction was settled empirically, over three rounds:

| # | Direction | Verdict |
|---|-----------|---------|
| v1 | Mustard/teal/cream, rounded card grid, floating geometric shapes, Jost + Work Sans | **Rejected** — "too plain, colors wrong, too loud" |
| v2 | Lemon `#FFF48D` full-bleed color field, Bricolage + Geist Mono, ruled index with black hover-wipe, grain + vignette, dark inverted panels | **Rejected on reflection** — operator moved to a Dutch/Amsterdam direction |
| **v3** | **Off-white canvas, one grotesque at light weight, zero texture, one blue accent, square media grid** | **ACCEPTED** |

v3 is derived from a raw-source teardown of three references the operator chose, which
**independently agree with one another**: [bunch.agency](https://www.bunch.agency),
[stefanvitasovic.dev](https://stefanvitasovic.dev/about), [ngan-nguyen.com](https://www.ngan-nguyen.com).

| | bunch | stefan | ngan |
|---|---|---|---|
| Canvas | beige `#EEE7D5` | bone `#f1efeb` | whitesmoke `#F5F5F5` |
| Typeface | one grotesque | one grotesque | one grotesque (**Bricolage**) |
| Display weight | 500 | medium | **300** |
| Mono layer | none | none | none |
| Texture | zero | zero | zero |
| Accent | blue `#0017FE` | cobalt `#066bbd` | periwinkle `#8290F5` |
| Container | full-bleed | **no max-width** | `padding: 0 4vw` |

All three accents are blue-violet. That is the formula, not a coincidence.

## The constitution

**1. Off-white canvas. Never a color field, never pure white.**
`#f1efeb`. White objects must read as sitting *on* it. Color is 3–5% of pixels — a signal, not a
ground. (v2 failed because it made color the ground.)

**2. Exactly ONE accent, and it is a FILL first.**
Electric blue `#0017FE`. Legal as large display type (6.6:1 on the canvas) and as a fill with white
on it. **Never** as small text, never as a mood.

**3. ONE typeface. No mono, no serif, no second family.**
Bricolage Grotesque. The label layer is the same grotesque, small and mid-weight. The
"mono = technical credibility" tic is absent from all three references and is banned here.

**4. Hierarchy is SCALE, not weight. Nothing is bold.**
Display type is **weight 300**. The size range runs ~14px to ~9rem with nothing in between.
All the drama is scale; none is decoration.

**5. Tracking is negative; leading is sub-100% on display.**
`-0.04em` on the hero, `-0.015em` on body. `line-height: 0.85–0.88` on display. This tightness —
not raw size — is most of the "studio" signal.

**6. ZERO texture.**
No grain, no noise, no vignette, no blend modes. All three references have literally none. The
surface is perfectly flat. (v2's grain overlay was the tell that it was a different school entirely.)

**7. Near-full-bleed. No max-width container.**
`padding-inline: 4vw`. A fluid rem root (`clamp(16px, 1.389vw, 22px)`) makes the whole page scale
like a printed spread rather than sitting in a box.

**8. Soft corners as a system.**
8px tiles, 16px cards, 30px slabs, pill buttons. Hard-edged De Stijl would be a misread — the
references are the *Studio Dumbar → contemporary Amsterdam* lineage, not Mondrian.

**9. Bottom-anchored hero with a hairline rule beneath.**
`min-height: 100svh; justify-content: flex-end`. The strongest shared structural signature.

**10. Work is a square media grid.**
Hard 1:1 crops at a uniform gap, a frosted client pill in the corner, and the project title revealed
as a **typographic** hover overlay. Because every tile is the same square, ordinary screenshots read
as a curated set — *the grid does the work, not the photograph.* This is what solves "what fills the
rectangle" for a consultant with no photography or video.

**11. One easing curve, site-wide.** `cubic-bezier(.16, 1, .3, 1)`.

## Non-Goals

- **three.js, Lottie, Matter.js, GSAP, Lenis smooth-scroll.** The references ship 1.6 MB (bunch),
  ~425 KB (cloudstudio) of JS and **none of them hits Lighthouse 95**. Everything that makes them
  look like them is CSS. Explicitly rejected, not deferred.
- Custom scroll hijacking (stefan sets `html { overflow: hidden }` and drives scroll from a rAF
  loop). It breaks keyboard scrolling and costs a11y 100. Rejected.
- `*:focus { outline: none }` — shipped by two of the three references. An instant WCAG 2.4.7
  failure. We ship a real `:focus-visible` ring instead.

---

## Requirements

| ID | Requirement | Priority | Status |
|----|-------------|----------|--------|
| FR-1 | `tokens.css` is the only file containing a hex value | Must | **Done** |
| FR-2 | `BaseLayout.astro` with header/nav/main/footer + skip link | Must | **Done** |
| FR-3 | Self-hosted Bricolage Grotesque, preloaded, variable — no render-blocking font request | Must | **Done** |
| FR-4 | Square media grid for work; no card grid, no ruled index | Must | **Done** |
| FR-5 | Every transition uses `--ease`; all motion disabled under `prefers-reduced-motion` | Must | **Done** |
| FR-6 | About page as a **typeset spread** (justified columns, first-line indent, asymmetric baselines) | Should | Open |

---

## Acceptance Criteria

| # | Check | Passes when | Status |
|---|-------|-------------|--------|
| AC-1 | Lighthouse CI on every built page | Perf ≥ 95, A11y = 100, SEO = 100 | **Open** |
| AC-2 | axe-core on every built page | zero violations | **Open** |
| AC-3 | Contrast asserted in unit tests | ink ≥ 12:1; accent ≥ 4.5:1 as type AND as fill | ✅ |
| AC-4 | No hardcoded hex outside `tokens.css` | grep → none | ✅ |
| AC-5 | No mono, no texture, no `font-weight > 500` outside tokens | grep → none | ✅ |
| AC-6 | Operator review in a browser | he says yes | ✅ **accepted 2026-07-14** |

AC-1 and AC-2 are the two remaining walls and must be **proven red** — introduce a violation, watch
CI fail, remove it — exactly as waves 1 and 2 did.

## Deviations

- AC-5's wall caught three `font-weight: 700` declarations left over from the v2 direction that
  would otherwise have shipped. Fixed. The wall worked.
