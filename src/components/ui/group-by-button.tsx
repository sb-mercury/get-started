'use client'

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {InlineCombobox, type ComboboxOption} from '@/components/ui/inline-combobox'
import DSButton from '@/design-system/DSButton/DSButton'
import {faLayerGroup} from '@/icons'
import classnames from 'classnames'
import React from 'react'

// ============================================================================
// Types
// ============================================================================

export type GroupByOption = 'none' | 'date' | 'category' | 'account' | 'method'

export interface GroupByButtonProps {
  /** Current group by value */
  value?: GroupByOption
  /** Callback when value changes */
  onChange?: (value: GroupByOption) => void
  /** Whether the menu is open (controlled) */
  open?: boolean
  /** Callback when open state changes */
  onOpenChange?: (open: boolean) => void
  /** Additional className */
  className?: string
  /** Tooltip text */
  tooltip?: string
}

// ============================================================================
// Options
// ============================================================================

const groupByOptions: ComboboxOption[] = [
  {value: 'none', label: 'No grouping'},
  {value: 'date', label: 'Date'},
  {value: 'category', label: 'Category'},
  {value: 'account', label: 'Account'},
  {value: 'method', label: 'Method'},
]

// ============================================================================
// GroupByButton Component
// ============================================================================

export function GroupByButton({
  value = 'none',
  onChange,
  open,
  onOpenChange,
  className,
  tooltip = 'Group',
}: GroupByButtonProps) {
  const [internalOpen, setInternalOpen] = React.useState(false)

  const isControlled = open !== undefined
  const isOpen = isControlled ? open : internalOpen
  const setIsOpen = isControlled ? onOpenChange : setInternalOpen

  const hasGrouping = value !== 'none'

  const handleGroupByChange = (newValue: string) => {
    onChange?.(newValue as GroupByOption)
  }

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger asChild>
        <div className={classnames('relative', className)} title={tooltip}>
          <DSButton
            variant={{
              style: 'tertiary',
              size: 'small',
              icon: {icon: faLayerGroup, side: 'center'},
            }}
            data-state={isOpen ? 'open' : 'closed'}
            className="ds-menu-trigger"
            aria-label="Group by"
          >
            Group by
          </DSButton>
          {/* Indicator dot when grouping is active */}
          {hasGrouping && (
            <div
              className="absolute rounded-full pointer-events-none"
              style={{
                top: 7,
                right: 7,
                width: 6,
                height: 6,
                backgroundColor: 'var(--ds-background-primary)',
              }}
              aria-hidden="true"
            />
          )}
        </div>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        sideOffset={4}
        style={{
          width: 288,
          backgroundColor: 'var(--ds-background-default)',
          border: 'none',
        }}
        className={classnames('px-1 pt-1 pb-2 rounded-md shadow-lg')}
      >
        {/* Group by label */}
        <div className="px-2 pt-2 pb-0">
          <span className="text-label">Group by</span>
        </div>

        {/* Group by combobox */}
        <div className="px-2 py-1">
          <InlineCombobox
            value={value}
            options={groupByOptions}
            onChange={handleGroupByChange}
            fullWidth
          />
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

// ============================================================================
// Exports
// ============================================================================

export {groupByOptions}
