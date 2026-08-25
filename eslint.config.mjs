import eslint from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';
import eslintConfigPrettier from 'eslint-config-prettier/flat';
import eslintPluginAstro from 'eslint-plugin-astro';
import globals from 'globals';
import typescriptEslint from 'typescript-eslint';

export default defineConfig(
  globalIgnores(['**/.astro/**', '**/dist/**', '**/node_modules/**']),
  eslint.configs.recommended,
  typescriptEslint.configs.recommended,
  eslintPluginAstro.configs['flat/recommended'],
  {
    files: ['**/*.{js,mjs,ts}'],
    languageOptions: {
      globals: globals.node,
    },
  },
  eslintConfigPrettier,
);
