---
category: seo
scope: [frontend]
applies-to: [react, html]
---

# SEO Meta Tags Rules

This document defines best practices for implementing meta tags, canonical URLs, and Open Graph tags.

---

## Required Meta Tags for Every Page

Every page MUST have these meta tags implemented via React Helmet:

| Tag | Purpose | Example |
|-----|---------|---------|
| `<title>` | Page title (50-60 chars) | `Feature Name - App Name` |
| `<meta name="description">` | Page description (150-160 chars) | Unique per page |
| `<link rel="canonical">` | Canonical URL | `https://example.com/page` |
| `<meta name="robots">` | Indexing directive | `index, follow` |

---

## Implementation Pattern

### Using React Helmet (Required)

```tsx
import { Helmet } from 'react-helmet-async';

export function FeaturePage() {
  return (
    <>
      <Helmet>
        <title>Feature Name - App Name</title>
        <meta name="description" content="Discover the key features of our application..." />
        <link rel="canonical" href="https://example.com/feature" />

        {/* Open Graph */}
        <meta property="og:title" content="Feature Name - App Name" />
        <meta property="og:description" content="Discover the key features of our application..." />
        <meta property="og:url" content="https://example.com/feature" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://example.com/og-image-feature.jpg" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Feature Name - App Name" />
        <meta name="twitter:description" content="Discover the key features of our application..." />
      </Helmet>

      <PageContent />
    </>
  );
}
```

---

## Do's and Don'ts

### Title Tags

```tsx
// GOOD - Unique, descriptive, includes brand
<title>Feature - Category | App Name</title>

// GOOD - Keep under 60 characters
<title>Assessment Results | App Name</title>

// BAD - Too long (will be truncated)
<title>App Name - An extremely long title that describes everything about the page in great detail</title>

// BAD - Generic, not unique per page
<title>App Name</title>

// BAD - Missing brand name
<title>Feature</title>
```

### Canonical URLs

```tsx
// GOOD - Full absolute URL
<link rel="canonical" href="https://example.com/feature" />

// GOOD - Use production URL even in development
const baseUrl = 'https://example.com';
<link rel="canonical" href={`${baseUrl}${pathname}`} />

// BAD - Relative URL
<link rel="canonical" href="/feature" />

// BAD - Missing canonical entirely
// (page will be indexed with query params, causing duplicates)

// BAD - Wrong domain
<link rel="canonical" href="https://dev.example.com/feature" />
```

### Meta Descriptions

```tsx
// GOOD - Unique, compelling, 150-160 chars
<meta name="description" content="Discover deeper understanding of your goals through our assessment tool. Learn to communicate effectively and build harmony." />

// BAD - Too short (under 70 chars)
<meta name="description" content="An assessment test." />

// BAD - Too long (over 160 chars, will be truncated)
<meta name="description" content="..." /> // 200+ chars

// BAD - Duplicate across pages
// (each page MUST have unique description)

// BAD - Keyword stuffing
<meta name="description" content="test assessment tool assessment test feature assessment results" />
```

---

## Open Graph Tags (Required for Social Sharing)

### Minimum Required OG Tags

```tsx
<meta property="og:title" content="Page Title" />
<meta property="og:description" content="Page description" />
<meta property="og:url" content="https://example.com/page" />
<meta property="og:type" content="website" />
<meta property="og:image" content="https://example.com/og-image.jpg" />
```

### Image Requirements

| Property | Value |
|----------|-------|
| Size | 1200x630 pixels (Facebook/LinkedIn) |
| Format | JPEG or PNG |
| File size | Under 8MB |
| HTTPS | Required |

---

## Reusable SEO Component Pattern

Create a reusable component for consistent SEO implementation:

```tsx
// src/components/seo/PageSEO.tsx
interface PageSEOProps {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: 'website' | 'article' | 'product';
}

export function PageSEO({
  title,
  description,
  path,
  image = '/og-default.jpg',
  type = 'website',
}: PageSEOProps) {
  const baseUrl = 'https://example.com';
  const fullUrl = `${baseUrl}${path}`;
  const fullTitle = `${title} | App Name`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={fullUrl} />

      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:type" content={type} />
      <meta property="og:image" content={`${baseUrl}${image}`} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
    </Helmet>
  );
}

// Usage
export function FeaturePage() {
  return (
    <>
      <PageSEO
        title="Feature"
        description="Discover the key features of our application."
        path="/feature"
        image="/og-feature.jpg"
      />
      <PageContent />
    </>
  );
}
```

---

## Checklist for Every Page

- [ ] Title is unique and under 60 characters
- [ ] Description is unique and 150-160 characters
- [ ] Canonical URL uses production domain
- [ ] OG:title, og:description, og:url, og:image are present
- [ ] Twitter card tags are present
- [ ] No duplicate meta tags (check with React DevTools)

---

## Testing SEO Tags

```typescript
// tests/seo/page-meta.test.tsx
describe('FeaturePage SEO', () => {
  it('renders correct title', () => {
    render(<FeaturePage />);
    expect(document.title).toBe('Feature | App Name');
  });

  it('renders canonical URL', () => {
    render(<FeaturePage />);
    const canonical = document.querySelector('link[rel="canonical"]');
    expect(canonical?.getAttribute('href')).toBe('https://example.com/feature');
  });

  it('renders og:image with full URL', () => {
    render(<FeaturePage />);
    const ogImage = document.querySelector('meta[property="og:image"]');
    expect(ogImage?.getAttribute('content')).toMatch(/^https:\/\/example\.com/);
  });
});
```

---

## References

- SEO component directory: `src/components/seo/`
- SEO test utilities: `src/components/seo/__tests__/`
