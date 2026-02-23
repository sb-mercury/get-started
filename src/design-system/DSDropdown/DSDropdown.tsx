/**
 * Design System — Dropdown Component
 * Migrated from mercury-web/src/design-system/DSDropdown/
 *
 * Composes DSDropdownMenuButton + DSDropdownMenu inside
 * an Ariakit MenuProvider.
 */
import DSDropdownMenu from '@/design-system/DSDropdown/DSDropdownMenu/DSDropdownMenu'
import type {TDSDropdownMenuButtonProps} from '@/design-system/DSDropdown/DSDropdownMenuButton/DSDropdownMenuButton'
import DSDropdownMenuButton from '@/design-system/DSDropdown/DSDropdownMenuButton/DSDropdownMenuButton'
import type {IDSDropdownMenuItemProps} from '@/design-system/DSDropdown/DSDropdownMenuItem/DSDropdownMenuItem'
import {MenuProvider, useMenuStore} from '@ariakit/react'
import classnames from 'classnames'
import {forwardRef} from 'react'
import styles from './DSDropdown.module.css'

type TDSDropdownPlacement =
  | 'top'
  | 'top-start'
  | 'top-end'
  | 'bottom'
  | 'bottom-start'
  | 'bottom-end'

export type TDSDropdownProps = {
  classNames?: {
    /** CSS class applied to the parent `<div>` element. */
    wrapper?: string
    /** CSS class applied to the Menu Button. */
    menuButton?: string
    /** CSS class applied to the Menu. */
    menu?: string
  }

  /**
   * Props to pass through to the DSDropdownMenuButton
   * component used as the menu toggle.
   */
  menuButtonProps?: TDSDropdownMenuButtonProps

  /**
   * List of Menu Items this Dropdown should display.
   */
  dropdownMenuItems: IDSDropdownMenuItemProps[]

  /**
   * Where the Menu should be placed relative to the
   * Menu Button.
   * @default 'bottom-start'
   */
  placement?: TDSDropdownPlacement

  /**
   * Callback fired when the Menu Button is clicked.
   * Useful for building a controlled dropdown.
   */
  onDropdownClicked?: (isOpen: boolean) => void

  /**
   * Controls whether the Menu is open. When omitted the
   * Dropdown manages its own open/closed state.
   * @default undefined
   */
  open?: boolean | undefined

  /**
   * When true, creates a React Portal.
   * @default false
   */
  portal?: boolean

  /**
   * When true, removes the overlay menu from the DOM
   * when not open.
   * @default false
   */
  unmountOnHide?: boolean
}

/**
 * DSDropdown is a Menu Button that triggers the expansion
 * of a Menu of Menu Items.
 *
 * ARIA spec: https://www.w3.org/WAI/ARIA/apg/patterns/menubutton/
 * Ariakit docs: https://ariakit.org/components/menu
 */
const DSDropdown = forwardRef<HTMLButtonElement, TDSDropdownProps>(
  (
    {
      classNames,
      dropdownMenuItems,
      onDropdownClicked,
      open = undefined,
      placement = 'bottom-start',
      menuButtonProps,
      portal = false,
      unmountOnHide = false,
    },
    ref,
  ) => {
    const menuStore = useMenuStore({
      open,
      setOpen: onDropdownClicked,
      placement,
    })

    return (
      <MenuProvider store={menuStore}>
        <div
          className={classnames(styles.dropdownContainer, classNames?.wrapper)}
          onClick={e => e.stopPropagation()}
        >
          <DSDropdownMenuButton
            className={classNames?.menuButton}
            variant={{size: 'small', style: 'primary'}}
            ref={ref}
            {...menuButtonProps}
          />

          <DSDropdownMenu
            className={classNames?.menu}
            menuItems={dropdownMenuItems}
            portal={portal}
            unmountOnHide={unmountOnHide}
          />
        </div>
      </MenuProvider>
    )
  },
)

DSDropdown.displayName = 'DSDropdown'

export default DSDropdown
