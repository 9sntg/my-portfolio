// Walls for the design constitution (spec 003). Each test enforces one rule.
// A constitution nobody enforces is a preference.
//
// The rules come from three references that independently agree — bunch.agency,
// stefanvitasovic.dev, ngan-nguyen.com: an off-white canvas, ONE grotesque at a non-bold
// weight, tight tracking, ZERO texture, and exactly ONE blue accent used as a fill.
import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const tokens = readFileSync('src/styles/tokens.css', 'utf8');

/** WCAG 2.x relative luminance + contrast ratio. */
const luminance = (hex: string): number => {
  const n = hex.replace('#', '');
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(n.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
};

const contrast = (a: string, b: string): number => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi! + 0.05) / (lo! + 0.05);
};

const token = (name: string): string => {
  const m = tokens.match(new RegExp(`--${name}:\\s*(#[0-9a-fA-F]{3,8})`));
  if (!m) throw new Error(`token --${name} not found in tokens.css`);
  return m[1]!;
};

/** Every source file except tokens.css (the one file allowed to hold a hex). */
const sources = (): { path: string; body: string }[] => {
  const out: { path: string; body: string }[] = [];
  const walk = (dir: string) => {
    for (const e of readdirSync(dir, { withFileTypes: true })) {
      const p = join(dir, e.name);
      if (e.isDirectory()) walk(p);
      else if (/\.(astro|tsx?|css)$/.test(e.name) && !p.endsWith('tokens.css')) {
        out.push({ path: p, body: readFileSync(p, 'utf8') });
      }
    }
  };
  walk('src');
  return out;
};

describe('Contrast: the canvas carries text at AAA', () => {
  it('ink on the off-white canvas', () => {
    expect(contrast(token('ink'), token('bg'))).toBeGreaterThanOrEqual(12);
  });

  it('secondary ink still clears AA', () => {
    expect(contrast(token('ink-2'), token('bg'))).toBeGreaterThanOrEqual(4.5);
  });

  it('the ONE accent is legal as large display type on the canvas', () => {
    expect(contrast(token('blue'), token('bg'))).toBeGreaterThanOrEqual(4.5);
  });

  it('white on the accent fill clears AA — the accent is a FILL first', () => {
    expect(contrast(token('card'), token('blue'))).toBeGreaterThanOrEqual(4.5);
  });

  it('the hairline is NOT a text color — it may fail, and must never be used as one', () => {
    expect(contrast(token('hair'), token('bg'))).toBeLessThan(3);
  });
});

describe('Rule: tokens.css is the only file allowed to hold a hex value', () => {
  it('no hardcoded hex anywhere else in src/', () => {
    const offenders = sources()
      .filter((f) => /#[0-9a-fA-F]{3,8}\b/.test(f.body.replace(/url\("data:[^"]*"\)/g, '')))
      .map((f) => f.path);
    expect(offenders, `hardcoded hex in: ${offenders.join(', ')}`).toEqual([]);
  });
});

describe('Rule: ONE typeface. No mono, no serif, no second family.', () => {
  it('no monospace anywhere', () => {
    const offenders = sources()
      .filter((f) => /monospace|Geist Mono|--mono\b/.test(f.body))
      .map((f) => f.path);
    expect(offenders, `mono found in: ${offenders.join(', ')}`).toEqual([]);
  });
});

describe('Rule: ZERO texture. All three references have none.', () => {
  it('no grain, noise, vignette, or blend modes', () => {
    const offenders = sources()
      .filter((f) => /\bgrain\b|feTurbulence|vignette|mix-blend-mode/.test(f.body))
      .map((f) => f.path);
    expect(offenders, `texture found in: ${offenders.join(', ')}`).toEqual([]);
  });
});

describe('Rule: hierarchy is SCALE, not weight. Nothing is bold.', () => {
  it('no font-weight above 500 outside tokens.css', () => {
    const offenders = sources()
      .filter((f) => /font-weight:\s*(600|700|800|900|bold)/.test(f.body))
      .map((f) => f.path);
    expect(offenders, `bold weight in: ${offenders.join(', ')}`).toEqual([]);
  });
});

describe('Rule: one easing curve, site-wide', () => {
  it('no raw cubic-bezier outside tokens.css', () => {
    const offenders = sources()
      .filter((f) => /cubic-bezier\(/.test(f.body))
      .map((f) => f.path);
    expect(offenders, `raw easing in: ${offenders.join(', ')} — use var(--ease)`).toEqual([]);
  });
});
