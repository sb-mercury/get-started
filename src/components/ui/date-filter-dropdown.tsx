'use client'

import {DSDropdownChip} from '@/design-system/DSChip/Variants/DSDropdownChip/DSDropdownChip'
import DSDateRangeSelector from '@/design-system/DSDateRangeSelector/DSDateRangeSelector'
import type {TDay} from '@/design-system/DSDateRangeSelector/types'
import {NamedDateRange} from '@/design-system/DSDateRangeSelector/types'
import classnames from 'classnames'
import {useEffect, useRef, useState} from 'react'

// ============================================================================
// Types (preserved for external consumers)
// ============================================================================

export type DatePreset =
  | 'all_time'
  | 'this_month'
  | 'last_month'
  | 'this_quarter'
  | 'last_quarter'
  | 'this_year'
  | 'last_year'
  | 'custom'

export interface DateRange {
  from?: {month: number; year: number}
  to?: {month: number; year: number}
}

export interface DateFilterDropdownProps {
  open: boolean
  onClose: () => void
  preset?: DatePreset
  dateRange?: DateRange
  onPresetChange?: (preset: DatePreset) => void
  onDateRangeChange?: (range: DateRange) => void
  className?: string
}

// ============================================================================
// Mapping helpers between external types and DSDateRangeSelector types
// ============================================================================

const NAMED_TO_PRESET: Partial<Record<NamedDateRange, DatePreset>> = {
  [NamedDateRange.ALL_TIME]: 'all_time',
  [NamedDateRange.THIS_MONTH]: 'this_month',
  [NamedDateRange.LAST_MONTH]: 'last_month',
  [NamedDateRange.CURRENT_QUARTER]: 'this_quarter',
  [NamedDateRange.PREVIOUS_QUARTER]: 'last_quarter',
  [NamedDateRange.THIS_YEAR]: 'this_year',
  [NamedDateRange.LAST_YEAR]: 'last_year',
  [NamedDateRange.CUSTOM_DATE_RANGE]: 'custom',
}

const PRESET_LABELS: Record<DatePreset, string> = {
  all_time: 'All time',
  this_month: 'This month',
  last_month: 'Last month',
  this_quarter: 'This quarter',
  last_quarter: 'Last quarter',
  this_year: 'This year',
  last_year: 'Last year',
  custom: 'Custom',
}

const MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
]

function formatMonthYear(month?: number, year?: number): string {
  if (month === undefined || year === undefined) return ''
  return `${MONTHS[month]} ${year}`
}

/** Convert external DateRange {month (0-based), year} → TDay (1-based). */
function dateRangeToTDays(range?: DateRange): {
  startDay: TDay
  endDay: TDay
} {
  const now = new Date()
  const startDay: TDay = range?.from
    ? {year: range.from.year, month: range.from.month + 1, day: 1}
    : {year: now.getFullYear(), month: 1, day: 1}
  const endDay: TDay = range?.to
    ? {
        year: range.to.year,
        month: range.to.month + 1,
        day: new Date(range.to.year, range.to.month + 1, 0).getDate(),
      }
    : {
        year: now.getFullYear(),
        month: now.getMonth() + 1,
        day: now.getDate(),
      }
  return {startDay, endDay}
}

/** Convert TDay (1-based) → external DateRange month (0-based). */
function tDaysToDateRange(startDay?: TDay, endDay?: TDay): DateRange {
  return {
    from: startDay ? {month: startDay.month - 1, year: startDay.year} : undefined,
    to: endDay ? {month: endDay.month - 1, year: endDay.year} : undefined,
  }
}

// ============================================================================
// DateFilterDropdown — now wraps DSDateRangeSelector
// ============================================================================

export function DateFilterDropdown({
  open,
  onClose,
  preset: _preset = 'all_time',
  dateRange,
  onPresetChange,
  onDateRangeChange,
  className,
  anchorEl,
}: DateFilterDropdownProps & {anchorEl?: HTMLElement | null}) {
  void _preset
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Node
      if (
        ref.current &&
        !ref.current.contains(target) &&
        anchorEl &&
        !anchorEl.contains(target)
      ) {
        onClose()
      }
    }
    if (open) {
      document.addEventListener('mousedown', handleClickOutside)
    }
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [open, onClose, anchorEl])

  if (!open) {
    return null
  }

  const {startDay, endDay} = dateRangeToTDays(dateRange)

  return (
    <div
      ref={ref}
      className={className}
      style={{
        position: 'absolute',
        top: '100%',
        left: 0,
        marginTop: 4,
        zIndex: 50,
        backgroundColor: 'var(--ds-background-surface-floating)',
        borderRadius: 12,
        padding: 24,
        boxShadow: 'var(--ds-shadow-L3)',
      }}
    >
      <DSDateRangeSelector
        label="Show transactions for"
        initialDayRange={{startDay, endDay}}
        earliestSelectableDay={{
          year: 2000,
          month: 1,
          day: 1,
        }}
        applyDayRange={(start, end, rangeName) => {
          if (rangeName) {
            const mapped = NAMED_TO_PRESET[rangeName]
            if (mapped) {
              onPresetChange?.(mapped)
            }
          }
          onDateRangeChange?.(tDaysToDateRange(start, end))
        }}
      />
    </div>
  )
}

// ============================================================================
// Combined DateFilter component (Chip + Dropdown) — unchanged API
// ============================================================================

export interface DateFilterProps {
  preset?: DatePreset
  dateRange?: DateRange
  onPresetChange?: (preset: DatePreset) => void
  onDateRangeChange?: (range: DateRange) => void
  className?: string
}

export function DateFilter({
  preset = 'all_time',
  dateRange,
  onPresetChange,
  onDateRangeChange,
  className,
}: DateFilterProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedPreset, setSelectedPreset] = useState<DatePreset>(preset)
  const [selectedRange, setSelectedRange] = useState<DateRange>(dateRange || {})
  const [containerEl, setContainerEl] = useState<HTMLDivElement | null>(null)

  const handlePresetChange = (newPreset: DatePreset) => {
    setSelectedPreset(newPreset)
    onPresetChange?.(newPreset)
  }

  const handleRangeChange = (newRange: DateRange) => {
    setSelectedRange(newRange)
    onDateRangeChange?.(newRange)
  }

  const handleClear = () => {
    setSelectedPreset('all_time')
    setSelectedRange({})
    onPresetChange?.('all_time')
    onDateRangeChange?.({})
  }

  const getDisplayValue = () => {
    if (selectedPreset === 'all_time') {
      return undefined
    }
    if (selectedPreset === 'custom' && selectedRange.from && selectedRange.to) {
      return `${formatMonthYear(selectedRange.from.month, selectedRange.from.year)} - ${formatMonthYear(selectedRange.to.month, selectedRange.to.year)}`
    }
    return PRESET_LABELS[selectedPreset]
  }

  const displayValue = getDisplayValue()
  const hasValue = !!displayValue

  return (
    <div ref={setContainerEl} className={classnames('relative', className)}>
      <DSDropdownChip
        label={displayValue || 'Date'}
        active={hasValue}
        open={isOpen}
        onClick={() => setIsOpen(!isOpen)}
        onRemove={hasValue ? handleClear : undefined}
      />
      <DateFilterDropdown
        open={isOpen}
        onClose={() => setIsOpen(false)}
        preset={selectedPreset}
        dateRange={selectedRange}
        onPresetChange={handlePresetChange}
        onDateRangeChange={handleRangeChange}
        anchorEl={containerEl}
      />
    </div>
  )
}
