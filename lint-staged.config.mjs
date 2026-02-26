const prettierCommand = 'yarn prettier --write --cache'

export default {
  // Format and lint staged TS files
  '**/*.{ts,tsx}': [
    'yarn eslint --fix --no-warn-ignored',
    prettierCommand,
    // Typecheck the whole project (tsc doesn't support individual files)
    () => 'yarn typecheck',
  ],
  // Format and lint staged CSS files.
  // Run linting and formatting synchronously to avoid file write collisions.
  'src/**/*.css': ['yarn stylelint --fix', prettierCommand],
  // Format all additional staged files (md/mdx excluded — prettier mangles
  // CSS code blocks and adds noisy table/whitespace reformatting)
  '**/*.{css,js,json,jsx,mjs,ts,tsx}': [prettierCommand],
}
