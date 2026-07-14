---
category: seo
scope: [frontend]
applies-to: [react, html]
---

# SEO Testing Rules (TDD)

This document defines how to write SEO tests following TDD principles.

---

## TDD SEO Workflow

Follow **RED -> GREEN -> REFACTOR** for every SEO change:

1. **RED**: Write a failing test that exposes the SEO issue
2. **GREEN**: Implement the fix to make the test pass
3. **REFACTOR**: Clean up, verify no regressions

---

## Required SEO Tests

These tests MUST pass on every PR that touches pages:

| Test Category | Purpose | Example |
|--------------|---------|---------|
| Meta tags | Page has title, description, canonical | `FeaturePage.seo.test.tsx` |
| Accessibility | Headings, contrast, ARIA | `FeaturePage.a11y.test.tsx` |
| Performance | Lazy loading, bundle size | `routes.perf.test.ts` |
| Structured Data | JSON-LD schemas | `ArticleSchema.test.tsx` |

---

## Test Patterns

### 1. Test Meta Tags Exist

```typescript
// tests/seo/feature-page.seo.test.tsx
import { render } from '@testing-library/react';
// Note: Examples use react-helmet-async. Use your framework's native
// head/meta API if available (Next.js Head, Remix meta, Astro built-in).
import { HelmetProvider } from 'react-helmet-async';
import { FeaturePage } from '@app/pages/feature/FeaturePage';

describe('FeaturePage SEO', () => {
  const renderWithHelmet = (component: React.ReactNode) => {
    return render(
      <HelmetProvider>
        {component}
      </HelmetProvider>
    );
  };

  it('renders page title', async () => {
    renderWithHelmet(<FeaturePage />);
    // Wait for Helmet to update
    await waitFor(() => {
      expect(document.title).toContain('Feature');
    });
  });

  it('renders canonical URL with production domain', async () => {
    renderWithHelmet(<FeaturePage />);
    await waitFor(() => {
      const canonical = document.querySelector('link[rel="canonical"]');
      expect(canonical?.getAttribute('href')).toBe('https://example.com/feature');
    });
  });

  it('renders meta description', async () => {
    renderWithHelmet(<FeaturePage />);
    await waitFor(() => {
      const desc = document.querySelector('meta[name="description"]');
      expect(desc?.getAttribute('content')).toBeTruthy();
      expect(desc?.getAttribute('content')?.length).toBeGreaterThan(50);
    });
  });
});
```

### 2. Test Open Graph Tags

```typescript
describe('FeaturePage Open Graph', () => {
  it('renders og:title', async () => {
    renderWithHelmet(<FeaturePage />);
    await waitFor(() => {
      const ogTitle = document.querySelector('meta[property="og:title"]');
      expect(ogTitle?.getAttribute('content')).toContain('Feature');
    });
  });

  it('renders og:url with full URL', async () => {
    renderWithHelmet(<FeaturePage />);
    await waitFor(() => {
      const ogUrl = document.querySelector('meta[property="og:url"]');
      expect(ogUrl?.getAttribute('content')).toBe('https://example.com/feature');
    });
  });

  it('renders og:image with https URL', async () => {
    renderWithHelmet(<FeaturePage />);
    await waitFor(() => {
      const ogImage = document.querySelector('meta[property="og:image"]');
      expect(ogImage?.getAttribute('content')).toMatch(/^https:\/\//);
    });
  });
});
```

### 3. Test Canonical Correctness

```typescript
describe('Canonical URLs', () => {
  const PAGES_WITH_CANONICAL = [
    { path: '/feature', canonical: 'https://example.com/feature' },
    { path: '/assessment', canonical: 'https://example.com/assessment' },
    { path: '/about', canonical: 'https://example.com/about' },
  ];

  it.each(PAGES_WITH_CANONICAL)(
    'page $path has canonical $canonical',
    async ({ path, canonical }) => {
      // Navigate to page and verify canonical
      renderWithRouter(path);
      await waitFor(() => {
        const link = document.querySelector('link[rel="canonical"]');
        expect(link?.getAttribute('href')).toBe(canonical);
      });
    }
  );

  // Test that dev URLs are NOT used as canonical
  it('does NOT use dev domain as canonical', async () => {
    renderWithHelmet(<FeaturePage />);
    await waitFor(() => {
      const canonical = document.querySelector('link[rel="canonical"]');
      expect(canonical?.getAttribute('href')).not.toContain('dev.');
      expect(canonical?.getAttribute('href')).not.toContain('localhost');
    });
  });
});
```

---

## Accessibility Tests (A11y)

### Heading Order

```typescript
// tests/a11y/feature-page.a11y.test.tsx
describe('FeaturePage Accessibility', () => {
  it('headings follow sequential order', () => {
    const { container } = render(<FeaturePage />);

    const headings = Array.from(
      container.querySelectorAll('h1, h2, h3, h4, h5, h6')
    );

    let lastLevel = 0;
    headings.forEach((heading, index) => {
      const level = parseInt(heading.tagName[1]);
      // Each heading should be at most 1 level deeper than previous
      expect(level).toBeLessThanOrEqual(lastLevel + 1);
      lastLevel = level;
    });
  });

  it('has exactly one h1', () => {
    const { container } = render(<FeaturePage />);
    const h1s = container.querySelectorAll('h1');
    expect(h1s.length).toBe(1);
  });
});
```

