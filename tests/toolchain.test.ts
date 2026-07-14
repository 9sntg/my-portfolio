// Smoke test: proves the test wall itself runs (spec 001, AC-3).
// Not a product test — waves 2+ add those.
import { describe, it, expect } from 'vitest';

describe('toolchain', () => {
  it('runs TypeScript under vitest', () => {
    const version: string = 'astro-5';
    expect(version).toBe('astro-5');
  });

  it('has a DOM (jsdom) available for component tests', () => {
    document.body.innerHTML = '<main id="root">hello</main>';
    expect(document.querySelector('#root')?.textContent).toBe('hello');
  });
});
