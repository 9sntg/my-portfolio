---
category: seo
scope: [frontend]
priority: recommended
applies-to: [react, html, nextjs]
tags: [seo, schema-org, json-ld, structured-data]
---

# JSON-LD Structured Data

Provide machine-readable structured data for search engines using JSON-LD.

## Guidelines

### Required Schemas

| Schema | Location | Purpose |
|--------|----------|---------|
| **Person** | `app/layout.tsx` | Identifies the site owner |
| **WebSite** | `app/layout.tsx` | Describes the website |
| **BreadcrumbList** | Per-page | Navigation trail for search results |

### Rules

- DO place JSON-LD in `<script type="application/ld+json">` within layout.tsx or page.tsx
- DO include `sameAs` array in Person schema with social profile URLs
- DO validate all schemas with Google Rich Results Test before deploying
- DO create a `BreadcrumbList` for every page beyond the homepage
- DON'T use JavaScript to dynamically inject JSON-LD on the client -- it must be in the server-rendered HTML
- DON'T duplicate schemas across nested layouts (root layout has Person + WebSite; pages add BreadcrumbList)

## Implementation

```tsx
// app/layout.tsx -- Person and WebSite schemas
export default function RootLayout({ children }: { children: React.ReactNode }) {
  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Your Name',
    jobTitle: 'Web Developer',
    url: 'https://example.com',
    sameAs: [
      'https://github.com/yourname',
      'https://linkedin.com/in/yourname',
    ],
  };

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Your Name',
    url: 'https://example.com',
    description: 'Portfolio of a web developer',
    inLanguage: 'en',
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
```

```tsx
// lib/json-ld.ts -- helper for breadcrumbs
interface BreadcrumbItem {
  name: string;
  url: string;
}

export function createBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
```

```tsx
// app/(marketing)/projects/page.tsx
import { createBreadcrumbSchema } from '@/lib/json-ld';

const breadcrumbs = createBreadcrumbSchema([
  { name: 'Home', url: 'https://example.com' },
  { name: 'Projects', url: 'https://example.com/projects' },
]);

export default function ProjectsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />
      <main>{/* page content */}</main>
    </>
  );
}
```

```tsx
// app/(marketing)/projects/[slug]/page.tsx
import { createBreadcrumbSchema } from '@/lib/json-ld';
import { getCaseStudyBySlug } from '@/lib/case-studies';

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  const breadcrumbs = createBreadcrumbSchema([
    { name: 'Home', url: 'https://example.com' },
    { name: 'Projects', url: 'https://example.com/projects' },
    { name: study?.title ?? slug, url: `https://example.com/projects/${slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />
      <main>{/* case study content */}</main>
    </>
  );
}
```

```tsx
// app/(marketing)/contact/page.tsx
import { createBreadcrumbSchema } from '@/lib/json-ld';

const breadcrumbs = createBreadcrumbSchema([
  { name: 'Home', url: 'https://example.com' },
  { name: 'Contact', url: 'https://example.com/contact' },
]);

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />
      <main>{/* contact content */}</main>
    </>
  );
}
```

## Examples

### Correct

```json
{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Your Name",
  "jobTitle": "Web Developer",
  "url": "https://example.com"
}
```

```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://example.com" },
    { "@type": "ListItem", "position": 2, "name": "Projects", "item": "https://example.com/projects" }
  ]
}
```

### Incorrect

```tsx
// Client-side injection -- search engines may not execute JS
'use client';
useEffect(() => {
  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.text = JSON.stringify(schema);
  document.head.appendChild(script);
}, []);

// Duplicate Person schema in both layout.tsx and page.tsx
```
