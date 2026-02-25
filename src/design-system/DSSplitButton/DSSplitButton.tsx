/**
 * Design System — Split Button Component
 * Migrated from mercury-web/src/design-system/DSSplitButton/
 *
 * A button with a primary action and a dropdown menu trigger.
 * Uses Ariakit MenuProvider + DSDropdownMenu internally.
 */
import DSDropdownMenu from '@/design-system/DSDropdown/DSDropdownMenu/DSDropdownMenu'
import type {IDSDropdownMenuItemProps} from '@/design-system/DSDropdown/DSDropdownMenuItem/DSDropdownMenuItem'
import {MenuButton, MenuProvider, useMenuStore} from '@ariakit/react'
import type {IconDefinition} from '@fortawesome/fontawesome-svg-core'
import {faChevronDown} from '@fortawesome/pro-regular-svg-icons'
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import classnames from 'classnames'
import React, {forwardRef} from 'react'
import styles from './DSSplitButton.module.css'

export interface DSSplitButtonProps {
  /** The primary button label. */
  children: React.ReactNode

  /**
   * Optional leading icon displayed before the label
   * in the primary action button.
   */
  icon?: IconDefinition

  /**
   * Handler fired when the primary action button is clicked.
   */
  onPrimaryClick?: (e: React.MouseEvent<HTMLButtonElement>) => void

  /**
   * List of menu items for the dropdown.
   */
  dropdownMenuItems: IDSDropdownMenuItemProps[]

  /**
   * When true, disables both the primary action and the
   * dropdown trigger.
   * @default false
   */
  disabled?: boolean

  /**
   * CSS class applied to the root wrapper element.
   */
  className?: string

  /**
   * Where the dropdown menu should be placed relative to
   * the trigger.
   * @default 'bottom-end'
   */
  placement?:
    | 'bottom-start'
    | 'bottom-end'
    | 'bottom'
    | 'top-start'
    | 'top-end'
    | 'top'
}

/**
 * DSSplitButton is a compound button with a primary action
 * on the left and a dropdown menu trigger on the right.
 */
const DSSplitButton = forwardRef<HTMLDivElement, DSSplitButtonProps>(
  (
    {
      children,
      icon,
      onPrimaryClick,
      dropdownMenuItems,
      disabled = false,
      className,
      placement = 'bottom-end',
    },
    ref,
  ) => {
    const menuStore = useMenuStore({placement})

    return (
      <MenuProvider store={menuStore}>
        <div ref={ref} className={classnames(styles.splitButton, className)}>
          <button
            type="button"
            className={classnames(styles.primaryAction, icon && styles.hasIcon)}
            onClick={onPrimaryClick}
            disabled={disabled}
          >
            {icon && (
              <span className={styles.iconWrapper}>
                <FontAwesomeIcon icon={icon} width={11} />
              </span>
            )}
            <span>{children}</span>
          </button>
          <span className={styles.divider} aria-hidden="true" />
          <MenuButton className={styles.menuTrigger} disabled={disabled}>
            <FontAwesomeIcon
              icon={faChevronDown}
              className={styles.chevronIcon}
              width={11}
            />
          </MenuButton>
          <DSDropdownMenu menuItems={dropdownMenuItems} gutter={4} />
        </div>
      </MenuProvider>
    )
  },
)

DSSplitButton.displayName = 'DSSplitButton'

export default DSSplitButton
