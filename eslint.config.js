import js from '@eslint/js'
import stylisticPlugin from '@stylistic/eslint-plugin'
import eslintConfigPrettier from 'eslint-config-prettier'
import reactPlugin from 'eslint-plugin-react'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import {defineConfig, globalIgnores} from 'eslint/config'
import globals from 'globals'
import tseslint from 'typescript-eslint'
import noTailwindPatterns from './eslint-rules/no-tailwind-patterns.js'

const noTailwindPlugin = {
  meta: {
    name: 'no-tailwind',
    version: '1.0.0',
  },
  rules: {
    'no-tailwind-patterns': noTailwindPatterns,
  },
}

export default defineConfig([
  globalIgnores(['dist', 'src/icons']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    plugins: {
      'no-tailwind': noTailwindPlugin,
      '@stylistic': stylisticPlugin,
      react: reactPlugin,
    },
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    settings: {
      react: {
        version: 'detect',
      },
    },
    rules: {
      // Warn on Tailwind patterns during migration, can be changed to 'error' after migration complete
      'no-tailwind/no-tailwind-patterns': 'warn',

      'no-restricted-syntax': [
        'error',
        {
          selector:
            "ImportDeclaration[source.value='react'] > ImportNamespaceSpecifier",
          message:
            "Use `import React from 'react'` instead of `import * as React from 'react'`.",
        },
      ],

      curly: 'warn',
      eqeqeq: ['error', 'always', {null: 'ignore'}],
      'no-debugger': 'error',
      'no-duplicate-case': 'error',

      '@typescript-eslint/no-unused-vars': [
        'warn',
        {
          args: 'after-used',
          argsIgnorePattern: '^_',
          ignoreRestSiblings: true,
          destructuredArrayIgnorePattern: '^_',
          varsIgnorePattern: '^_',
        },
      ],
      '@typescript-eslint/consistent-type-imports': 'warn',

      '@stylistic/jsx-self-closing-comp': 'warn',
      '@stylistic/jsx-curly-brace-presence': ['warn', 'never'],

      'react/jsx-boolean-value': 'warn',
      'react/no-array-index-key': 'warn',
      'react-refresh/only-export-components': 'warn',

      // Downgraded for prototype — these fire on animation timers,
      // ref-based caches, and stable callback patterns that are
      // intentional in vibe-coded UI code.
      'react-hooks/set-state-in-effect': 'warn',
      'react-hooks/refs': 'warn',
    },
  },

  eslintConfigPrettier,
])
