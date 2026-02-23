/**
 * Design System — Dropdown Menu Item Component
 * Migrated from mercury-web/src/design-system/DSDropdown/
 */
import DSText from '@/design-system/DSText/DSText'
import type {TDSContentWithPlacementSlot} from '@/design-system/shared/types'
import {isContentWithPlacement} from '@/design-system/shared/types'
import {colorNameToVar} from '@/design-system/tokens/colors/utils'
import {MenuItem, useMenuContext} from '@ariakit/react'
import type {IconDefinition} from '@fortawesome/fontawesome-svg-core'
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import classnames from 'classnames'
import React from 'react'
import styles from './DSDropdownMenuItem.module.css'

export const DANGEROUS_STATUS_TEXT = 'Potentially dangerous action:'

type TIconProp = {
  icon: IconDefinition
  className?: string
  color?: string
  /**
   * Determines on which side of the Menu Item to display the icon.
   */
  side: 'left' | 'right'
}

const Icon = (props: {icon: IconDefinition; className?: string; color?: string}) => (
  <FontAwesomeIcon
    icon={props.icon}
    className={classnames(props.className, styles.icon)}
    color={props.color ?? colorNameToVar('icon-tertiary')}
    width={11}
  />
)

export interface IDSDropdownMenuItemProps<T extends string = string> {
  /**
   * The classname that will be applied to the Menu Item.
   */
  className?: string

  /**
   * Sets a unique ID that can be used as a React key.
   */
  uniqueId: T

  /**
   * The text that appears in the Menu Item.
   * If this is a string, it will be rendered as a `DSText` component.
   */
  label: React.ReactNode

  /**
   * Optional text to display under or adjacent to the label.
   * Can be a simple string (uses default 'bottom' placement)
   * or an object with explicit placement.
   */
  subLabel?: TDSContentWithPlacementSlot<'bottom' | 'right', string>

  /**
   * Handler that fires when this Menu Item is selected.
   */
  onClick: (event: React.SyntheticEvent<HTMLElement, Event>) => void

  /**
   * If `true`, marks this Menu Item as a dangerous action on hover.
   * @default false
   */
  dangerous?: boolean

  /**
   * Icon to display next to this Menu Item.
   */
  icon?: TIconProp

  /**
   * When true, sets the Menu Item as disabled.
   * @default false
   */
  disabled?: boolean

  /**
   * Whether the menu should close when this menu item is clicked.
   * @default true
   */
  hideOnClick?: boolean
}

/**
 * Renders a single item inside a DSDropdownMenu.
 */
const DSDropdownMenuItem = ({
  className,
  uniqueId,
  label,
  subLabel,
  onClick,
  dangerous,
  icon,
  disabled,
  hideOnClick,
}: IDSDropdownMenuItemProps) => {
  const dangerousMenuItemId = `${uniqueId}-dangerous-menu-item-message`
  const menuStore = useMenuContext()

  const subLabelContent = isContentWithPlacement(subLabel)
    ? subLabel.content
    : subLabel
  const subLabelPlacement = isContentWithPlacement(subLabel)
    ? subLabel.placement
    : 'bottom'

  const handleClick = (event: React.MouseEvent<HTMLDivElement>) => {
    onClick?.(event)
  }

  return (
    <MenuItem
      aria-describedby={dangerous ? dangerousMenuItemId : undefined}
      className={classnames(
        className,
        styles.menuItem,
        dangerous && styles.dangerous,
        disabled && styles.disabled,
        icon?.side === 'right' && styles.spaceBetween,
      )}
      disabled={disabled}
      hideOnClick={hideOnClick}
      onClick={handleClick}
      onKeyDown={e => {
        if (e.key === 'Tab') {
          menuStore?.setOpen(false)
        }
      }}
    >
      {dangerous && (
        <p id={dangerousMenuItemId} className={styles.dangerousText}>
          {DANGEROUS_STATUS_TEXT}
        </p>
      )}

      {icon?.side === 'left' && (
        <div className={styles.iconLeft}>
          <Icon icon={icon.icon} className={icon.className} color={icon.color} />
        </div>
      )}

      <div
        className={classnames(styles.labelWrapper, {
          [styles.subLabelRight]: subLabelPlacement === 'right',
        })}
      >
        {typeof label === 'string' ? (
          <DSText size="body-default" tag="span">
            {label}
          </DSText>
        ) : (
          label
        )}

        {subLabelContent && (
          <DSText size="tiny" className={styles.subLabelText} tag="span">
            {subLabelContent}
          </DSText>
        )}
      </div>

      {icon?.side === 'right' && (
        <div className={styles.iconRight}>
          <Icon icon={icon.icon} className={icon.className} color={icon.color} />
        </div>
      )}
    </MenuItem>
  )
}

export default DSDropdownMenuItem
