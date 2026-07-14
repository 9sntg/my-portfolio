# Content Collections

**Status:** Active
**Date:** 2026-07-14
**Related plans:** [001-astro-ssg-rebuild](../plans/001-astro-ssg-rebuild/README.md)
**Related specs:** [001-scaffold-and-walls](./001-scaffold-and-walls.md)

---

## Overview

Wave 2. Move every piece of content out of hand-written JS arrays and JSX and into **typed,
schema-validated Astro content collections**. This is the wave that makes the information the
project's asset rather than its liability.

Three defects share one root cause — content with no contract:

1. **Duck-typed variants.** `Projects.jsx:20` decides what to render with
   `const isAcademic = project.course !== undefined`, and `Experience.jsx:12` with
   `!experience.industry`. The variant is *inferred from the absence of a field*. Add `course`
   to a professional project by accident and it silently renders as academic.
2. **Two sources of truth for blog data.** Post titles and dates are copy-pasted between
   `Blog.jsx` (the list) and `PostDetail.jsx` (the bodies). Nothing keeps them in sync.
3. **Placeholders deploy silently.** `Resume.jsx` ships `MS in [Your Program] – Expected [Year]`
   to production. No schema, no gate, no failure — so nobody found out.

A schema turns all three from "someone will notice eventually" into "the build fails."

## Goals

1. All content lives in `src/content/`, validated by Zod at build time.
2. The professional/academic split becomes an **explicit discriminated union** (`kind` field) —
   never inferred from a missing property.
3. **Placeholder text fails the build.** `[Your Program]`, `[Year]`, `your-form-id`,
   `example.com` are rejected by schema refinement, not by human vigilance.
4. **Zero information loss.** Every field of every entry survives, verified by count and by
   round-trip comparison against the legacy arrays.

## Non-Goals

- Rendering. No page consumes these collections yet (wave 4).
- Design, layout, styling (wave 3).
- The blog. Its three posts are lorem-ipsum placeholders; they are **not migrated**. A blog
  collection schema ships, empty, ready for real posts. Fake content is not information.
- Rewriting the About page prose. Its copy is JSX fragments with `<br>` tags inside the
  component (`About.jsx:20-77`) and cannot be lifted mechanically — it needs a human rewrite.
  Tracked as a deviation, not silently dropped.

---

## Requirements

### Functional

| ID | Requirement | Priority | Status |
|----|-------------|----------|--------|
| FR-1 | `src/content.config.ts` defines collections: `projects`, `experience`, `posts` | Must | Active |
| FR-2 | `projects` is a Zod **discriminated union** on `kind: 'professional' \| 'academic'` | Must | Active |
| FR-3 | `experience` is a discriminated union on `kind: 'professional' \| 'academic'` | Must | Active |
| FR-4 | Schema **rejects** placeholder text in any string field (see AC-3) | Must | Active |
| FR-5 | All 26 projects and all experience entries migrate with every field intact | Must | Active |
| FR-6 | `slug` replaces the numeric `id` as the stable key (URL-safe, unique) | Must | Active |
| FR-7 | `posts` collection defined with a schema but **zero entries** | Should | Active |

### Non-Functional

| ID | Requirement | Target |
|----|-------------|--------|
| NFR-1 | A schema violation fails `npm run build` | non-zero exit |
| NFR-2 | Migration is verifiable, not asserted — entry counts and field sets compared against legacy | exact match |

---

## Acceptance Criteria

| # | Check | Passes when |
|---|-------|-------------|
| AC-1 | `npm run build` | exits 0; collections type-check |
| AC-2 | Count test: entries in `src/content/` vs `legacy-spa/data/` | **identical counts**, professional and academic |
| AC-3 | Add `"[Your Program]"` to any entry, run `npm run build` | **exits non-zero**, naming the field. Then remove it. |
| AC-4 | Field-parity test: every key present on a legacy entry is present on its migrated entry | no dropped fields |
| AC-5 | `npm run test` | exits 0; schema + parity tests run |
| AC-6 | No code anywhere infers variant from a missing field | `grep -r "course !== undefined\|!experience.industry" src/` → no matches |

AC-3 is the wave's point, mirroring wave 1's proven walls: the placeholder gate must be **seen
to reject** before it is trusted. AC-2 and AC-4 exist because "I migrated the data" is a claim,
and claims need receipts.

---

## Schema (shape, not final code)

```
projectBase   = { slug, title, role, timeline, techStack[], tags[], description,
                  image, detailImage }
professional  = projectBase + { kind: 'professional', company, location, industry,
                                problem, solution }
academic      = projectBase + { kind: 'academic', course, institution, goal, outcome,
                                github?: [{ name, url }] }
projects      = discriminatedUnion('kind', [professional, academic])
```

The two variants stop being "the same type with optional fields" — which is what made the
duck-typing possible — and become genuinely different shapes that the type system separates.
