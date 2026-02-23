/**
 * Design System — Dropdown Menu Component
 * Migrated from mercury-web/src/design-system/DSDropdown/
 */
import type {IDSDropdownMenuItemProps} from '@/design-system/DSDropdown/DSDropdownMenuItem/DSDropdownMenuItem'
import DSDropdownMenuItem from '@/design-system/DSDropdown/DSDropdownMenuItem/DSDropdownMenuItem'
import {Menu, useMenuContext} from '@ariakit/react'
import classnames from 'classnames'
import styles from './DSDropdownMenu.module.css'

export const MISSING_MENU_PROVIDER_ERROR_MESSAGE =
  "The DSDropdownMenu must be wrapped in @ariakit/react's " +
  "<MenuProvider> component to manage the Dropdown Menu's " +
  'state and keep it in sync with the corresponding MenuButton.'

export interface IDSDropdownMenuProps {
  /**
   * The className that will be applied to the Menu component.
   */
  className?: string

  /**
   * Accepts an array with information for each Menu Item
   * rendered by the DSDropdownMenu.
   */
  menuItems: IDSDropdownMenuItemProps[]

  /**
   * When true, sets the Menu as disabled.
   * @default false
   */
  disabled?: boolean

  /**
   * When true, creates a React Portal.
   * @default false
   */
  portal?: boolean

  /**
   * The amount of vertical space between the Menu and
   * the Menu Button in pixels.
   * @default 4
   */
  gutter?: number

  /**
   * When true, removes the overlay menu from the DOM
   * when not open.
   * @default false
   */
  unmountOnHide?: boolean
}

/**
 * A dropdown Menu that displays a set of Menu Items.
 *
 * Relies on the parent DSDropdown (or an external MenuProvider)
 * to manage open/close state.
 */
const DSDropdownMenu = ({
  className,
  disabled = false,
  menuItems,
  portal = false,
  gutter = 4,
  unmountOnHide = false,
}: IDSDropdownMenuProps) => {
  const menuStore = useMenuContext()

  if (!menuStore) {
    throw new Error(MISSING_MENU_PROVIDER_ERROR_MESSAGE)
  }

  return (
    <Menu
      className={classnames(styles.dropdownMenu, className)}
      portal={portal}
      gutter={gutter}
      disabled={disabled}
      unmountOnHide={unmountOnHide}
      focusable
    >
      {menuItems.map(menuItem => (
        <DSDropdownMenuItem
          key={menuItem.uniqueId}
          className={menuItem.className}
          uniqueId={menuItem.uniqueId}
          label={menuItem.label}
          onClick={menuItem.onClick}
          dangerous={menuItem.dangerous}
          icon={menuItem.icon}
          disabled={menuItem.disabled}
          subLabel={menuItem.subLabel}
          hideOnClick={menuItem.hideOnClick}
        />
      ))}
    </Menu>
  )
}

DSDropdownMenu.displayName = 'DSDropdownMenu'

export default DSDropdownMenu
