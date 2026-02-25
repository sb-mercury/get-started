'use client'

import DSButton from '@/design-system/DSButton/DSButton'
import {faChevronDown, faChevronUp} from '@fortawesome/pro-solid-svg-icons'
import classnames from 'classnames'

// ============================================================================
// Types
// ============================================================================

export interface MonthlySummaryProps {
  /** Net change amount (positive or negative) */
  netChange: number
  /** Total money in */
  moneyIn: number
  /** Total money out */
  moneyOut: number
  /** Label for the summary period */
  periodLabel?: string
  /** Whether the section is expanded */
  expanded?: boolean
  /** Callback when expand/collapse is clicked */
  onToggle?: () => void
  /** Additional className */
  className?: string
}

// ============================================================================
// Helper Components
// ============================================================================

function formatMoney(
  amount: number,
  showSign = false,
): {main: string; cents: string} {
  const absAmount = Math.abs(amount)
  const dollars = Math.floor(absAmount)
  const cents = Math.round((absAmount - dollars) * 100)
    .toString()
    .padStart(2, '0')
  const formattedDollars = dollars.toLocaleString('en-US')

  let sign = ''
  if (showSign && amount < 0) {
    sign = '−'
  }

  return {
    main: `${sign}$${formattedDollars}`,
    cents,
  }
}

interface SummaryItemProps {
  label: string
  amount: number
  isPositive?: boolean
  showNegativeSign?: boolean
}

function SummaryItem({
  label,
  amount,
  isPositive,
  showNegativeSign = false,
}: SummaryItemProps) {
  const {main, cents} = formatMoney(amount, showNegativeSign)

  return (
    <div className="flex flex-col gap-0.5">
      <span className="text-label text-muted-foreground">{label}</span>
      <span
        className="tabular-nums"
        style={{
          fontSize: 20,
          lineHeight: '28px',
          color: isPositive
            ? 'var(--ds-green-magic-600)'
            : 'var(--ds-neutral-base-900)',
        }}
      >
        {main}
        <span className="text-label align-top">.{cents}</span>
      </span>
    </div>
  )
}

// ============================================================================
// MonthlySummary Component
// ============================================================================

export function MonthlySummary({
  netChange,
  moneyIn,
  moneyOut,
  periodLabel = 'Net change this month',
  expanded = false,
  onToggle,
  className,
}: MonthlySummaryProps) {
  const isPositive = netChange >= 0

  return (
    <div
      data-slot="monthly-summary"
      className={classnames(
        'flex items-center justify-between py-4 px-4 bg-background border-b border-border',
        className,
      )}
    >
      {/* Summary Items */}
      <div className="flex items-center gap-10">
        <SummaryItem
          label={periodLabel}
          amount={netChange}
          isPositive={isPositive}
        />
        <SummaryItem label="Money in" amount={moneyIn} />
        <SummaryItem label="Money out" amount={moneyOut} showNegativeSign />
      </div>

      {/* Expand/Collapse Button */}
      {onToggle && (
        <DSButton
          variant={{
            style: 'tertiary',
            size: 'small',
            icon: {
              icon: expanded ? faChevronUp : faChevronDown,
              side: 'center',
            },
          }}
          onClick={onToggle}
          aria-label={expanded ? 'Collapse' : 'Expand'}
        >
          {expanded ? 'Collapse' : 'Expand'}
        </DSButton>
      )}
    </div>
  )
}
