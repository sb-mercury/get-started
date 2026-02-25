/**
 * Design System - DSDropdownChip
 */
import {DSChip} from '@/design-system/DSChip/DSChip'
import type {TDSChipProps} from '@/design-system/DSChip/types'
import {
  faChevronDown as faChevronDownRegular,
  faChevronUp as faChevronUpRegular,
} from '@fortawesome/pro-regular-svg-icons'
import React from 'react'
import {createRemoveControlIconConfig, REMOVE_BUTTON_ARIA_LABEL} from './utils'

export interface IDSDropdownChipProps extends Omit<
  TDSChipProps<'button'>,
  'as' | 'controlIcon'
> {
  /**
   * Whether the associated dropdown menu is currently open.
   * @default false
   */
  open?: boolean

  /**
   * Callback fired when the remove button is clicked.
   * If provided while active is true and dropdown is closed, shows
   * remove icon. Otherwise shows chevron.
   */
  onRemove?: () => void

  /**
   * Accessible label for the remove button.
   * @default 'Remove'
   */
  removeButtonAriaLabel?: string
}

/**
 * An opinionated wrapper around DSChip for dropdown menu use cases.
 * Handles the visual state of open/close chevrons and remove icon.
 * Always renders as a button.
 */
export const DSDropdownChip = React.forwardRef<
  HTMLButtonElement,
  IDSDropdownChipProps
>(
  (
    {
      open = false,
      active = false,
      onRemove,
      removeButtonAriaLabel = REMOVE_BUTTON_ARIA_LABEL,
      ...props
    },
    ref,
  ) => {
    const showRemoveButton = active && !open && onRemove
    const controlIcon = showRemoveButton
      ? createRemoveControlIconConfig(onRemove, removeButtonAriaLabel)
      : {
          icon: open ? faChevronUpRegular : faChevronDownRegular,
        }

    return (
      <DSChip
        ref={ref}
        as="button"
        active={active}
        controlIcon={controlIcon}
        {...props}
      />
    )
  },
)

DSDropdownChip.displayName = 'DSDropdownChip'
