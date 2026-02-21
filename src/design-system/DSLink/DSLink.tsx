/**
 * Design System — Link Component
 * Migrated from mercury-web/src/design-system/DSLink/index.tsx
 *
 * Simplified: renders plain <a> tags instead of react-router Link.
 * Removes analytics, lazy route preloading, and color token imports.
 */
import classnames from 'classnames'
import type {IconDefinition} from '@fortawesome/fontawesome-svg-core'
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import React from 'react'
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

    return React.createElement(div ? 'div' : 'span', {
      className: wrapperClassName,
      children: (
        <a
          {...anchorProps}
          ref={ref}
          target={newTab ? '_blank' : target}
          rel={computedRel}
          className={classnames(className, styles.link, {
            [styles.hover]: hover,
            [styles.underlineNever]:
              !usesFigmaVariant && (underline === 'never' || underline === false),
            [styles.underlineAlways]:
              !usesFigmaVariant && (underline === 'always' || underline === true),
            [styles.underlineOnHover]:
              !usesFigmaVariant &&
              (underline === 'onHover' || underline === undefined),
            [styles.variantPrimary]: variant === 'primary',
            [styles.variantSecondary]: variant === 'secondary',
            [styles.sizeDefault]: size === 'default',
            [styles.sizeSmall]: size === 'small',
          })}
        >
          {linkContent}
        </a>
      ),
    })
  },
)

DSLink.displayName = 'DSLink'

export default DSLink