### Color Contrast

```typescript
import { axe, toHaveNoViolations } from 'jest-axe';

expect.extend(toHaveNoViolations);

describe('FeaturePage Color Contrast', () => {
  it('passes axe contrast checks', async () => {
    const { container } = render(<FeaturePage />);
    const results = await axe(container, {
      rules: {
        'color-contrast': { enabled: true }
      }
    });
    expect(results).toHaveNoViolations();
  });
});
```

---

## Performance Tests

### Lazy Loading Verification

```typescript
// tests/performance/routes.perf.test.ts
import { readFileSync, readdirSync } from 'fs';
import { join } from 'path';

describe('Route Lazy Loading', () => {
  const routesContent = readFileSync(
    'src/routes/index.tsx',
    'utf-8'
  );

  const MUST_BE_LAZY = [
    'AssessmentPage',
    'TierAssessment',
    'SmartAuthPage',
    'ResultsPage',
  ];

  it.each(MUST_BE_LAZY)(
    '%s should be lazy loaded',
    (component) => {
      // Check for eager import
      const eagerPattern = new RegExp(
        `import.*${component}.*from`,
        'i'
      );
      const lazyPattern = new RegExp(
        `React\\.lazy.*${component}`,
        'i'
      );

      const hasEagerImport = eagerPattern.test(routesContent);
      const hasLazyImport = lazyPattern.test(routesContent);

      expect(hasEagerImport).toBe(false);
      expect(hasLazyImport).toBe(true);
    }
  );
});
```

### Bundle Size Monitoring

```typescript
describe('Bundle Size', () => {
  it('main bundle is under 200 KiB', async () => {
    const distDir = join(__dirname, '../../dist/assets');
    const files = readdirSync(distDir);
    const mainBundle = files.find(f =>
      f.startsWith('index-') && f.endsWith('.js')
    );

    if (mainBundle) {
      const stats = statSync(join(distDir, mainBundle));
      const sizeKiB = stats.size / 1024;
      expect(sizeKiB).toBeLessThan(200);
    }
  });
});
```

---

## Structured Data Tests

```typescript
// tests/seo/structured-data.test.tsx
import { getJsonLdScript, parseJsonLd } from '@app/components/seo/__tests__/helpers';

describe('ArticleSchema', () => {
  it('renders valid JSON-LD', () => {
    render(
      <ArticleSchema
        headline="Test Article"
        datePublished="2025-01-01T00:00:00Z"
        author={{ name: "Jane Doe" }}
      />
    );

    const script = getJsonLdScript();
    const data = parseJsonLd(script!);

    expect(data?.['@context']).toBe('https://schema.org');
    expect(data?.['@type']).toBe('Article');
    expect(data?.headline).toBe('Test Article');
  });

  it('includes required fields', () => {
    render(<ArticleSchema {...requiredProps} />);

    const data = parseJsonLd(getJsonLdScript()!);

    // Required fields must be present
    expect(data?.headline).toBeTruthy();
    expect(data?.datePublished).toBeTruthy();
    expect(data?.author).toBeTruthy();
  });
});
```

---

## Test Utilities

### SEO Test Helpers

```typescript
// tests/testUtils/seo-helpers.ts
export function getMetaContent(name: string): string | null {
  const meta = document.querySelector(`meta[name="${name}"]`);
  return meta?.getAttribute('content') || null;
}

export function getOGContent(property: string): string | null {
  const meta = document.querySelector(`meta[property="${property}"]`);
  return meta?.getAttribute('content') || null;
}

export function getCanonicalUrl(): string | null {
  const link = document.querySelector('link[rel="canonical"]');
  return link?.getAttribute('href') || null;
}

export function getJsonLdData(): unknown {
  const script = document.querySelector('script[type="application/ld+json"]');
  if (!script?.textContent) return null;
  return JSON.parse(script.textContent);
}
```

### Helmet Provider Wrapper

> **Note:** Adapt this wrapper for your framework's head/meta API if not using react-helmet-async.

```typescript
// tests/testUtils/seo-wrapper.tsx
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';

export function renderWithSEO(
  ui: React.ReactElement,
  { route = '/' } = {}
) {
  return render(
    <HelmetProvider>
      <MemoryRouter initialEntries={[route]}>
        {ui}
      </MemoryRouter>
    </HelmetProvider>
  );
}
```

---

## Running SEO Tests

```bash
# All SEO tests
bun run test:unit --grep "seo|SEO"

# Specific page SEO
bun run test:unit tests/seo/feature-page.seo.test.tsx

# Accessibility tests
bun run test:unit tests/a11y/

# Performance tests
bun run test:unit tests/performance/
```

---

## Checklist

Before merging any page changes:

- [ ] Page has SEO test file
- [ ] Title test passes
- [ ] Description test passes
- [ ] Canonical test passes
- [ ] OG tags test passes
- [ ] Heading order test passes
- [ ] Axe accessibility test passes

---

## References

- Jest-axe: https://github.com/nickcolley/jest-axe
