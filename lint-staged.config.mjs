const prettierCommand = 'npx prettier --write --cache'

export default {
  // Format and lint staged TS files
  '**/*.{ts,tsx}': ['npx eslint --fix --no-warn-ignored', prettierCommand],
  // Format and lint staged CSS files.
  // Run linting and formatting synchronously to avoid file write collisions.
  'src/**/*.css': ['npx stylelint --fix', prettierCommand],
  // Format all additional staged files (excludes md/mdx — prettier mangles
  // markdown tables, code blocks inside fences, and injects noisy whitespace)
  '**/*.{css,js,json,jsx,mjs,ts,tsx}': [prettierCommand],
}
