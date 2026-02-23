/**
 * Design System — Link Component
 * Migrated from mercury-web/src/design-system/DSLink/index.tsx
 *
 * Uses react-router-dom Link for internal navigation (via `to` prop).
 * Falls back to plain <a> when only `href` is provided (external links).
 * Removes analytics, lazy route preloading, and color token imports.
 */
import type {IconDefinition} from '@fortawesome/fontawesome-svg-core'
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import classnames from 'classnames'
import React from 'react'
import {Link} from 'react-router-dom'
import styles from './DSLink.module.css'

export type TLinkUnderline = 'never' | 'always' | 'onHover' | boolean

export type TDSLinkVariant = 'primary' | 'secondary' | 'custom'

type TDSLinkSize = 'default' | 'small' | 'inherit'

export interface DSLinkProps extends Omit<
  React.AnchorHTMLAttributes<HTMLAnchorElement>,
  'color'
> {
  icon?: {
    definition: IconDefinition
    position: 'left' | 'right'
  }

  /** react-router destination for internal navigation. */
  to?: string

  variant?: TDSLinkVariant
  size?: TDSLinkSize

  underline?: TLinkUnderline

  /** When true, opens the link in a new tab. */
  newTab?: boolean

  /**
   * When true, adds a .hover class that applies hover styles.
   * Used when a parent element (e.g. table row) is hovered.
   *
   * @default false
   */
  hover?: boolean

  /** Wrapper className (on the outer span/div). */
  wrapperClassName?: string

  /** If true, uses a div wrapper instead of span. */
  div?: boolean
}

const DSLink = React.forwardRef<HTMLAnchorElement, DSLinkProps>(
  (
    {
      className,
      wrapperClassName,
      icon,
      to,
      variant = 'custom',
      size = 'inherit',
      underline = 'onHover',
      newTab = false,
      target,
      div = false,
      hover = false,
      children,
      rel,
      ...anchorProps
    },
    ref,
  ) => {
    const usesFigmaVariant = variant !== 'custom'

    const linkContent = (
      <>
        {icon?.position === 'left' && (
          <FontAwesomeIcon icon={icon.definition} className={styles.iconLeft} />
        )}
        {children}
        {icon?.position === 'right' && (
          <FontAwesomeIcon icon={icon.definition} className={styles.iconRight} />
        )}
      </>
    )

    const computedRel = newTab ? (rel ? 'noopener ' + rel : 'noopener') : rel

    const linkClassName = classnames(className, styles.link, {
      [styles.hover]: hover,
      [styles.underlineNever]:
        !usesFigmaVariant && (underline === 'never' || underline === false),
      [styles.underlineAlways]:
        !usesFigmaVariant && (underline === 'always' || underline === true),
      [styles.underlineOnHover]:
        !usesFigmaVariant && (underline === 'onHover' || underline === undefined),
      [styles.variantPrimary]: variant === 'primary',
      [styles.variantSecondary]: variant === 'secondary',
      [styles.sizeDefault]: size === 'default',
      [styles.sizeSmall]: size === 'small',
    })

    // Use react-router Link for internal navigation, plain <a> for external.
    // Strip `href` from anchorProps when using `to` to avoid prop conflicts.
    const {href: _href, ...restAnchorProps} = anchorProps
    const linkElement = to ? (
      <Link
        {...restAnchorProps}
        ref={ref}
        to={to}
        target={newTab ? '_blank' : target}
        rel={computedRel}
        className={linkClassName}
      >
        {linkContent}
      </Link>
    ) : (
      <a
        {...anchorProps}
        ref={ref}
        target={newTab ? '_blank' : target}
        rel={computedRel}
        className={linkClassName}
      >
        {linkContent}
      </a>
    )

    return React.createElement(div ? 'div' : 'span', {
      className: wrapperClassName,
      children: linkElement,
    })
  },
)

DSLink.displayName = 'DSLink'

export default DSLink
