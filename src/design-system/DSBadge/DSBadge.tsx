/**
 * Design System — Badge Component
 * Migrated from mercury-web/src/design-system/DSBadge/index.tsx
 *
 * A decorative indicator for statuses or other simple values.
 * Badges are meant to indicate status, and should be presented simply.
 */
import DSText from '@/design-system/DSText/DSText'
import type {IconDefinition, SizeProp} from '@fortawesome/fontawesome-svg-core'
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import classnames from 'classnames'
import React from 'react'
import styles from './DSBadge.module.css'

// ---------------------------------------------------------------------------
// Badge types
// ---------------------------------------------------------------------------

export const badgeColorTypes = [
  'error',
  'success',
  'warning',
  'highlight',
  'pearl',
  'neutral',
  'custom',
] as const

export type TBadgeColorType = (typeof badgeColorTypes)[number]

export const badgeTransactionStates = ['pending', 'failed', 'cancelled'] as const

export type TBadgeTransactionState = (typeof badgeTransactionStates)[number]

export type TBadgeUserRole = 'user-role' | 'locked'

export type TDSBadgeType = TBadgeColorType | TBadgeTransactionState | TBadgeUserRole

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------

export interface DSBadgeProps {
  /**
   * The badge type determines the badge's colors and hover
   * state.
   *
   * @default 'neutral'
   */
  badgeType?: TDSBadgeType

  /** CSS class applied to the parent span element. */
  className?: string

  /**
   * If set, displays the badge in a hovered state.
   *
   * Hover state is controlled entirely from this prop, not
   * from hovering the badge itself — e.g. when the badge is
   * inside a table row that receives the hover.
   */
  hovered?: boolean

  /** The text displayed inside the Badge. */
  label: string

  /** Adds an optional icon to the left of the label. */
  icon?: {
    /** CSS class applied to the icon. */
    className?: string
    /** The FontAwesome IconDefinition for the Badge's icon. */
    definition: IconDefinition
    /** @default 'xs' */
    size?: SizeProp
  }

  /**
   * If set, limits the Badge's width to 100px and truncates
   * overflowing text with an ellipsis.
   */
  truncateText?: boolean
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

const DSBadge = React.forwardRef<HTMLSpanElement, DSBadgeProps>(
  ({badgeType = 'neutral', className, hovered, label, icon, truncateText}, ref) => {
    if (!label) {
      return null
    }

    return (
      <span
        ref={ref}
        className={classnames(
          styles.badge,
          className,
          badgeType !== 'custom' && styles[badgeType],
          hovered && badgeType !== 'custom' && styles[`${badgeType}-hovered`],
        )}
      >
        {icon && (
          <FontAwesomeIcon
            icon={icon.definition}
            className={classnames(
              icon.className,
              styles.badgeIcon,
              badgeType !== 'custom' && styles[badgeType],
              hovered && badgeType !== 'custom' && styles[`${badgeType}-hovered`],
            )}
            size={icon.size ?? 'xs'}
          />
        )}

        <DSText
          className={classnames(truncateText && styles.truncateText)}
          size="tiny"
        >
          {label}
        </DSText>

        <div className={styles.badgeBackground} />
      </span>
    )
  },
)

DSBadge.displayName = 'DSBadge'

export default DSBadge
