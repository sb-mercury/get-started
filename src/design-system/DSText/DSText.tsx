/**
 * Design System — Typography Component
 * Migrated from mercury-web/src/design-system/DSText/index.tsx
 *
 * Renders text content with standardised styles from the design system.
 * This is a thin wrapper that applies typography + colour classes and
 * forwards all remaining props to the underlying HTML element.
 */
import classnames from 'classnames'
import React from 'react'
import styles from './DSText.module.css'

// ---------------------------------------------------------------------------
// Text sizes
// ---------------------------------------------------------------------------

/**
 * All canonical text sizes in the design system, ordered
 * from largest (title-hero) to smallest (micro-demi).
 */
export type DSTextSize =
  | 'title-hero'
  | 'title-main'
  | 'title-secondary'
  | 'title-minor'
  | 'title-eyebrow'
  | 'body-large'
  | 'body-large-demi'
  | 'body-default'
  | 'body-default-demi'
  | 'body-secondary'
  | 'body-secondary-demi'
  | 'label'
  | 'label-demi'
  | 'tiny'
  | 'tiny-demi'
  | 'cent'
  | 'cent-demi'
  | 'micro'
  | 'micro-demi'

// ---------------------------------------------------------------------------
// Semantic colour names
// ---------------------------------------------------------------------------

/**
 * Semantic colour names that map directly to `--ds-*` custom properties.
 *
 * The component converts these to CSS classes defined in the module.
 * e.g. `"text-error"` → `styles['text-error']` → `color: var(--ds-text-error)`.
 */
export type DSTextColorName =
  | 'text-default'
  | 'text-secondary'
  | 'text-tertiary'
  | 'text-emphasized'
  | 'text-disabled'
  | 'text-placeholder'
  | 'text-focused'
  | 'text-title'
  | 'text-error'
  | 'text-destructive'
  | 'text-warning'
  | 'text-success'
  | 'text-link'
  | 'text-on-primary'
  | 'text-on-secondary'
  | 'text-on-inverted'
  | 'icon-default'
  | 'icon-primary'
  | 'icon-secondary'
  | 'icon-tertiary'
  | 'icon-emphasized'
  | 'icon-success'
  | 'icon-error'
  | 'icon-destructive'
  | 'icon-warning'

// ---------------------------------------------------------------------------
// Allowed HTML tags
// ---------------------------------------------------------------------------

export type DSTextTag =
  | 'p'
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4'
  | 'h5'
  | 'h6'
  | 'dt'
  | 'li'
  | 'ul'
  | 'label'
  | 'dl'
  | 'dd'
  | 'figcaption'
  | 'button'
  | 'header'
  | 'td'
  | 'code'
  | 'legend'
  | 'th'
  | 's'
  | 'blockquote'
  | 'pre'
  | 'mark'
  | 'ins'
  | 'del'
  | 'sup'
  | 'sub'
  | 'span'
  | 'div'

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------

export interface DSTextProps extends Omit<
  React.AllHTMLAttributes<HTMLElement>,
  'color' | 'size'
> {
  /**
   * The size of the text content. Omit (or pass `undefined`) to inherit
   * the size from the parent element.
   */
  size?: DSTextSize

  /**
   * Semantic colour name. Resolves to the matching `--ds-*` custom property.
   *
   * @default inherited from parent / `--ds-text-default`
   */
  color?: DSTextColorName

  /**
   * When `true`, adds an underline to the text.
   * @default false
   */
  underline?: boolean

  /**
   * When `true`, forces the text to demi weight (480).
   * @default false
   */
  bold?: boolean

  /**
   * When `true`, italicises the text.
   * @default false
   */
  italic?: boolean

  /**
   * When `true`, truncates overflowing text with an ellipsis.
   * @default false
   */
  ellipsis?: boolean

  /**
   * The HTML tag to render.
   * @default 'span'
   */
  tag?: DSTextTag

  children?: React.ReactNode
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

const DSText = React.forwardRef<HTMLElement, DSTextProps>(
  (
    {
      size,
      color,
      underline = false,
      bold = false,
      italic = false,
      ellipsis = false,
      className,
      tag = 'span',
      ...elementProps
    },
    ref,
  ) => {
    return React.createElement(tag, {
      ...elementProps,
      ref,
      className: classnames(
        size && styles[size],
        underline && styles.underline,
        bold && styles['force-demi'],
        italic && styles.italic,
        ellipsis && styles.ellipsis,
        color && styles[color],
        className,
      ),
    })
  },
)

DSText.displayName = 'DSText'

export default DSText
