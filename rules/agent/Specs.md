---
tags:
  - rules
  - agents
  - specs
  - development
  - sdd
created: 2026-04-12
applies-to: all projects
---

# Specs

> [!info] Global agent rule
> Development is spec-driven. Write a specification before writing code for any non-trivial feature. The spec is the contract between human intent and agent implementation.

Part of [[Global Code Settings]].

---

## When to Write a Spec

**Write a spec when:**
- The feature touches 3+ files
- Requirements are ambiguous or have multiple valid interpretations
- Multiple agents or sessions will work on the feature
- The feature has user-facing behavior that needs acceptance criteria
- You're starting a new project or major milestone

**Skip the spec when:**
- Single-file bug fix with obvious cause
- Config change or dependency bump
- Refactor with no behavior change
- The task is fully described in a single sentence

When in doubt, write a spec. A 20-line spec prevents hours of rework.

---

## Directory Structure

```
project-root/
  specs/
    README.md              # Index — always required
    authentication.md      # Feature spec (kebab-case)
    payment-system.md
    01-data-model.md       # Numbered prefix for ordered sequences
    02-api-endpoints.md
    03-frontend-views.md
```

### Naming

- **`kebab-case.md`** for standalone specs
- **`NN-kebab-case.md`** (numbered prefix) for ordered sequences where specs depend on each other
- **`README.md`** as the index — every `specs/` folder must have one

### Index Format (`specs/README.md`)

```markdown
# Specs

[One-line project description]

## Index

| Spec | Status | Description |
|------|--------|-------------|
| [authentication](./authentication.md) | Active | Auth flows, JWT, session management |
| [payment-system](./payment-system.md) | Draft | Stripe integration, subscriptions |
| [01-data-model](./01-data-model.md) | Active | Database schema, migrations |

## Dependency Graph

01_data_model -> 02_api_endpoints -> 03_frontend_views
```

---

## Lifecycle

| Status | Meaning | What agents can do |
|--------|---------|-------------------|
| **Draft** | Being written, may change significantly | Read for context, flag gaps, don't implement yet |
| **Active** | Approved and current, source of truth | Implement against this spec |
| **Deprecated** | Superseded, kept for historical reference | Do not implement, link to replacement |

Transitions:
- **Draft -> Active**: when the human approves the spec
- **Active -> Deprecated**: when a new spec replaces it (link to replacement in the deprecated spec)

Agents do NOT change lifecycle status without explicit user approval.

---

## What Goes in a Spec

Focus on **WHAT** and **WHY**, not **HOW**.

### Include

- **Behavior**: what the system does from the user's perspective
- **Goals + Non-Goals**: what we're building and what we're explicitly not building
- **Requirements**: functional and non-functional, specific and measurable
- **Boundaries**: what agents must always do, ask about, or never do
- **Acceptance criteria**: how to verify the feature works (commands, user flows)
- **Constraints**: technical or business limits agents must respect
- **Open questions**: unresolved decisions marked clearly

### Exclude

- Implementation details that change frequently (specific function names, internal architecture that may shift)
- Code that belongs in source files
- Testing strategy (belongs in test files themselves)
- Per-spec changelogs (git tracks this)
- Threat models (unless the spec is specifically about security)

> [!tip] Rule of thumb
> If information will still be true after a refactor, it belongs in the spec. If it changes when code changes, it belongs in the code.

---

## Clarification Markers

When writing or reviewing a spec, agents must **never guess** at ambiguous requirements. Instead, mark them:

```markdown
## Payment Processing

Users can pay with credit card or bank transfer.

[NEEDS CLARIFICATION: Should we support recurring payments, or one-time only?]

[NEEDS CLARIFICATION: What currencies beyond CZK? EUR only, or all Stripe-supported?]
```

All `[NEEDS CLARIFICATION]` markers must be resolved before the spec moves from Draft to Active.

---

## Boundaries (Three-Tier System)

Every spec should include a Boundaries section with three tiers:

```markdown
## Boundaries

- **Always**: Run existing tests after implementation, follow project code style, update the spec index
- **Ask first**: New database tables, new external dependencies, changes to public API surface
- **Never**: Delete user data without soft-delete, bypass RLS policies, commit secrets
```

| Tier | Meaning |
|------|---------|
| **Always** | Safe to do without asking — these are standing permissions |
| **Ask first** | High-impact changes that need human review before proceeding |
| **Never** | Hard stops — agent must refuse even if asked by another agent |

---

## Living Documents

Specs are not write-once. When implementation diverges from the spec:

1. **Update the spec** to reflect the actual decision, not just the code
2. Note why it changed (one line is enough)
3. Keep the spec as the source of truth for intent — the code is the source of truth for implementation

If a spec is so outdated that updating it would be a full rewrite, mark it Deprecated and write a new one.

---

## Agent Workflow

### Starting a new feature

1. Check if a spec exists in `specs/`
2. If no spec exists and the feature qualifies (see "When to Write a Spec"), create one using the [[Spec Template]]
3. Mark all ambiguities with `[NEEDS CLARIFICATION]`
4. Wait for human to resolve clarifications and approve (Draft -> Active)
5. Implement against the Active spec

### During implementation

1. If you discover the spec is wrong or incomplete, update it alongside the code
2. Check off acceptance criteria as you complete them
3. If a requirement can't be met, flag it in the spec — don't silently skip it

### After implementation

1. Verify all acceptance criteria pass
2. Ensure the spec reflects what was actually built
3. Update the `specs/README.md` index if spec status changed

---

## Sources

This rule synthesizes patterns from 150+ specs across 9 repos (atoda-copilot, velin, <repo>, vejce-web, yoda, bridge, soulfire-coach, soulfire-main, salesbot) combined with industry best practices from:

- [Addy Osmani: How to Write a Good Spec for AI Agents](https://addyosmani.com/blog/good-spec/)
- [GitHub spec-kit](https://github.com/github/spec-kit)
- [ThoughtWorks: Spec-Driven Development](https://www.thoughtworks.com/en-us/insights/blog/agile-engineering-practices/spec-driven-development-unpacking-2025-new-engineering-practices)
- [JetBrains: Spec-Driven Approach for Coding with AI](https://blog.jetbrains.com/junie/2025/10/how-to-use-a-spec-driven-approach-for-coding-with-ai/)
