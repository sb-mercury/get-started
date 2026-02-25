/**
 * Design System — Tooltip Hint
 * Migrated from mercury-web/src/design-system/DSTooltip/DSTooltipHint/
 *
 * Two variants:
 *   - Icon: renders a circle-info icon that shows a tooltip on hover
 *   - UnderlinedText: renders dotted-underlined text with tooltip on hover
 *
 * Stripped from mercury-web: analyticsEvent, dataTestId, safely() wrapper.
 */
import DSTooltip from '@/design-system/DSTooltip/DSTooltip'
import type {IDSTooltipProps} from '@/design-system/DSTooltip/types'
import {colorNameToVar} from '@/design-system/tokens/colors/utils'
import {faCircleInfo as faCircleInfoRegular} from '@fortawesome/pro-regular-svg-icons'
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import classnames from 'classnames'
import type React from 'react'
import styles from './DSTooltipHint.module.css'

// ---------------------------------------------------------------------------
// Shared props
// ---------------------------------------------------------------------------

type TooltipHintTooltipProps = Pick<
  IDSTooltipProps,
  'onClick' | 'defaultOpen' | 'maxWidth' | 'disableTooltip' | 'tooltipPlacement'
>

interface DSTooltipHintBaseProps {
  tooltipText: React.ReactNode
  tooltipProps?: TooltipHintTooltipProps
}

// ---------------------------------------------------------------------------
// Icon variant
// ---------------------------------------------------------------------------

interface DSTooltipHintIconProps extends DSTooltipHintBaseProps {
  anchor: 'Icon'
  accessibleLabel: string
}

// ---------------------------------------------------------------------------
// UnderlinedText variant
// ---------------------------------------------------------------------------

interface DSTooltipHintUnderlinedTextProps extends DSTooltipHintBaseProps {
  anchor: 'UnderlinedText'
  children: React.ReactNode
}

// ---------------------------------------------------------------------------
// Discriminated union
// ---------------------------------------------------------------------------

type DSTooltipHintProps = DSTooltipHintIconProps | DSTooltipHintUnderlinedTextProps

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

const DSTooltipHint = (props: DSTooltipHintProps) => {
  const {tooltipText, tooltipProps} = props
  const disableTooltip = tooltipProps?.disableTooltip ?? false

  if (props.anchor === 'Icon') {
    if (disableTooltip) {
      return <></>
    }

    return (
      <DSTooltip
        tooltipText={tooltipText}
        classNames={{
          tooltipAnchor: classnames(styles.tooltipAnchor, styles.tooltipAnchorIcon),
          tooltipBubble: styles.tooltipBubble,
        }}
        {...tooltipProps}
      >
        <span>
          <FontAwesomeIcon
            icon={faCircleInfoRegular}
            size="sm"
            color={colorNameToVar('icon-secondary')}
            aria-hidden
          />
          <span className={styles.labelHidden}>{props.accessibleLabel}</span>
        </span>
      </DSTooltip>
    )
  }

  // anchor === 'UnderlinedText'
  if (disableTooltip) {
    return <>{props.children}</>
  }

  return (
    <DSTooltip
      tooltipText={tooltipText}
      classNames={{
        tooltipAnchor: classnames(
          styles.tooltipAnchor,
          styles.underline,
          styles.inline,
        ),
        tooltipBubble: styles.tooltipBubble,
      }}
      {...tooltipProps}
    >
      <span>{props.children}</span>
    </DSTooltip>
  )
}

export default DSTooltipHint
