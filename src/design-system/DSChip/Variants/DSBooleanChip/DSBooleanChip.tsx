/**
 * Design System - DSBooleanChip
 */
import {DSChip} from '@/design-system/DSChip/DSChip'
import type {TDSChipProps} from '@/design-system/DSChip/types'
import React from 'react'

export type IDSBooleanChipProps = Omit<TDSChipProps<'button'>, 'as' | 'controlIcon'>

/**
 * An opinionated wrapper around DSChip for boolean/toggle use cases.
 * Always renders as a button and only supports decorative icons.
 */
export const DSBooleanChip = React.forwardRef<
  HTMLButtonElement,
  IDSBooleanChipProps
>((props, ref) => {
  return <DSChip ref={ref} as="button" {...props} />
})

DSBooleanChip.displayName = 'DSBooleanChip'
