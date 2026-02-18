export default {
  ignorePath: './.prettierignore',
  ignoreFiles: ['src/icons/fontawesome-pro/**'],
  rules: {
    'custom-property-no-missing-var-function': true,
    'function-disallowed-list': [
      ['color-mod'],
      {
        message: 'The color-mod() function is deprecated. Use color-mix() instead.',
      },
    ],
    'property-no-unknown': [true, {ignoreProperties: ['composes']}],
    'declaration-property-value-no-unknown': true,
    'selector-nested-pattern': [
      '^&',
      {
        message: 'Expected nested selector to begin with the `&` selector.',
      },
    ],
  },
}
