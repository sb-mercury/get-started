/**
 * Design System — Dropdown Menu Button Component
 * Migrated from mercury-web/src/design-system/DSDropdown/
 */
import type {DSButtonProps} from '@/design-system/DSButton/DSButton'
import DSButton from '@/design-system/DSButton/DSButton'
import {MenuButton, useMenuContext, useStoreState} from '@ariakit/react'
import {faChevronDown, faChevronUp} from '@fortawesome/pro-regular-svg-icons'
import React, {forwardRef} from 'react'

export type TDSDropdownMenuButtonProps = DSButtonProps & {
  /**
   * Additional props spread onto the Ariakit MenuButton
   * component, which wraps the rendered `DSButton`.
   *
   * Note: The `className`, `render`, and `ref` props are
   * managed internally and cannot be overridden.
   */
  ariakitMenuButtonProps?: Omit<
    React.ComponentProps<typeof MenuButton>,
    'className' | 'render' | 'ref'
  >
}

/**
 * A dropdown Menu Button that triggers the open/closing
 * of the DSDropdown's Menu.
 */
const DSDropdownMenuButton = forwardRef<
  HTMLButtonElement,
  TDSDropdownMenuButtonProps
>(({className, ariakitMenuButtonProps = {}, ...props}, ref) => {
  const menuStore = useMenuContext()
  const isOpen = useStoreState(menuStore, 'open')

  return (
    <MenuButton
      className={className}
      render={
        <DSButton
          {...props}
          preventDefault={false}
          variant={{
            icon: {
              icon: isOpen ? faChevronUp : faChevronDown,
              side: 'right',
            },
            ...props.variant,
          }}
        />
      }
      ref={ref}
      {...ariakitMenuButtonProps}
    />
  )
})

DSDropdownMenuButton.displayName = 'DSDropdownMenuButton'

export default DSDropdownMenuButton
