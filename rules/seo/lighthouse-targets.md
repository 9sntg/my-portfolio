---
category: seo
scope: [frontend]
priority: recommended
applies-to: [react, html, nextjs]
tags: [seo, performance, lighthouse, nextjs, cloudflare]
---

# Lighthouse Targets and Next.js Performance

Lighthouse score targets, bundle optimization, and asset loading strategies for fast page loads.

## Lighthouse Score Targets

| Metric | Target |
|--------|--------|
| Performance | > 90 |
| Accessibility | > 95 |
| Best Practices | > 90 |
| SEO | > 95 |

## Critical Rendering Path

1. HTML with inlined critical CSS (Tailwind handles this)
2. Preloaded fonts
3. Above-fold content renders without JavaScript
4. Below-fold content lazy loaded

## Image Optimization with next/image

When deploying to platforms that do not support Next.js image optimization (e.g., Cloudflare Pages), use the `unoptimized` prop and serve correctly-sized images manually.

```tsx
import Image from 'next/image';

// Above the fold -- eager load, priority
<Image
  src="/hero-photo.webp"
  alt="Hero image"
  width={600}
  height={400}
  priority
  unoptimized
/>

// Below the fold -- lazy load
<Image
  src="/project-screenshot.webp"
  alt="Project screenshot"
  width={800}
  height={500}
  loading="lazy"
  unoptimized
/>
```

```typescript
// next.config.ts -- disable image optimization for platforms that don't support it
const nextConfig = {
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
```

## Animation Library Tree-Shaking

When using animation libraries like Motion, always use named imports to enable tree-shaking.

```tsx
// Correct -- named imports, tree-shakeable
import { motion, AnimatePresence } from 'motion/react';
import { useReducedMotion } from 'motion/react';

// Incorrect -- importing everything
// import * as Motion from 'motion/react';
```

## Dynamic Imports for Heavy Components

```tsx
import dynamic from 'next/dynamic';

// Heavy background effect only loads when needed
const ParticleBackground = dynamic(
  () => import('@/components/sections/particle-background').then((mod) => mod.ParticleBackground),
  { ssr: false },
);

// Heavy section lazy loaded with skeleton fallback
const TestimonialsSection = dynamic(
  () =>
    import('@/components/sections/testimonials-section').then((mod) => mod.TestimonialsSection),
  {
    loading: () => <div className="h-96 animate-pulse bg-muted" />,
  },
);
```

## Font Loading with next/font

Use `next/font` for automatic font optimization, subsetting, and CSS variable injection.

```tsx
// app/layout.tsx
import { Inter } from 'next/font/google';

const inter = Inter({
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  variable: '--font-inter',
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
```

## Bundle Analysis

```bash
# Check bundle size after build
pnpm build

# Look for:
# - Route sizes (aim for < 100kB first load JS per route)
# - Shared chunks
# - Any unexpectedly large dependencies
```

## Rules

- DO lazy load below-fold images with `loading="lazy"`
- DO size images appropriately -- serve the correct dimensions
- DO tree-shake animation library imports: import only what you use
- DO preload critical fonts
- DO monitor bundle size with build output after every dependency change
- DO use dynamic imports for heavy below-fold components
- DO compress static assets (WebP/AVIF for images, WOFF2 for fonts)
- DON'T import entire libraries when only a few exports are needed
- DON'T add heavy dependencies without checking bundle impact
- DON'T use unoptimized PNGs/JPEGs when WebP/AVIF is available
- DON'T block the main thread with synchronous operations
