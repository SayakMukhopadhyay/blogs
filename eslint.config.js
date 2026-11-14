import { defineConfig, globalIgnores } from 'eslint/config';
import eslintConfigPrettier from 'eslint-config-prettier/flat';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTypeScript from 'eslint-config-next/typescript';
import globals from 'globals';

export default defineConfig(
  globalIgnores([
    'apps/sample-blog/**',
    '**/.astro/**',
    '**/.next/**',
    '**/.source/**',
    '**/dist/**',
    '**/out/**',
    '**/node_modules/**',
    '**/next-env.d.ts',
  ]),
  nextVitals,
  nextTypeScript,
  {
    files: ['**/*.{js,mjs,ts,tsx}'],
    languageOptions: {
      globals: { ...globals.node, ...globals.browser },
    },
    settings: {
      next: { rootDir: ['apps/*/'] },
    },
  },
  eslintConfigPrettier,
);
