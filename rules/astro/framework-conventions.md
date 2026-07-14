---
category: astro
scope: [astro]
priority: recommended
applies-to: [astro, typescript]
tags: [astro, ssg, islands, view-transitions]
---

# Astro Framework Conventions

## Page Structure

Every `.astro` page follows this structure:

```astro
---
// 1. Imports
import Layout from '@/layouts/Layout.astro'
import SomeComponent from '@/components/SomeComponent.astro'

// 2. Props (if any)
const { title } = Astro.props

// 3. Data fetching (if any)
---

<!-- 4. Template -->
<Layout title={title}>
  <main>
    <SomeComponent client:visible />
  </main>
</Layout>
```

## View Transitions

### Setup

```astro
---
// Layout.astro
import { ViewTransitions } from 'astro:transitions'
---
<html>
  <head>
    <ViewTransitions />
  </head>
  <body>
    <slot />
  </body>
</html>
```

### Canvas Persistence

A 3D canvas MUST persist across page navigations to prevent scene destruction/recreation:

```astro
<canvas
  id="scene-canvas"
  transition:persist
  transition:name="scene"
/>
```

### Transition Animations

```astro
<!-- Morph between pages -->
<h1 transition:name="page-title" transition:animate="morph">
  {title}
</h1>

<!-- Fade content -->
<main transition:animate="fade">
  <slot />
</main>
```

## Island Hydration

### Directives

| Directive | Use When |
|-----------|----------|
| `client:load` | Needed immediately (nav, 3D canvas) |
| `client:visible` | Below fold, interactive (cards, forms) |
| `client:idle` | Low priority interactive (footer widgets) |
| `client:media="(min-width: 768px)"` | Desktop-only components |
| No directive | Static content (most text) |

### Rules

- **Default to no hydration** -- Astro renders static HTML by default
- Only add `client:*` when the component needs interactivity
- Prefer `client:visible` over `client:load` for below-fold content
- 3D canvas components use `client:load` (needed immediately)
- Navigation uses `client:load` (needed immediately)

## Layout Rules

- Single `Layout.astro` wrapping all pages
- Layout includes: `<head>`, fonts, global CSS, View Transitions, persistent canvas (if any)
- Pages provide content via `<slot />`
- Avoid nested layouts unless the site structure genuinely requires them

## Component Boundaries

| Component Type | File Type | Hydration |
|---------------|-----------|-----------|
| Page layout | `.astro` | None (static) |
| Text sections | `.astro` | None (static) |
| Interactive cards | `.astro` or framework component | `client:visible` |
| 3D canvas | Framework component | `client:load` |
| Navigation | Framework component | `client:load` |
| Contact form | Framework component | `client:visible` |

## Path Aliases

```json
// tsconfig.json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

Usage:
```typescript
import Layout from '@/layouts/Layout.astro'
import { gsap } from '@/lib/gsap'
import type { Effect } from '@/types/effect'
```

## Static Assets

- Fonts: preloaded in `<head>` via link preload or CDN
- Images: use Astro `<Image>` component for optimization
- Shaders: imported via `vite-plugin-glsl`, bundled as strings
- No assets in `public/` unless truly static (favicon, robots.txt)
