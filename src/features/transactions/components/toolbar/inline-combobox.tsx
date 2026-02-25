'use client'

import {Icon} from '@/components/ui/icon'
import {Menu, MenuButton, MenuItem, MenuProvider, useMenuStore} from '@ariakit/react'
import {faCaretDown} from '@fortawesome/pro-solid-svg-icons'
import classnames from 'classnames'
import React from 'react'

// ============================================================================
// Types
// ============================================================================

export interface ComboboxOption {
  value: string
  label: string
  disabled?: boolean
}

export interface InlineComboboxProps {
  /** Currently selected value */
  value?: string
  /** Placeholder text when no value is selected */
  placeholder?: string
  /** Array of options to display */
  options: ComboboxOption[]
  /** Callback when value changes */
  onChange?: (value: string) => void
  /** Error state */
  error?: boolean
  /** Disabled state */
  disabled?: boolean
  /** Additional className */
  className?: string
  /** Align dropdown to trigger */
  align?: 'start' | 'center' | 'end'
  /** Make the combobox span the full width of its container */
  fullWidth?: boolean
  /** Props forwarded to the trigger button (native button attributes) */
  triggerProps?: React.ButtonHTMLAttributes<HTMLButtonElement>
}

// ============================================================================
// InlineCombobox Component
// ============================================================================

const ALIGN_TO_PLACEMENT = {
  start: 'bottom-start',
  center: 'bottom',
  end: 'bottom-end',
} as const

export function InlineCombobox({
  value,
  placeholder = 'Select...',
  options,
  onChange,
  error = false,
  disabled = false,
  className,
  align = 'start',
  fullWidth = false,
  triggerProps,
}: InlineComboboxProps) {
  const [open, setOpen] = React.useState(false)

  const menuStore = useMenuStore({
    open,
    setOpen: disabled ? undefined : setOpen,
    placement: ALIGN_TO_PLACEMENT[align],
  })

  const selectedOption = options.find(opt => opt.value === value)
  const displayValue = selectedOption?.label || placeholder
  const hasValue = !!selectedOption

  const stateClass = disabled ? 'disabled' : error ? 'error' : open ? 'open' : ''

  const handleSelect = (optionValue: string) => {
    if (!disabled) {
      onChange?.(optionValue)
      setOpen(false)
    }
  }

  return (
    <MenuProvider store={menuStore}>
      <MenuButton
        type="button"
        className={classnames(
          'ds-inline-combobox-trigger text-body select-none',
          stateClass,
          fullWidth ? 'w-full' : '',
          className,
        )}
        aria-expanded={open}
        aria-haspopup="listbox"
        disabled={disabled}
        {...triggerProps}
      >
        <span
          className={classnames('truncate', !hasValue && 'ds-combobox-placeholder')}
        >
          {displayValue}
        </span>
        <Icon
          icon={faCaretDown}
          size="small"
          className="ds-inline-combobox-chevron"
        />
      </MenuButton>
      <Menu portal gutter={4} className="ds-combobox-content">
        {options.map(option => (
          <MenuItem
            key={option.value}
            onClick={() => handleSelect(option.value)}
            disabled={option.disabled}
            className={classnames(
              'ds-combobox-item',
              option.value === value && 'selected',
              option.disabled && 'disabled',
            )}
          >
            {option.label}
          </MenuItem>
        ))}
      </Menu>
    </MenuProvider>
  )
}
