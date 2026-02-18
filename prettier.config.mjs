export default {
  semi: false,
  singleQuote: true,
  printWidth: 85,
  bracketSameLine: false,
  bracketSpacing: false,
  endOfLine: 'lf',
  arrowParens: 'avoid',
  experimentalTernaries: false,

  // Sort imports with prettier. This goes against prettier's rationale as it
  // can change behavior, but eslint import-x/order is too slow to use in daily
  // work.
  plugins: ['@ianvs/prettier-plugin-sort-imports'],
  // This plugin's options
  importOrder: [
    '<BUILTIN_MODULES>',
    '<THIRD_PARTY_MODULES>',
    '^~',
    // Everything but index file and CSS
    '^(?!(\.)(/index)?$)(?!.*[.]css$)[./].*$',
    // The current index file
    '^(\.)(/index)?$',
    // CSS at the bottom
    '.css$',
  ],
  // Artificially set to 4 to enforce separate type and value imports
  importOrderTypeScriptVersion: '4.0.0',
  overrides: [
    {
      files: '**/*.mdx?',
      options: {
        // Markdown files can be processed by prettier, but can't be processed by
        // prettier-plugin-sort-imports
        importOrder: [],
      },
    },
  ],
}
