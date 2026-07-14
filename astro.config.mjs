// astro.config.mjs — Astro 5, static output for Cloudflare Pages.
// Spec: specs/001-scaffold-and-walls.md (FR-1). Plan: plans/001-astro-ssg-rebuild.
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

// TODO(wave-6): replace with the real production domain before cutover.
const SITE = 'https://my-portfolio.pages.dev';

export default defineConfig({
  site: SITE,
  // Every route is prerendered to HTML at build time. This is the fix for the
  // SPA's empty <div id="root"> — the defect that motivated the rebuild.
  output: 'static',
  integrations: [react(), sitemap()],
  build: { format: 'directory' },
});
