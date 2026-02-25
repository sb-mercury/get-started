'use client'

import DSButton from '@/design-system/DSButton/DSButton'
import DSTooltip from '@/design-system/DSTooltip/DSTooltip'
import {
  Menu,
  MenuButton,
  MenuProvider,
  useMenuStore,
  useStoreState,
} from '@ariakit/react'
import {faGridDividers} from '@fortawesome/pro-regular-svg-icons'
import classnames from 'classnames'
import {InlineCombobox, type ComboboxOption} from './inline-combobox'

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
  const menuStore = useMenuStore({
    open,
    setOpen: onOpenChange,
    placement: 'bottom-end',
  })
  const isOpen = useStoreState(menuStore, 'open')

  const hasGrouping = value !== 'none'

  const handleGroupByChange = (newValue: string) => {
    onChange?.(newValue as GroupByOption)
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
                  icon: {icon: faGridDividers, side: 'center'},
                }}
                preventDefault={false}
                data-state={isOpen ? 'open' : 'closed'}
                className="ds-menu-trigger"
                aria-label="Group by"
              >
                Group by
              </DSButton>
            }
          />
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
      </Menu>
    </MenuProvider>
  )
}

// ============================================================================
// Exports
// ============================================================================

export {groupByOptions}
