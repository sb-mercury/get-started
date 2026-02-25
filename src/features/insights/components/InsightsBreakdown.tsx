import {Icon} from '@/components/ui/icon'
import {faEllipsisVertical} from '@fortawesome/pro-solid-svg-icons'
import React, {useState} from 'react'
import type {BreakdownItem} from '../types'
import SegmentedControl from './SegmentedControl'

interface BreakdownModuleProps {
  title: string
  totalAmount: string
  tabs: string[]
  itemsByTab: Record<string, BreakdownItem[]>
  isNegative?: boolean
}

const BreakdownModule: React.FC<BreakdownModuleProps> = ({
  title,
  totalAmount,
  tabs,
  itemsByTab,
  isNegative = false,
}) => {
  const [activeTab, setActiveTab] = useState(tabs[0])
  const items = itemsByTab[activeTab] || []

  const formatAmount = (amount: number) => {
    const formatted = new Intl.NumberFormat('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(Math.abs(amount))

    if (isNegative) {
      return `–$${formatted}`
    }
    return `$${formatted}`
  }

  return (
    <div
      className="rounded-md overflow-hidden flex-1"
      style={{
        backgroundColor: 'white',
        border: '1px solid rgba(112, 115, 147, 0.1)',
      }}
    >
      {/* Header */}
      <div style={{padding: '24px 24px 16px 24px'}}>
        <div className="flex items-start justify-between">
          <div className="flex flex-col gap-1">
            <span className="text-body" style={{color: 'var(--ds-text-secondary)'}}>
              {title}
            </span>
            <span className="text-title-main" style={{fontWeight: 480}}>
              {totalAmount}
            </span>
          </div>
          <button
            className="rounded-full flex items-center justify-center"
            style={{
              width: '32px',
              height: '32px',
              backgroundColor: 'rgba(112, 115, 147, 0.1)',
              color: 'var(--ds-neutral-base-700)',
              border: 'none',
              cursor: 'pointer',
              transition: 'background-color 0.15s',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.backgroundColor = 'rgba(112, 115, 147, 0.15)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.backgroundColor = 'rgba(112, 115, 147, 0.1)'
            }}
            aria-label="More options"
          >
            <Icon icon={faEllipsisVertical} size="small" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div style={{padding: '16px 24px 24px 24px'}}>
        {/* Segmented Control */}
        <div style={{marginBottom: '24px'}}>
          <SegmentedControl
            options={tabs}
            value={activeTab}
            onChange={setActiveTab}
            size="sm"
            aria-label={`${title} view selection`}
          />
        </div>

        {/* Breakdown Table */}
        <div className="flex gap-2">
          {/* Label Column */}
          <div
            className="flex flex-col gap-1"
            style={{width: '180px', flexShrink: 0}}
          >
            <div style={{paddingBottom: '4px', paddingTop: 0}}>
              <span
                className="text-label"
                style={{color: 'var(--ds-text-secondary)', letterSpacing: '0.1px'}}
              >
                {activeTab === 'Sources' ? 'Source' : activeTab}
              </span>
            </div>
            {items.map((item, index) => (
              <div key={index} style={{padding: '4px 0'}}>
                <span
                  className="text-body"
                  style={{color: 'var(--ds-neutral-base-700)'}}
                >
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          {/* Gauge Column */}
          <div className="flex flex-col gap-1 flex-1">
            <div style={{paddingBottom: '4px', paddingTop: 0}}>
              <span
                className="text-label"
                style={{color: 'var(--ds-text-secondary)', letterSpacing: '0.1px'}}
              >
                % of total
              </span>
            </div>
            {(() => {
              // Calculate total sum to normalize all segments to fit within 100%
              const totalPercentage = items.reduce((sum, i) => sum + i.percentage, 0)
              const scale = 100 / totalPercentage

              return items.map((item, index) => {
                const isLast = item.label.toLowerCase().includes('remaining')
                // Calculate normalized width and offset
                const normalizedWidth = item.percentage * scale
                const normalizedOffset =
                  items.slice(0, index).reduce((sum, i) => sum + i.percentage, 0) *
                  scale

                return (
                  <div
                    key={index}
                    className="flex items-center gap-2"
                    style={{padding: '4px 0'}}
                  >
                    <span
                      className="text-body"
                      style={{
                        color: 'var(--ds-text-default)',
                        width: '40px',
                        textAlign: 'right',
                      }}
                    >
                      {item.percentage}%
                    </span>
                    <div
                      className="flex-1 overflow-hidden rounded-full"
                      style={{
                        height: '5px',
                        backgroundColor: 'var(--ds-neutral-base-100)',
                      }}
                    >
                      <div
                        style={{
                          height: '100%',
                          width: `${normalizedWidth}%`,
                          marginLeft: `${normalizedOffset}%`,
                          backgroundColor: isLast
                            ? 'var(--ds-neutral-base-500)'
                            : 'var(--ds-purple-magic-600)',
                          borderRadius: 'inherit',
                          transition: 'width 0.3s ease, margin-left 0.3s ease',
                        }}
                      />
                    </div>
                  </div>
                )
              })
            })()}
          </div>

          {/* Amount Column */}
          <div className="flex flex-col gap-1 items-end" style={{flexShrink: 0}}>
            <div style={{paddingBottom: '4px', paddingTop: 0}}>
              <span
                className="text-label"
                style={{color: 'var(--ds-text-secondary)', letterSpacing: '0.1px'}}
              >
                Amount
              </span>
            </div>
            {items.map((item, index) => (
              <div key={index} style={{padding: '4px 0'}}>
                <span
                  className="text-body"
                  style={{
                    fontVariantNumeric: 'tabular-nums',
                    color: 'var(--ds-neutral-base-700)',
                  }}
                >
                  {formatAmount(item.amount)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

interface InsightsBreakdownProps {
  moneyInTotal: string
  moneyOutTotal: string
  moneyInItems?: BreakdownItem[]
  moneyOutItems?: BreakdownItem[]
}

const InsightsBreakdown: React.FC<InsightsBreakdownProps> = ({
  moneyInTotal,
  moneyOutTotal,
  moneyInItems,
  moneyOutItems,
}) => {
  // Money In - Sources tab
  const moneyInSources: BreakdownItem[] = moneyInItems || [
    {label: 'Gourmet Haven', percentage: 38, amount: 1725},
    {label: 'Culinary Delights', percentage: 31, amount: 5365},
    {label: 'Taste Buds Bistro', percentage: 23, amount: 1224},
    {label: 'Savory Spot', percentage: 21, amount: 9714},
    {label: 'Epicurean Eats', percentage: 19, amount: 7018},
    {label: 'Flavor Town', percentage: 16, amount: 254},
    {label: 'Dine Divine', percentage: 10, amount: 8956},
    {label: 'Remaining sources', percentage: 29, amount: 18956},
  ]

  // Money In - Category tab
  const moneyInCategories: BreakdownItem[] = [
    {label: 'Revenue', percentage: 72, amount: 38500},
    {label: 'Interest Earned', percentage: 12, amount: 6420},
    {label: 'Financing Proceeds', percentage: 8, amount: 4280},
    {label: 'Transfer', percentage: 5, amount: 2675},
    {label: 'Remaining categories', percentage: 3, amount: 1605},
  ]

  // Money Out - Category tab
  const moneyOutCategories: BreakdownItem[] = moneyOutItems || [
    {label: 'Payroll', percentage: 38, amount: 12500},
    {label: 'Rent & Utilities', percentage: 31, amount: 9345},
    {label: 'Inventory & Materials', percentage: 23, amount: 6789},
    {label: 'Travel & Transportation', percentage: 21, amount: 13678},
    {label: 'Software & Subscriptions', percentage: 19, amount: 14234},
    {label: 'Insurance', percentage: 16, amount: 11890},
    {label: 'Marketing & Advertising', percentage: 10, amount: 7123},
    {label: 'Remaining categories', percentage: 29, amount: 10456},
  ]

  // Money Out - GL Code tab
  const moneyOutGLCodes: BreakdownItem[] = [
    {label: '6100 - Salaries & Wages', percentage: 35, amount: 28750},
    {label: '6200 - Rent Expense', percentage: 18, amount: 14780},
    {label: '5100 - Cost of Goods', percentage: 15, amount: 12320},
    {label: '6300 - Utilities', percentage: 8, amount: 6570},
    {label: '6400 - Insurance', percentage: 7, amount: 5750},
    {label: '6500 - Professional Fees', percentage: 6, amount: 4930},
    {label: 'Remaining GL codes', percentage: 11, amount: 9035},
  ]

  // Money Out - Recipient tab
  const moneyOutRecipients: BreakdownItem[] = [
    {label: 'Acme Supplies Co.', percentage: 22, amount: 18070},
    {label: 'Metro Property Mgmt', percentage: 18, amount: 14780},
    {label: 'TechServ Solutions', percentage: 14, amount: 11500},
    {label: 'City Power & Light', percentage: 10, amount: 8215},
    {label: 'SafeGuard Insurance', percentage: 8, amount: 6570},
    {label: 'Express Logistics', percentage: 7, amount: 5750},
    {label: 'CloudHost Inc.', percentage: 6, amount: 4930},
    {label: 'Remaining recipients', percentage: 15, amount: 12320},
  ]

  const moneyInItemsByTab: Record<string, BreakdownItem[]> = {
    Sources: moneyInSources,
    Category: moneyInCategories,
  }

  const moneyOutItemsByTab: Record<string, BreakdownItem[]> = {
    Category: moneyOutCategories,
    'GL Code': moneyOutGLCodes,
    Recipient: moneyOutRecipients,
  }

  return (
    <div className="flex gap-6 items-stretch" style={{paddingTop: '32px'}}>
      <BreakdownModule
        title="Money In"
        totalAmount={moneyInTotal}
        tabs={['Sources', 'Category']}
        itemsByTab={moneyInItemsByTab}
        isNegative={false}
      />
      <BreakdownModule
        title="Money Out"
        totalAmount={moneyOutTotal}
        tabs={['Category', 'GL Code', 'Recipient']}
        itemsByTab={moneyOutItemsByTab}
        isNegative
      />
    </div>
  )
}

export default InsightsBreakdown
