---
category: seo
scope: [frontend]
applies-to: [react, html]
---

# SEO Performance Rules

This document defines best practices for Core Web Vitals and page performance that impact SEO.

---

## Core Web Vitals Targets

These are Google's ranking factors. All pages MUST meet these thresholds:

| Metric | Target | Warning | Poor |
|--------|--------|---------|------|
| **LCP** (Largest Contentful Paint) | < 2.5s | 2.5-4.0s | > 4.0s |
| **FID** (First Input Delay) | < 100ms | 100-300ms | > 300ms |
| **CLS** (Cumulative Layout Shift) | < 0.1 | 0.1-0.25 | > 0.25 |
| **FCP** (First Contentful Paint) | < 1.8s | 1.8-3.0s | > 3.0s |
| **TBT** (Total Blocking Time) | < 200ms | 200-600ms | > 600ms |

---

## Lazy Loading (Critical for LCP)

### Route-Level Lazy Loading

All routes except critical landing pages MUST be lazy loaded:

```typescript
// GOOD - Lazy loaded route
const FeaturePage = React.lazy(() => import("@app/pages/feature/FeaturePage"));

// Use with Suspense wrapper
<Route
  path="feature"
  element={
    <Suspense fallback={<PageSkeleton />}>
      <FeaturePage />
    </Suspense>
  }
/>

// BAD - Eagerly imported route (bloats main bundle)
import { FeaturePage } from "@app/pages/feature/FeaturePage";
```

### Component-Level Lazy Loading

Heavy components that aren't above-the-fold MUST be lazy loaded:

```typescript
// GOOD - Lazy load heavy below-fold sections
const HeavyChartSection = React.lazy(() =>
  import("./sections/HeavyChartSection")
);

export function ResultsPage() {
  return (
    <>
      <HeroSection /> {/* Eager - above fold */}
      <SummarySection /> {/* Eager - above fold */}

      <Suspense fallback={<SectionSkeleton />}>
        <HeavyChartSection /> {/* Lazy - below fold */}
      </Suspense>
    </>
  );
}

// BAD - All sections eagerly imported
import { HeavyChartSection } from "./sections/HeavyChartSection";
```

### Named Export Lazy Loading

When the export is not default:

```typescript
// GOOD - Handle named exports
const TierAssessment = React.lazy(() =>
  import("@app/components/tests/TierAssessment").then(m => ({
    default: m.TierAssessment
  }))
);

// BAD - This won't work with named exports
const TierAssessment = React.lazy(() =>
  import("@app/components/tests/TierAssessment")
);
```

---

## Bundle Optimization

### What to Lazy Load

| Component Type | Lazy? | Reason |
|---------------|-------|--------|
| Test engine components | Yes | Only needed on /test/* routes |
| Admin components | Yes | Only needed for admins |
| Heavy visualizations | Yes | Below fold, can wait |
| Error boundaries | No | Must be sync for catch |
| Auth components | Yes | Only on auth routes |
| Core layout | No | Needed immediately |

### Route Chunks Strategy

```typescript
// vite.config.ts - manualChunks example
manualChunks(id) {
  // Core React - load first
  if (id.includes('node_modules/react')) return 'vendor-react';

  // Route-specific chunks
  if (id.includes('/pages/tests/')) return 'chunk-tests';
  if (id.includes('/pages/assessment/')) return 'chunk-assessment';
  if (id.includes('/pages/admin/')) return 'chunk-admin';
}
```

---

## Image Optimization (LCP Impact)

### Image Loading Strategy

```tsx
// GOOD - Above fold images load eagerly with priority
<img
  src="/hero-image.webp"
  alt="Hero"
  loading="eager"
  fetchPriority="high"
  width={1200}
  height={630}
/>

// GOOD - Below fold images lazy load
<img
  src="/section-image.webp"
  alt="Section"
  loading="lazy"
  width={600}
  height={400}
/>

// BAD - No dimensions (causes CLS)
<img src="/image.jpg" alt="Image" />

// BAD - Above fold image lazy loaded (delays LCP)
<img src="/hero.jpg" loading="lazy" />
```

### Image Format Priority

1. **AVIF** - Best compression (where supported)
2. **WebP** - Good compression, wide support
3. **JPEG** - Fallback for older browsers

---

## Font Loading (FCP Impact)

```html
<!-- GOOD - Preload critical fonts -->
<link
  rel="preload"
  href="/fonts/inter-var.woff2"
  as="font"
  type="font/woff2"
  crossorigin
/>

<!-- GOOD - Font display swap prevents invisible text -->
<style>
  @font-face {
    font-family: 'Inter';
    font-display: swap;
    src: url('/fonts/inter-var.woff2') format('woff2');
  }
</style>

<!-- BAD - Too many font weights (each is a request) -->
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@100;200;300;400;500;600;700;800;900" />
```

---

## Reduce Unused JavaScript

### Identify Waste

Run Lighthouse or use Chrome DevTools Coverage to identify unused JS:

```bash
# Run Lighthouse
npx lighthouse https://example.com/feature --output json

# Check "unused-javascript" audit
```

### Common Fixes

| Issue | Fix |
|-------|-----|
| Large main bundle | Lazy load routes |
| Unused vendor code | Check tree-shaking |
| Dead code | Remove or tree-shake |
| Test components in prod | Lazy load test routes |

---

## Suspense Fallbacks

Always provide meaningful fallbacks:

```tsx
// GOOD - Skeleton matches layout
<Suspense fallback={<PageSkeleton />}>
  <LazyPage />
</Suspense>

// GOOD - Section-specific skeleton
<Suspense fallback={<ChartSkeleton height={400} />}>
  <LazyChart />
</Suspense>

// BAD - Empty fallback (bad UX)
<Suspense fallback={null}>
  <LazyPage />
</Suspense>

// BAD - Full-page spinner for small component
<Suspense fallback={<FullPageSpinner />}>
  <SmallLazyComponent />
</Suspense>
```

---

## Performance Checklist

### Before PR

- [ ] Run linting
- [ ] Run Lighthouse locally on changed pages
- [ ] Verify LCP < 2.5s
- [ ] Verify no new eager imports in routes
- [ ] Check bundle size didn't increase significantly

### Route Changes

- [ ] New route is lazy loaded
- [ ] Route has proper Suspense boundary
- [ ] Skeleton/fallback matches page layout
- [ ] Heavy components below fold are lazy

### Image Changes

- [ ] Above-fold images have `loading="eager"`
- [ ] Below-fold images have `loading="lazy"`
- [ ] All images have width/height
- [ ] Images use WebP/AVIF format

---

## Monitoring

### Lighthouse CI

```bash
# Run Lighthouse on CI
npx lighthouse https://example.com/feature \
  --output json \
  --output-path lighthouse-report.json

# Check scores
node -e "
const r = require('./lighthouse-report.json');
console.log('LCP:', r.audits['largest-contentful-paint'].displayValue);
console.log('Performance:', r.categories.performance.score * 100);
"
```

### Performance Budget

| Metric | Budget |
|--------|--------|
| Main JS bundle | < 200 KiB |
| Total JS | < 500 KiB |
| LCP | < 2.5s |
| FCP | < 1.8s |

---

## References

- Core Web Vitals: https://web.dev/vitals/
