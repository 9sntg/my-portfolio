---
tags:
  - rules
  - agents
  - versioning
  - changelog
  - development
created: 2026-04-12
updated: 2026-05-06
applies-to: all projects
---

# Versioning

> [!info] Global agent rule
> Every project tracks changes in `CHANGELOG.md` at the repo root. Agents maintain the `[Unreleased]` section. Only the user triggers a release. Every released version MUST carry a BFU description and a `### Highlights` block.

Part of [[Global Code Settings]].

---

## Version Number

**Scheme:** `MAJOR.MINOR.PATCH` (Semantic Versioning)

| Bump | When | Example |
|------|------|---------|
| `PATCH` | Bug fixes, dependency bumps, typo corrections | `1.2.3` -> `1.2.4` |
| `MINOR` | New features, non-breaking changes | `1.2.4` -> `1.3.0` |
| `MAJOR` | Breaking changes, API changes, major rewrites | `1.3.0` -> `2.0.0` |

**Where it lives:**

1. **`CHANGELOG.md`** — always the source of truth (every project has one)
2. **Project manifest** — keep in sync if one exists (`package.json`, `pyproject.toml`, `Cargo.toml`, `pubspec.yaml`, etc.)

No other version files. No `VERSION` text files. Two places max.

---

## CHANGELOG.md Format

Two-bucket model: **FEATURES** (prominent) and **Bugfixes** (de-emphasized via `<sub>`). Every released version **must** also carry:

1. A **BFU description** — 1–3 plain sentences a non-technical reader can follow, written as a `> blockquote` directly under the version heading.
2. A **`### Highlights` block** — a short, mandatory bulleted list of what's new in plain language. Each bullet starts with a single emoji marker, followed by one sentence. No file paths, no function names, no acronyms.

> **BFU** = *Běžný Funkční Uživatel* (avg. non-technical user). The BFU description and highlights must avoid jargon, file paths, function names, and internal acronyms. Frame each entry as "what the user can now do" / "what stopped breaking" — not "what code changed".

> [!important] Highlights are mandatory
> Releasing a version without a `### Highlights` block is a rule violation. The release commit cannot ship until both the BFU blockquote AND the highlights list are written. Highlights are the lead view in any in-app changelog renderer; without them, the user sees a wall of technical dispatches when they click a version.

```markdown
# Changelog

All notable changes to this project are documented in this file.
Format based on [Keep a Changelog](https://keepachangelog.com/), versioned with [Semantic Versioning](https://semver.org/).

## [Unreleased]

### FEATURES
- User can export data as CSV from the dashboard

<sub>

#### Bugfixes
- Login redirect loop when session expires mid-request

</sub>

## [1.2.0] - 2026-04-10

> Dark mode arrives in settings, password-reset emails now go through Resend, and the Stripe checkout no longer drops duplicate webhook deliveries.

### Highlights
- 🌙 Dark mode toggle in settings
- 📨 Password-reset emails moved to Resend — faster delivery, cheaper
- 💳 Stripe checkout no longer drops duplicate webhook deliveries

### FEATURES
- Dark mode toggle in settings
- Migrated email provider from SendGrid to Resend (faster delivery, cheaper)

<sub>

#### Bugfixes
- Stripe webhook failing silently on duplicate events

</sub>

## [1.1.0] - 2026-03-28

> First Telegram bot integration — you can now receive alerts in Telegram instead of email.

### Highlights
- 📨 Receive alerts in Telegram instead of email — first integration of the Telegram bot

### FEATURES
- Initial Telegram bot integration

## [1.0.0] - 2026-03-15

> Initial release.

### Highlights
- 🎉 Initial release

### FEATURES
- Initial release
```

The `<sub>...</sub>` wrapper around the Bugfixes block is what shrinks the font in rendered Markdown (GitHub, VS Code preview, MDX). Keep the blank lines around the tags or some renderers won't apply the shrink to the heading.

Highlights is a flat `###` heading (NOT inside `<sub>`) so it renders prominent — it's the lead view per version.

---

## Entry Rules

### What Gets an Entry

Any commit that changes **user-facing behavior**:

- New feature, capability, or changed behavior -> `FEATURES`
- Bug fix -> `Bugfixes`
- Removed feature or option -> `FEATURES` (phrased as a removal)
- Security/vulnerability fix -> `Bugfixes` (prefix entry with `Security:`)
- Breaking change -> `FEATURES` (prefix entry with `BREAKING:`)

### What Does NOT Get an Entry

- Internal refactors with no behavior change
- Test-only changes
- CI/CD pipeline changes
- Linting, formatting
- Documentation changes (unless user-facing product docs)
- Dependency bumps that don't change behavior

### How to Write a FEATURES / Bugfixes Entry

- One line per change
- Past tense, start with a verb
- Describe **what changed for the user**, not what code changed
- Reference issue/PR if relevant: `(#42)` or `(fixes #17)`

