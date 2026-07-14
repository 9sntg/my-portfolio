# specs/

Behavior contracts. **Specs contract behavior; rules contract style; tests contract truth.**
Remove any one and the other two stop protecting you.

## When a spec is required

Any feature touching **3+ files, or with ambiguous requirements**, gets a spec here *before any code*.
Below that bar, go straight to the loop.

## Lifecycle

`Draft → Active → Deprecated`, tracked in the spec's own frontmatter.

**Implement only against `Active`.** Coding against a Draft is skipping a step.

## Rules

- Mark every gap `[NEEDS CLARIFICATION]` in the spec text. **Never guess.**
- When code diverges from the spec, **fix the spec in the same pass** — reality wins arguments
  with documents.
- Format: see [../rules/agent/Spec Template.md](../rules/agent/Spec%20Template.md).

## Index

*(none yet — first spec goes here)*
