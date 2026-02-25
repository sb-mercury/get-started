import type {TDSChipControlIconConfig} from '@/design-system/DSChip/types'
import {faTimes as faTimesRegular} from '@fortawesome/pro-regular-svg-icons'

export const REMOVE_BUTTON_ARIA_LABEL = 'Remove'

/**
 * Creates a control icon configuration for a remove button in a
 * dropdown chip. Returns an object with an 'X' icon and action handler.
 */
export const createRemoveControlIconConfig = (
  onRemove: () => void,
  removeButtonAriaLabel: string | undefined,
): TDSChipControlIconConfig => ({
  icon: faTimesRegular,
  action: {
    ariaLabel: removeButtonAriaLabel ?? REMOVE_BUTTON_ARIA_LABEL,
    onClick: onRemove,
  },
})
