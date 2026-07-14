---
category: animation
scope: [frontend]
priority: recommended
applies-to: [react, typescript, javascript]
tags: [lenis, smooth-scroll, animation]
---

# Lenis Smooth Scroll

Lenis smooth scrolling setup and integration with Motion animations.

## Guidelines

- LenisProvider wraps the entire app in the root layout -- single instance only
- Config: `lerp: 0.1`, `duration: 1.2`, `smoothWheel: true`
- Access Lenis via the `useLenis()` hook for programmatic scroll-to and scroll events
- Lenis is compatible with Motion's scroll-linked animations (`useScroll`, `useTransform`)
- Destroy the Lenis instance on unmount to prevent memory leaks
- Lenis must be a client component (`"use client"`)

### DO

- Initialize Lenis once in a provider component at the root layout level
- Use `useLenis()` for scroll-to functionality (e.g., anchor links)
- Destroy Lenis on component unmount
- Pair with Motion's `useScroll` for parallax and progress-based animations

### DON'T

- Don't create multiple Lenis instances -- one provider in root layout only
- Don't import Lenis in Server Components
- Don't override `html` or `body` scroll behavior in CSS when Lenis is active
- Don't use `window.scrollTo` directly -- use `lenis.scrollTo()` instead

## Implementation

### LenisProvider

```tsx
// components/providers/lenis-provider.tsx
"use client";

import { ReactLenis } from "lenis/react";
import type { ReactNode } from "react";

interface LenisProviderProps {
  children: ReactNode;
}

export function LenisProvider({ children }: LenisProviderProps) {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.1,
        duration: 1.2,
        smoothWheel: true,
      }}
    >
      {children}
    </ReactLenis>
  );
}
```

### Root Layout Integration

```tsx
// app/layout.tsx
import { LenisProvider } from "@/components/providers/lenis-provider";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <LenisProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </LenisProvider>
      </body>
    </html>
  );
}
```

### Programmatic Scroll-To

```tsx
"use client";

import { useLenis } from "lenis/react";

export function ScrollToSection({ targetId, label }: { targetId: string; label: string }) {
  const lenis = useLenis();

  const handleClick = () => {
    lenis?.scrollTo(`#${targetId}`, {
      offset: -80, // Account for fixed navbar
      duration: 1.2,
    });
  };

  return (
    <button onClick={handleClick} className="underline">
      {label}
    </button>
  );
}
```

### Scroll Event Listener

```tsx
"use client";

import { useLenis } from "lenis/react";
import { useState } from "react";

export function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useLenis(({ progress: scrollProgress }) => {
    setProgress(scrollProgress);
  });

  return (
    <div
      className="fixed top-0 left-0 h-1 bg-primary z-50"
      style={{ width: `${progress * 100}%` }}
    />
  );
}
```

### Integration with Motion useScroll

```tsx
"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

export function ParallaxSection({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  // Works with Lenis -- useScroll reads scroll position correctly
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <div ref={ref} className="overflow-hidden">
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}
```

## Examples

### Correct

```tsx
// Single LenisProvider in root layout
<LenisProvider>
  <Navbar />
  <main>{children}</main>
  <Footer />
</LenisProvider>

// Use lenis.scrollTo for navigation
lenis?.scrollTo("#section-id", { offset: -80, duration: 1.2 });
```

### Incorrect

```tsx
// Don't create multiple instances
function PageA() {
  return <ReactLenis root>...</ReactLenis>;
}
function PageB() {
  return <ReactLenis root>...</ReactLenis>;
}

// Don't use window.scrollTo when Lenis is active
window.scrollTo({ top: 0, behavior: "smooth" });

// Don't use Lenis in a Server Component
// components/server-component.tsx (no "use client")
import { useLenis } from "lenis/react"; // This will fail
```
