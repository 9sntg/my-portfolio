---
category: animation
scope: [frontend]
priority: recommended
applies-to: [react, typescript, javascript]
tags: [motion, framer-motion, entry, animation]
---

# Entry Animations

Hero/page-load animations and mount-based motion patterns using Motion (from `motion/react`).

## Guidelines

- Hero and page-load animations use `initial` + `animate` props (no `whileInView`)
- Stagger pattern: parent variant with `staggerChildren: 0.1` for sequential reveals
- Delay calculations: `index * 0.1` for list items
- Use `AnimatePresence` for route transition exit animations
- Keep total entry animation duration under 1s -- users should not wait for content
- Hero text should be readable within 0.5s of page load

### DO

- Animate hero elements immediately on mount
- Use stagger for multi-element hero sections (heading, subtitle, CTA)
- Use `AnimatePresence` with `mode="wait"` for page transitions
- Keep individual element animations at 0.4-0.6s

### DON'T

- Don't delay hero content beyond 0.3s -- it should appear fast
- Don't animate every element on the page at once
- Don't use `exit` props without wrapping in `AnimatePresence`
- Don't stack delays beyond 1s total for any group

## Implementation

### Hero Entry Animation

```tsx
"use client";

import { motion } from "motion/react";
import { EASE_OUT } from "@/lib/animation/variants";

const heroContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const heroItem = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE_OUT },
  },
};

export function HeroSection() {
  return (
    <motion.section
      initial="hidden"
      animate="visible"
      variants={heroContainer}
      className="flex min-h-[80vh] flex-col items-center justify-center"
    >
      <motion.h1 variants={heroItem} className="text-5xl font-bold">
        Your Headline Here
      </motion.h1>
      <motion.p variants={heroItem} className="mt-4 text-xl text-muted-foreground">
        Your subheadline or tagline
      </motion.p>
      <motion.div variants={heroItem} className="mt-8">
        <a href="/contact" className="btn btn-primary">
          Get in touch
        </a>
      </motion.div>
    </motion.section>
  );
}
```

### Staggered List Entry

```tsx
"use client";

import { motion } from "motion/react";
import { EASE_OUT } from "@/lib/animation/variants";

interface StaggerListProps {
  items: { id: string; label: string }[];
}

export function StaggerList({ items }: StaggerListProps) {
  return (
    <motion.ul
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.1 } },
      }}
    >
      {items.map((item) => (
        <motion.li
          key={item.id}
          variants={{
            hidden: { opacity: 0, x: -20 },
            visible: {
              opacity: 1,
              x: 0,
              transition: { duration: 0.5, ease: EASE_OUT },
            },
          }}
        >
          {item.label}
        </motion.li>
      ))}
    </motion.ul>
  );
}
```

### Page Transition with AnimatePresence

```tsx
// components/providers/page-transition.tsx
"use client";

import { AnimatePresence, motion } from "motion/react";
import { usePathname } from "next/navigation";
import { EASE_OUT } from "@/lib/animation/variants";

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.3, ease: EASE_OUT }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
```

### Index-Based Delay

```tsx
// For items that need explicit delay control
{items.map((item, index) => (
  <motion.div
    key={item.id}
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{
      duration: 0.5,
      delay: index * 0.1,
      ease: EASE_OUT,
    }}
  >
    <Card {...item} />
  </motion.div>
))}
```

## Examples

### Correct

```tsx
// Fast hero with stagger -- total time ~0.8s
const hero = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};
// 3 children: 0.1s + 0.2s + 0.3s start times, each 0.5s duration = ~0.8s total
```

### Incorrect

```tsx
// Don't delay hero content too long
const hero = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.3, delayChildren: 0.5 } },
};
// 3 children: 0.5s + 0.8s + 1.1s start times = 1.7s total -- too slow

// Don't use exit without AnimatePresence
<motion.div exit={{ opacity: 0 }}>Content</motion.div>

// Don't mix both in the same codebase — pick one:
// Use either `motion/react` (Motion) or `framer-motion` — pick one per project, don't mix both in the same codebase.
import { AnimatePresence } from "framer-motion"; // valid if project uses framer-motion throughout
import { AnimatePresence } from "motion/react";   // valid if project uses motion/react throughout
```
