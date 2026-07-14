---
tags:
  - rules
  - agents
  - specs
  - template
  - development
created: 2026-04-12
applies-to: all projects
---

# Spec Template

> [!info] Copy-paste template
> Copy everything below the `---` line into a new file at `specs/your-feature-name.md`. Delete sections marked "optional" if they don't apply. See [[Specs]] for the full rule on when and how to write specs.

Part of [[Global Code Settings]].

---

## Template

````markdown
# [Feature Name]

**Status:** Draft | Active | Deprecated
**Date:** YYYY-MM-DD
**Related specs:** [spec-name](./spec-name.md), [other-spec](./other-spec.md)

---

## Overview

[2-3 paragraphs: What is this? Why does it exist? What problem does it solve?]

---

## Goals

1. [Primary goal — specific and measurable]
2. [Secondary goal]
3. [Performance/UX goal with target, e.g. "Page load under 2s"]

## Non-Goals

- [Feature or capability explicitly excluded]
- [Adjacent feature we're not building — with brief rationale]
- [Scope limitation for this version]

---

## Requirements

### Functional

| ID | Requirement | Priority | Status |
|----|-------------|----------|--------|
| FR-1 | [Specific behavior] | Must | Draft |
| FR-2 | [Specific behavior] | Must | Draft |
| FR-3 | [Specific behavior] | Should | Draft |
| FR-4 | [Nice-to-have behavior] | Could | Draft |

### Non-Functional

| ID | Requirement | Target |
|----|-------------|--------|
| NFR-1 | [Performance metric] | [Specific number] |
| NFR-2 | [Availability/reliability] | [Specific target] |

**Priority:** Must (blocking) / Should (important) / Could (nice-to-have)
**Status:** Draft / Implemented / Deferred

---

## Design

### Architecture

```
[ASCII diagram of key components and data flow]

┌──────────┐     ┌──────────┐     ┌──────────┐
│  Client  │────>│   API    │────>│    DB    │
└──────────┘     └──────────┘     └──────────┘
```

### Key Components

| Component | Purpose |
|-----------|---------|
| [Name] | [What it does] |
| [Name] | [What it does] |

### Data Model

| Field | Type | Description |
|-------|------|-------------|
| `id` | uuid | Primary key |
| `[field]` | [type] | [purpose] |

---

## Boundaries

- **Always**: [Safe actions agents can take without asking]
- **Ask first**: [High-impact changes needing human review]
- **Never**: [Hard stops — agent must refuse]

---

## Acceptance Criteria

How to verify this feature works:

- [ ] [User-facing behavior that can be tested]
- [ ] [Edge case that must be handled]
- [ ] [Performance target that must be met]

**Verification commands:**
```bash
# [Command to run tests]
# [Command to verify behavior]
```

---

## Open Questions

[NEEDS CLARIFICATION: Question about ambiguous requirement]

[NEEDS CLARIFICATION: Decision needed between approach A and B]

---

<!-- OPTIONAL SECTIONS — delete if not relevant -->

## User Stories

### UC-1: [Primary Use Case]

As a **[role]**, I want to **[action]**, so that **[benefit]**.

### UC-2: [Secondary Use Case]

As a **[role]**, I want to **[action]**, so that **[benefit]**.

---

## Error Handling & Edge Cases

| Scenario | Expected Behavior |
|----------|------------------|
| [Error condition] | [How system responds] |
| [Edge case] | [How system handles it] |

---

## Security & Privacy

- [Data protection approach]
- [Access control rules]
- [Compliance requirements]

---

## Dependencies

**Internal:** [Other specs or systems this depends on]
**External:** [Third-party services or libraries required]
````
