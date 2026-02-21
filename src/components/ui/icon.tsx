import classnames from 'classnames'
import type {IconDefinition} from '@fortawesome/fontawesome-svg-core'
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import React from 'react'

/**
 * Icon Component - Design System Icon
 *
 * A standardized icon component that wraps Font Awesome icons with consistent sizing.
 *
 * Sizes:
 * - default: 24x24px container, 13px font size (most icons should use this)
 * - small: 20x20px container, 11px font size
 *
 * Default color comes from the `.ds-icon` CSS class (`--ds-icon-default`).
 * When an explicit `color` prop is passed, it overrides the CSS default via inline style.
 * When no `color` is passed, CSS cascade applies — parent classes can override the default.
 */

export interface IconProps extends Omit<
  React.ComponentProps<'div'>,
  'children' | 'color'
> {
  /** Font Awesome icon definition */
  icon: IconDefinition
  /** Size variant - default is 24x24px, small is 20x20px */
  size?: 'default' | 'small'
  /** Icon color — accepts a CSS value or colorNameToVar() result */
  color?: string
  /** Optional className for additional styling */
  className?: string
}

export function Icon({
  icon,
  size = 'default',
  color,
  className,
  style,
  ...props
}: IconProps) {
  const sizeConfig = {
    default: {
      container: '24px',
      iconSize: '13px',
      padding: '4px',
    },
    small: {
      container: '20px',
      iconSize: '11px',
      padding: '4px',
    },
  }

  const config = sizeConfig[size]
  const mergedStyle: React.CSSProperties = {
    width: config.container,
    height: config.container,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: config.padding,
    ...(color != null ? {color} : {}),
    ...style,
  }

  return (
    <div
      className={classnames('ds-icon', `ds-icon-${size}`, className)}
      style={mergedStyle}
      {...props}
    >
      <FontAwesomeIcon
        icon={icon}
        style={{
          width: config.iconSize,
          height: config.iconSize,
          color: 'currentColor',
        }}
      />
    </div>
  )
}

/**
 * DSIcon - Design System Icon (alias)
 *
 * Some parts of the codebase reference `DSIcon` to make "design system" usage explicit.
 * This is a thin wrapper over `Icon` to enforce consistent sizing + usage patterns.
 */
export function DSIcon(props: IconProps) {
  return <Icon data-slot="ds-icon" {...props} />
}
