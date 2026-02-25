'use client'

import DSButton from '@/design-system/DSButton/DSButton'
import DSTooltip from '@/design-system/DSTooltip/DSTooltip'
import {Menu, MenuButton, MenuProvider, useMenuStore} from '@ariakit/react'
import {faArrowDownArrowUp} from '@fortawesome/pro-solid-svg-icons'
import classnames from 'classnames'
import React from 'react'
import {InlineCombobox, type ComboboxOption} from './inline-combobox'

// ============================================================================
// Types
// ============================================================================

export type SortField =
  | 'date'
  | 'amount'
  | 'description'
  | 'category'
  | 'account'
  | 'merchant'
  | 'method'
export type SortDirection = 'asc' | 'desc'

export interface SortValue {
  field: SortField
  direction: SortDirection
}

export interface SortButtonProps {
  /** Current sort value */
  value?: SortValue
  /** Callback when value changes */
  onChange?: (value: SortValue) => void
  /** Whether the menu is open (controlled) */
  open?: boolean
  /** Callback when open state changes */
  onOpenChange?: (open: boolean) => void
  /** Additional className */
  className?: string
  /** Tooltip text */
  tooltip?: string
  /** Custom sort field options */
  fieldOptions?: ComboboxOption[]
  /** Custom direction options */
  directionOptions?: ComboboxOption[]
}

// ============================================================================
// Default Options
// ============================================================================

const defaultFieldOptions: ComboboxOption[] = [
  {value: 'date', label: 'Date'},
  {value: 'amount', label: 'Amount'},
  {value: 'description', label: 'Description'},
  {value: 'category', label: 'Category'},
  {value: 'account', label: 'Account'},
]

const defaultDirectionOptions: ComboboxOption[] = [
  {value: 'desc', label: 'New to Old'},
  {value: 'asc', label: 'Old to New'},
]

// Direction labels that change based on field type
const getDirectionOptions = (field: SortField): ComboboxOption[] => {
  switch (field) {
    case 'amount':
      return [
        {value: 'desc', label: 'High to Low'},
        {value: 'asc', label: 'Low to High'},
      ]
    case 'description':
    case 'category':
    case 'account':
      return [
        {value: 'asc', label: 'A to Z'},
        {value: 'desc', label: 'Z to A'},
      ]
    case 'date':
    default:
      return defaultDirectionOptions
  }
}

// ============================================================================
// SortButton Component
// ============================================================================

export function SortButton({
  value = {field: 'date', direction: 'desc'},
  onChange,
  open,
  onOpenChange,
  className,
  tooltip = 'Sort',
  fieldOptions = defaultFieldOptions,
  directionOptions,
}: SortButtonProps) {
  const [internalOpen, setInternalOpen] = React.useState(false)

  const isControlled = open !== undefined
  const isOpen = isControlled ? open : internalOpen
  const setIsOpen = isControlled ? onOpenChange : setInternalOpen

  const menuStore = useMenuStore({
    open: isOpen,
    setOpen: setIsOpen,
    placement: 'bottom-end',
  })

  // Get direction options based on current field
  const currentDirectionOptions =
    directionOptions || getDirectionOptions(value.field)

  const handleFieldChange = (newField: string) => {
    const field = newField as SortField
    // Get appropriate direction options for new field
    const newDirectionOptions = getDirectionOptions(field)
    // Keep same direction if it exists in new options, otherwise use first option
    const directionExists = newDirectionOptions.some(
      opt => opt.value === value.direction,
    )
    const direction = directionExists
      ? value.direction
      : (newDirectionOptions[0]?.value as SortDirection) || 'desc'

    onChange?.({field, direction})
  }

  const handleDirectionChange = (newDirection: string) => {
    onChange?.({field: value.field, direction: newDirection as SortDirection})
  }

  return (
    <MenuProvider store={menuStore}>
      <DSTooltip tooltipText={tooltip} tooltipPlacement="top">
        <div className={classnames('relative', className)}>
          <MenuButton
            render={
              <DSButton
                variant={{
                  style: 'tertiary',
                  size: 'small',
                  icon: {icon: faArrowDownArrowUp, side: 'center'},
                }}
                preventDefault={false}
                data-state={isOpen ? 'open' : 'closed'}
                className="ds-menu-trigger"
                aria-label="Sort"
              >
                Sort
              </DSButton>
            }
          />
        </div>
      </DSTooltip>
      <Menu
        portal
        gutter={4}
        style={{
          width: 288,
          backgroundColor: 'var(--ds-background-default)',
          border: 'none',
        }}
        className={classnames('px-1 pt-1 pb-2 rounded-md shadow-lg')}
      >
        {/* Sort by label */}
        <div className="px-2 pt-2 pb-0">
          <span className="text-label">Sort by</span>
        </div>

        {/* Sort field and direction comboboxes */}
        <div className="flex gap-2 px-2 py-1">
          <div className="flex-1">
            <InlineCombobox
              value={value.field}
              options={fieldOptions}
              onChange={handleFieldChange}
              fullWidth
            />
          </div>
          <div className="flex-1">
            <InlineCombobox
              value={value.direction}
              options={currentDirectionOptions}
              onChange={handleDirectionChange}
              fullWidth
            />
          </div>
        </div>
      </Menu>
    </MenuProvider>
  )
}

// ============================================================================
// Exports
// ============================================================================

export {defaultFieldOptions, defaultDirectionOptions, getDirectionOptions}
