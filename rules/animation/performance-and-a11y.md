---
category: animation
scope: [frontend]
priority: recommended
applies-to: [react, typescript, javascript]
tags: [performance, accessibility, reduced-motion, animation]
---

# Animation Performance and Accessibility

Performance best practices and reduced motion support for all animations.

## Guidelines

- Always check `useReducedMotion()` from `motion/react` and disable Motion animations when `true`
- Use CSS `@media (prefers-reduced-motion: reduce)` for Lenis and CSS-based animations
- Limit `will-change` to max 3 elements simultaneously on screen
- Never animate layout properties (`width`, `height`, `top`, `left`) -- use `transform` (`scale`, `translate`, `rotate`)
- Component library components (e.g., shadcn/ui): respect their built-in animation props, don't add conflicting Motion wrappers
- Disable heavy effects (Particles, complex SVG animations) when reduced motion is preferred

### DO

- Wrap animation logic with reduced motion checks
- Use `transform` and `opacity` exclusively for animations
- Use `will-change: transform` sparingly and only on actively animating elements
- Remove `will-change` after animation completes
- Test with "Reduce motion" enabled in OS accessibility settings

### DON'T

- Don't animate `width`, `height`, `margin`, `padding`, `top`, `left`, `right`, `bottom`
- Don't apply `will-change` to more than 3 elements at once
- Don't wrap component library components in `motion.div` if they have their own transitions
- Don't ignore `prefers-reduced-motion` -- it is a WCAG 2.1 AA requirement
- Use either `motion/react` (Motion) or `framer-motion` — pick one per project, don't mix both in the same codebase.

## Implementation

### Reduced Motion Hook Pattern

```tsx
"use client";

import { motion, useReducedMotion } from "motion/react";
import { fadeInUp, staggerContainer } from "@/lib/animation/variants";

export function AnimatedSection({ children }: { children: React.ReactNode }) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    // Render without animation
    return <section>{children}</section>;
  }

  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={staggerContainer}
    >
      {children}
    </motion.section>
  );
}
```

### Reusable Motion Wrapper

```tsx
// components/ui/motion-wrapper.tsx
"use client";

import { motion, useReducedMotion } from "motion/react";
import type { Variants, HTMLMotionProps } from "motion/react";

interface MotionWrapperProps extends HTMLMotionProps<"div"> {
  variants: Variants;
  children: React.ReactNode;
}

export function MotionWrapper({
  variants,
  children,
  ...props
}: MotionWrapperProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={props.className}>{children}</div>;
  }

  return (
    <motion.div variants={variants} {...props}>
      {children}
    </motion.div>
  );
}
```

### CSS Reduced Motion

```css
/* globals.css */

/* Disable Lenis smooth scroll for reduced motion users */
@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto !important;
  }

  /* Disable all CSS transitions and animations */
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

### Lenis Reduced Motion

```tsx
// components/providers/lenis-provider.tsx
"use client";

import { ReactLenis } from "lenis/react";
import { useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

export function LenisProvider({ children }: { children: ReactNode }) {
  const prefersReducedMotion = useReducedMotion();

  // Disable smooth scroll entirely for reduced motion users
  if (prefersReducedMotion) {
    return <>{children}</>;
  }

  return (
    <ReactLenis root options={{ lerp: 0.1, duration: 1.2, smoothWheel: true }}>
      {children}
    </ReactLenis>
  );
}
```

### Disable Heavy Effects

```tsx
"use client";

import { useReducedMotion } from "motion/react";

export function BackgroundParticles() {
  const prefersReducedMotion = useReducedMotion();

  // Don't render particles at all for reduced motion
  if (prefersReducedMotion) {
    return null;
  }

  return <ParticlesCanvas count={100} />;
}
```

### Performance: Transform-Only Animations

```tsx
// lib/animation/variants.ts

// CORRECT: Transform and opacity only
export const scaleIn = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1 },
};

export const slideInLeft = {
  hidden: { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0 },
};

// NEVER: Layout property animations
// These cause layout thrashing and poor performance
// const bad = { hidden: { width: 0 }, visible: { width: "100%" } };
```

## Examples

### Correct

```tsx
// Reduced motion check before any animation
const prefersReducedMotion = useReducedMotion();

if (prefersReducedMotion) {
  return <div>{children}</div>;
}

return <motion.div animate={{ opacity: 1, y: 0 }}>{children}</motion.div>;
```

```tsx
// Transform-only animation
<motion.div
  initial={{ opacity: 0, scale: 0.9 }}
  animate={{ opacity: 1, scale: 1 }}
/>
```

### Incorrect

```tsx
// Don't skip reduced motion check
<motion.div animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity }}>
  Bouncing forever with no escape
</motion.div>

// Don't animate layout properties
<motion.div animate={{ width: "100%", height: 300 }} />

// Don't override component library transition styles
<motion.div whileHover={{ scale: 1.1 }}>
  <Button>Already has hover styles</Button>
</motion.div>

// Don't use will-change everywhere
<div className="will-change-transform">
  <div className="will-change-transform">
    <div className="will-change-transform">
      <div className="will-change-transform"> {/* Too many! */}
```
