'use client'

import DSCheckbox from '@/design-system/DSCheckbox/DSCheckbox'
import {DSDropdownChip} from '@/design-system/DSChip/Variants/DSDropdownChip/DSDropdownChip'
import DSStack from '@/design-system/DSStack/DSStack'
import classnames from 'classnames'
import {useEffect, useRef, useState} from 'react'

export type PaymentStatusFilter =
  | 'overdue'
  | 'due_next_7'
  | 'not_due_yet'
  | 'no_due_date'

const STATUS_OPTIONS: {value: PaymentStatusFilter; label: string}[] = [
  {value: 'overdue', label: 'Overdue'},
  {value: 'due_next_7', label: 'Due next 7'},
  {value: 'not_due_yet', label: 'Not due yet'},
  {value: 'no_due_date', label: 'Missing due date'},
]

export interface StatusFilterDropdownProps {
  /** Selected status filters */
  selected?: PaymentStatusFilter[]
  /** Callback when selection changes */
  onSelectionChange?: (selected: PaymentStatusFilter[]) => void
  /** Additional className for the wrapper */
  className?: string
  /** Force dropdown to stay open (for visual testing) */
  forceOpen?: boolean
}

export function StatusFilterDropdown({
  selected = [],
  onSelectionChange,
  className,
  forceOpen = false,
}: StatusFilterDropdownProps) {
  const [isOpen, setIsOpen] = useState(forceOpen)
  const containerRef = useRef<HTMLDivElement>(null)

  const open = forceOpen || isOpen
  const hasSelection = selected.length > 0

  useEffect(() => {
    if (forceOpen) return
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [forceOpen])

  const handleToggle = (value: PaymentStatusFilter) => {
    const next = selected.includes(value)
      ? selected.filter(s => s !== value)
      : [...selected, value]
    onSelectionChange?.(next)
  }

  const handleChipClick = () => {
    if (forceOpen) return
    setIsOpen(prev => !prev)
  }

  const displayValue = hasSelection
    ? selected
        .map(s => STATUS_OPTIONS.find(o => o.value === s)?.label)
        .filter(Boolean)
        .join(', ')
    : undefined

  return (
    <div ref={containerRef} className={classnames('relative', className)}>
      <DSDropdownChip
        label={displayValue ?? 'Status'}
        active={hasSelection}
        open={open}
        onClick={handleChipClick}
        onRemove={hasSelection ? () => onSelectionChange?.([]) : undefined}
      />
      {open && (
        <div
          className="status-filter-dropdown"
          role="menu"
          aria-label="Status filter options"
        >
          <DSStack gap="space-50" style={{padding: '4px 0'}}>
            {STATUS_OPTIONS.map(opt => (
              <div key={opt.value} className="status-filter-dropdown-item">
                <DSCheckbox
                  checked={selected.includes(opt.value)}
                  onChange={() => handleToggle(opt.value)}
                  label={{content: opt.label}}
                />
              </div>
            ))}
          </DSStack>
        </div>
      )}
    </div>
  )
}
