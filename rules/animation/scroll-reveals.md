---
category: animation
scope: [frontend]
priority: recommended
applies-to: [react, typescript, javascript]
tags: [motion, scroll, reveal, whileInView, animation]
---

# Scroll Reveal Animations

Standard scroll-triggered reveal patterns using Motion (from `motion/react`) with `whileInView`.

## Guidelines

- Use `motion.div` with `whileInView` for scroll-triggered reveals
- Viewport config: `once: true` (animate only on first appearance), `amount: 0.3` (trigger when 30% visible)
- Default easing: `[0.16, 1, 0.3, 1]` -- a smooth custom ease-out curve
- Animate from: `opacity: 0`, `y: 20-40px` (subtle upward slide)
- Duration: `0.6s - 0.8s` per element
- Stagger children using parent variants with `delayChildren` and `staggerChildren`
- Always respect reduced motion preferences (see `performance-and-a11y.md`)

### DO

- Use `once: true` on viewport config to avoid re-triggering
- Keep reveal distances small (20-40px) for subtlety
- Use consistent easing across all scroll reveals
- Define reusable variants in a shared file

### DON'T

- Don't animate on every scroll pass -- use `once: true`
- Don't use large translate distances (100px+) -- feels jarring
- Don't animate layout properties (`width`, `height`) -- use `transform` only
- Don't forget `initial` prop -- without it the element starts visible

## Implementation

### Shared Variants

```tsx
// lib/animation/variants.ts
import type { Variants } from "motion/react";

export const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE_OUT },
  },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.6, ease: EASE_OUT },
  },
};
```

### Single Element Reveal

```tsx
"use client";

import { motion } from "motion/react";
import { fadeInUp } from "@/lib/animation/variants";

export function SectionHeading({ title }: { title: string }) {
  return (
    <motion.h2
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={fadeInUp}
      className="text-3xl font-bold"
    >
      {title}
    </motion.h2>
  );
}
```

### Staggered Children

```tsx
"use client";

import { motion } from "motion/react";
import { staggerContainer, fadeInUp } from "@/lib/animation/variants";

export function ItemGrid({ items }: { items: Item[] }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={staggerContainer}
      className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
    >
      {items.map((item) => (
        <motion.div key={item.slug} variants={fadeInUp}>
          <ItemCard item={item} />
        </motion.div>
      ))}
    </motion.div>
  );
}
```

### Custom Viewport Threshold

```tsx
// For taller sections, use a smaller amount
<motion.section
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, amount: 0.15 }}
  variants={fadeInUp}
>
  {/* Tall content */}
</motion.section>
```

## Examples

### Correct

```tsx
// Consistent pattern with shared variants
<motion.div
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, amount: 0.3 }}
  variants={fadeInUp}
>
  <p>Content appears on scroll</p>
</motion.div>
```

### Incorrect

```tsx
// Don't use large translate values
const badVariant = {
  hidden: { opacity: 0, y: 200 },
  visible: { opacity: 1, y: 0 },
};

// Don't skip once: true -- causes re-animation on scroll
<motion.div
  initial="hidden"
  whileInView="visible"
  viewport={{ amount: 0.3 }}
  variants={fadeInUp}
/>

// Don't animate width/height
const badResize = {
  hidden: { width: 0 },
  visible: { width: "100%" },
};

// Don't mix motion libraries — pick one per project
// Use either `motion/react` OR `framer-motion`, not both
import { motion } from "framer-motion"; // valid if project uses framer-motion
import { motion } from "motion/react";  // valid if project uses motion
```
