---
rule: _index
title: Project Coding Rules — my-portfolio
type: index
version: 1.0
---

# Coding Rules — my-portfolio

> Ported subset of the RV Academy rulebook (180+ rules / 27 categories), filtered to
> this project's stack. Source vault: `robertrules/Coding Rules/`.
> Upstream is the source of truth; this is the port. When they disagree, upstream wins.

## How to Use These Rules

**Agents**: Start at [crossroads.md](crossroads.md) — it routes a task to its rule in seconds.
Check the `applies-to` frontmatter on each rule; skip anything off-stack.

**Priority tiers**: `required` (violations are bugs, not opinions) → `recommended` → `optional`.
Read the required tier first.

**File headers**: every source file created or modified follows [agent/File Headers.md](agent/File%20Headers.md).

## This Project's Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 19 (SPA) |
| Build | Vite 6 |
| Language | JavaScript (JSX) — **not** TypeScript |
| Routing | react-router-dom 7 |
| Styling | Global CSS (`src/index.css`) + inline styles |
| Hosting | Cloudflare Pages (`wrangler.toml`) |
| Tests | *(none yet — see gap below)* |

## Categories Ported

| Category | Count | When to apply |
|----------|-------|---------------|
| [clean-code/](clean-code/) | 9 | Always |
| [react/](react/) | 9 | Any component work |
| [testing/](testing/) | 6 | When writing tests |
| [security/](security/) | 2 | Always (**required tier**) |
| [seo/](seo/) | 5 | Any public page |
| [accessibility/](accessibility/) | 2 | Any interactive UI |
| [architecture/](architecture/) | 2 | Structural decisions |
| [cloudflare/](cloudflare/) | 1 | Deploy config |
| [agent/](agent/) | 4 | Specs, headers, versioning |

## Deliberately NOT Ported

Off-stack, per `applies-to`: TypeScript rules (plain JS here), Next.js, Convex,
Supabase/database (no DB), Go, Rust, Flutter/Dart, Python, Astro, Three.js,
Tauri, Telegram, data-warehouse, Cloudflare `bindings`/`worker-patterns` (no Workers —
Pages serves a static build).

Re-port from the vault if the stack changes.

## Known Gaps In This Repo (as of port)

These are the reasons the rules were ported. Each maps to a rule:

- No tests at all → [testing/trophy-model.md](testing/trophy-model.md)
- No error boundary → [react/error-boundaries.md](react/error-boundaries.md)
- Modals not keyboard-operable → [accessibility/keyboard-nav.md](accessibility/keyboard-nav.md)
- Zero SEO / no meta tags → [seo/meta-tags.md](seo/meta-tags.md)
- Duplicated inline styles → [clean-code/DRY.md](clean-code/DRY.md)
- 100 MB of unreferenced images shipped → [seo/performance.md](seo/performance.md)
