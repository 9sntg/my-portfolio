---
rule: crossroads
title: Rules Crossroads — my-portfolio
type: navigation
version: 1.0
---

# Rules Crossroads — Find Your Guide

**Before you start coding, find the right rule file for your task.**
This is the front door. Every task starts here.

Adapted from the vault's `crossroads.md`, with off-stack routes (TypeScript, Next.js,
Supabase, Go, Rust) removed. See [_index.md](_index.md) for what was ported.

---

## Working with State / UI Logic?

> Adding useState, managing loading/error states, deciding what to show...

| Situation | Go to |
|-----------|-------|
| Adding multiple booleans for one flow | [boolean-hell.md](clean-code/boolean-hell.md) |
| `isLoading`, `hasError`, `isSubmitted` flags | [boolean-hell.md](clean-code/boolean-hell.md) |
| Complex if/else for what to render | [boolean-hell.md](clean-code/boolean-hell.md) |
| Derived state (computed from other data) | [boolean-hell.md](clean-code/boolean-hell.md) |
| Where should this state live? | [state-management.md](react/state-management.md) |

---

## Creating React Components?

> Building UI, managing effects, designing props...

| Situation | Go to |
|-----------|-------|
| New component | [component-size.md](clean-code/component-size.md) |
| Component over 100 LOC | [component-size.md](clean-code/component-size.md) |
| `useEffect` or `useState` usage | [react-patterns.md](clean-code/react-patterns.md) |
| Custom hook | [hooks-patterns.md](react/hooks-patterns.md) · [hooks-organization.md](react/hooks-organization.md) |
| Props: variants vs boolean explosion | [props-design.md](react/props-design.md) |
| Component structure and organization | [component-structure.md](react/component-structure.md) |
| Re-render performance / memo | [rendering-optimization.md](react/rendering-optimization.md) |
| **A page or route that can crash** | [error-boundaries.md](react/error-boundaries.md) |
| Forms and validation | [forms-validation.md](react/forms-validation.md) |

---

## Writing Functions / Logic?

| Situation | Go to |
|-----------|-------|
| Nested if/else blocks | [readability-patterns.md](clean-code/readability-patterns.md) |
| Guard clauses / early returns | [readability-patterns.md](clean-code/readability-patterns.md) |
| Same code in two places | [DRY.md](clean-code/DRY.md) |
| Interface feels wide / leaky | [deep-modules.md](clean-code/deep-modules.md) |
| Considering a second approach | [design-twice.md](clean-code/design-twice.md) |
| Class/module responsibilities | [SOLID.md](clean-code/SOLID.md) |
| Naming and obviousness | [obvious-design.md](clean-code/obvious-design.md) |

---

## Interactive UI? (modals, menus, cards)

> **This repo's weakest area.** Clickable `<div>`s, no focus trap, no Escape-to-close.

| Situation | Go to |
|-----------|-------|
| Modal / dialog / overlay | [keyboard-nav.md](accessibility/keyboard-nav.md) |
| Anything with `onClick` on a non-button | [keyboard-nav.md](accessibility/keyboard-nav.md) |
| Focus management / tab order | [keyboard-nav.md](accessibility/keyboard-nav.md) |
| `alt`, `aria-*`, roles, labels | [screen-readers.md](accessibility/screen-readers.md) |
| Icon-only button (e.g. a bare `×`) | [screen-readers.md](accessibility/screen-readers.md) |

---

## Public Pages / Anything a Crawler Sees?

| Situation | Go to |
|-----------|-------|
| `<title>`, description, Open Graph, Twitter card | [meta-tags.md](seo/meta-tags.md) |
| Structured data / rich results | [json-ld.md](seo/json-ld.md) |
| Images, bundle size, LCP, CLS | [performance.md](seo/performance.md) |
| Setting a performance budget | [lighthouse-targets.md](seo/lighthouse-targets.md) |
| Testing SEO/meta in CI | [testing-tdd.md](seo/testing-tdd.md) |

---

## Writing Tests?

| Situation | Go to |
|-----------|-------|
| What to test at all | [first-principles.md](testing/first-principles.md) · [trophy-model.md](testing/trophy-model.md) |
| Where the test file goes | [test-organization.md](testing/test-organization.md) |
| Is this a good test? | [test-quality.md](testing/test-quality.md) |
| Test data / fixtures | [factories.md](testing/factories.md) |
| What to mock (and what not to) | [mocking-strategy.md](testing/mocking-strategy.md) |

---

## Structure / Where Does This File Go?

| Situation | Go to |
|-----------|-------|
| New folder or file placement | [project-file-organization.md](architecture/project-file-organization.md) |
| Data shape shared across pages | [data-abstraction.md](architecture/data-abstraction.md) |
| Deploy / build config | [configuration.md](cloudflare/configuration.md) |

---

## Security (REQUIRED tier — violations are bugs, not opinions)

| Situation | Go to |
|-----------|-------|
| Any user input, form, or external call | [owasp-compliance.md](security/owasp-compliance.md) |
| Proving a security control works | [security-testing.md](security/security-testing.md) |

---

## Process

| Situation | Go to |
|-----------|-------|
| Feature touches 3+ files, or requirements ambiguous | Write a spec first → [agent/Specs.md](agent/Specs.md) · [agent/Spec Template.md](agent/Spec%20Template.md) |
| Creating or editing any source file | [agent/File Headers.md](agent/File%20Headers.md) |
| Shipping a change | [agent/Versioning.md](agent/Versioning.md) + one line in `CHANGELOG.md` |

---

## The Loop (every change, no exceptions)

1. **Spec** — 3+ files or ambiguous? Write it in `specs/` first. Mark unknowns `[NEEDS CLARIFICATION]`. Never guess.
2. **Red** — failing test that encodes the spec's behavior.
3. **Green** — minimum code to pass.
4. **Refactor #1 — spec adherence.** *Does this do the right thing?*
5. **Refactor #2 — rules adherence.** Re-read the rule above. *Is this written the right way?*
6. **Changelog** — one line under `[Unreleased]`, committed with the code.
7. **Simplifier + reviewer** — two fresh agents. Apply **all** findings, including low-priority.

Keep steps 4 and 5 separate. Merged, you get tidy-but-wrong or correct-but-off-convention.
