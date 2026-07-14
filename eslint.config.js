// eslint.config.js — the lint wall. Spec: specs/001-scaffold-and-walls.md (FR-4).
//
// The old config had neither jsx-a11y nor an Astro parser, and CI never ran it — which is
// why the SPA shipped clickable <div>s that no keyboard can reach. a11y rules are `error`
// here, not `warn`: a warning that fails nothing is a suggestion, and this is meant to be a wall.
import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import astro from 'eslint-plugin-astro';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import reactHooks from 'eslint-plugin-react-hooks';

export default [
  { ignores: ['dist/**', 'legacy-spa/**', 'node_modules/**', '.astro/**'] },

  js.configs.recommended,
  ...tseslint.configs.recommended,
  ...astro.configs.recommended,

  // React islands (.tsx)
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: { ...globals.browser },
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    plugins: {
      'jsx-a11y': jsxA11y,
      'react-hooks': reactHooks,
    },
    rules: {
      ...jsxA11y.configs.recommended.rules,
      ...reactHooks.configs.recommended.rules,
      '@typescript-eslint/no-unused-vars': [
        'error',
        // ignoreRestSiblings allows the omit-by-destructure idiom: `const { id, ...rest } = entry`
        { varsIgnorePattern: '^[A-Z_]', ignoreRestSiblings: true },
      ],

      // The specific defects the old SPA shipped. Errors, not warnings.
      'jsx-a11y/click-events-have-key-events': 'error',
      'jsx-a11y/no-static-element-interactions': 'error',
      'jsx-a11y/no-noninteractive-element-interactions': 'error',
      'jsx-a11y/alt-text': 'error',
      'jsx-a11y/aria-role': 'error',
      'jsx-a11y/no-autofocus': 'error',
    },
  },

  // Astro components — a11y rules apply to markup too
  {
    files: ['**/*.astro'],
    rules: {
      'astro/no-set-html-directive': 'error',
    },
  },

  // Node-side scripts and configs
  {
    files: ['scripts/**/*.{js,mjs}', '*.config.{js,mjs,ts}'],
    languageOptions: { globals: { ...globals.node } },
    rules: {
      // typescript-eslint's recommended config applies its own no-unused-vars to every file,
      // so the override has to name that rule, not the base one.
      '@typescript-eslint/no-unused-vars': [
        'error',
        { varsIgnorePattern: '^[A-Z_]', ignoreRestSiblings: true },
      ],
    },
  },

  // Tests
  {
    files: ['tests/**/*.{ts,tsx}', 'src/**/*.test.{ts,tsx}'],
    languageOptions: { globals: { ...globals.node } },
  },
];
