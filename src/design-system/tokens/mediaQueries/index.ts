/**
 * Design System — Media Query Breakpoints
 *
 * "Desktop" — The largest device size. [1100px, +inf) wide.
 * "Tablet" — Larger than mobile but smaller than desktop. [768px, 1100px) wide.
 * "Mobile landscape" — Smaller than tablets, wider than the thinnest phones. [540px, 768px) wide.
 * "Mobile" — Smallest device size. (0, 540px) wide.
 *
 * (In practice, we only test down to 320px as the smallest supported width.)
 */
const mediaQueries = {
  'mobile-landscape-and-wider': '(min-width: 540px)',
  'tablet-and-wider': '(min-width: 768px)',
  'desktop-only': '(min-width: 1100px)',
  'large-desktop-and-wider': '(min-width: 1440px)',

  // The reasoning for .98: https://getbootstrap.com/docs/5.0/layout/breakpoints/#max-width
  'tablet-and-thinner': '(max-width: 1099.98px)',
  'mobile-landscape-and-thinner': '(max-width: 767.98px)',
  'mobile-only': '(max-width: 539.98px)',

  'template-fem-max-supported-desktop-width': '(min-width: 1728px)',
  'template-fem-desktop-and-thinner': '(max-width: 1599.98px)',
  'template-fem-tablet-and-thinner': '(max-width: 1023.98px)',
  'template-fem-mobile-only': '(max-width: 599.98px)',
} as const

export type TMediaQueryName = keyof typeof mediaQueries
export default mediaQueries