### How to Write a Highlight

- One sentence per bullet, plain language
- Start with a single emoji marker (light, in moderation — one per bullet, no decorative pile-ons)
- Frame as "what the user can now do" / "what stopped breaking"
- No file paths, no function names, no internal acronyms (or expand them inline once)
- Order bullets by user impact, not technical depth

> [!success] Good entries
> ```
> ### FEATURES
> - Added CSV export to the analytics dashboard (#34)
> - Changed password reset to expire after 1 hour instead of 24
>
> ### Highlights
> - 📤 Export your dashboard data as CSV
> - 🔐 Password reset links now expire after 1 hour (was 24)
> ```

> [!failure] Bad entries
> ```
> ### FEATURES
> - Updated utils.ts
> - Various improvements
>
> ### Highlights
> - Refactored `useExport.ts` to switch from `xlsx` to `papaparse` and updated `<DashboardHeader />` to render the new button next to the date picker.
> ```

---

## Agent Workflow

### During Development

1. After completing work that changes user-facing behavior, add an entry to `[Unreleased]` under either **FEATURES** or **Bugfixes**
2. Create the section heading (`### FEATURES` or the `<sub>`-wrapped `#### Bugfixes` block) if it doesn't exist yet
3. Do **not** bump the version number
4. Do **not** move `[Unreleased]` to a numbered version
5. Do **not** write the BFU description or Highlights block yet — both happen at release time
6. Commit the changelog entry alongside the code change, not separately

### When the User Says "Release"

Only when the user explicitly requests a release:

1. Determine the version bump from the entries:
   - Any `BREAKING:` entry under FEATURES -> MAJOR
   - Any other entry under FEATURES -> at least MINOR
   - Only Bugfixes -> PATCH
2. Replace `[Unreleased]` heading with `[X.Y.Z] - YYYY-MM-DD`
3. **Write the BFU description** as a `> blockquote` immediately under the version heading — 1–3 plain sentences summarizing what shipped from a non-technical user's POV. Lead with FEATURES; mention Bugfixes only if they fix something the user would have noticed
4. **Write the `### Highlights` block** (mandatory) directly under the BFU blockquote — one bullet per user-visible change, single leading emoji, plain-language sentence. Derive from FEATURES (and the loud Bugfixes) — never copy a technical entry verbatim. If you cannot translate an entry into a single BFU sentence, ask the user; do not skip
5. Add a new empty `[Unreleased]` section above it
6. Update the project manifest version if one exists
7. Commit with message: `release: vX.Y.Z`
8. Wait for the user to tag/push — do not create git tags or push

> [!success] Good BFU description
> > Dark mode arrives in settings, password-reset emails now go through Resend, and the Stripe checkout no longer drops duplicate webhook deliveries.

> [!failure] Bad BFU description (too technical / too vague)
> > Refactored ScoreBreakdownModal to embed Ect1Body and HygieneBody, restructured Silver-layer fact_task with conformed dims, dropped MCP in favour of API+CLI+Skill.
> > Various improvements and bug fixes.

### Starting a New Project

Create `CHANGELOG.md` at the repo root with:

```markdown
# Changelog

All notable changes to this project are documented in this file.
Format based on [Keep a Changelog](https://keepachangelog.com/), versioned with [Semantic Versioning](https://semver.org/).

## [Unreleased]
```

Set the manifest version to `0.1.0`. The first release will be `0.1.0` or `1.0.0` — the user decides.

---

## Edge Cases

| Situation | Action |
|-----------|--------|
| Multiple changes in one commit | Multiple changelog entries are fine |
| Revert of an unreleased change | Remove the original entry from `[Unreleased]` |
| Revert of a released change | Add a new entry under `Bugfixes` (or `FEATURES` if it removed something) |
| Existing pre-rule released versions — section structure | Leave the existing `Added` / `Changed` / `Fixed` / `Removed` blocks in their original Keep-a-Changelog format. Don't retro-rewrite the entries themselves into FEATURES + Bugfixes — only new releases follow that bucket model. |
| Existing pre-rule released versions — BFU description | **Do** backfill a BFU `> blockquote` immediately under each released version heading when the user asks for it. If a technical intro paragraph already exists, replace it with the BFU version (don't keep both). |
| Existing pre-rule released versions — Highlights | **Do** backfill a `### Highlights` block immediately under the BFU blockquote when the user asks for it. Derive bullets from the existing FEATURES / Added entries — translate, don't copy. Backfilling BFU + Highlights are the only retroactive rewrites allowed; never modify the historical entries themselves. |
| Not sure if it's user-facing | When in doubt, add the entry — the user can remove it at release time |
| Project has no CHANGELOG.md yet | Create one and start with `[Unreleased]`. Don't backfill history from git. |
