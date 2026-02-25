'use client'

import {Icon} from '@/components/ui/icon'
import DSButton from '@/design-system/DSButton/DSButton'
import DSCombobox from '@/design-system/DSCombobox/DSCombobox'
import type {IDSComboboxOption} from '@/design-system/DSCombobox/types'
import type {Transaction} from '@/types'
import {faFile} from '@fortawesome/pro-regular-svg-icons'
import {faCircleCheck, faLink} from '@fortawesome/pro-solid-svg-icons'
import classnames from 'classnames'
import React from 'react'
import {OverlayPanel} from './OverlayPanel'

// ============================================================================
// Option Data
// ============================================================================

const categoryOptions: IDSComboboxOption<string>[] = [
  {value: 'grocery', label: 'Grocery'},
  {value: 'software', label: 'Software'},
  {value: 'marketing', label: 'Marketing'},
  {value: 'payroll', label: 'Payroll'},
  {value: 'office-supplies', label: 'Office Supplies'},
  {value: 'utilities', label: 'Utilities'},
  {value: 'professional-services', label: 'Professional Services'},
  {value: 'equipment', label: 'Equipment'},
  {value: 'other-travel', label: 'Other Travel'},
]

// ============================================================================
// Types
// ============================================================================

export interface TransactionDetailPanelProps {
  /** The transaction to display */
  transaction: Transaction | null
  /** Whether the panel is open */
  isOpen: boolean
  /** Callback when the panel should close */
  onClose: () => void
  /** Additional className */
  className?: string
  /** Account type mapping function */
  getAccountType?: (accountId: string) => string
  /** Method type mapping function */
  getMethod?: (transaction: Transaction) => string
  /** Category options to use in the combobox */
  categoryOptions?: IDSComboboxOption<string>[]
  /** Current category value for the transaction */
  categoryValue?: string
  /** Callback when category changes */
  onCategoryChange?: (transactionId: string, category: string) => void
}

// ============================================================================
// Helper Components
// ============================================================================

interface MoneyAmountHeadlineProps {
  amount: number
  className?: string
}

function MoneyAmountHeadline({amount, className}: MoneyAmountHeadlineProps) {
  const isPositive = amount >= 0
  const absAmount = Math.abs(amount)
  const totalCents = Math.round(absAmount * 100)
  const dollars = Math.floor(totalCents / 100)
  const cents = String(totalCents % 100).padStart(2, '0')
  const formattedDollars = dollars.toLocaleString('en-US')
  const prefix = isPositive ? '' : '−'

  return (
    <span
      className={classnames(
        'text-title-main font-display tabular-nums whitespace-nowrap',
        className,
      )}
      style={{
        color: isPositive ? 'var(--ds-green-magic-600)' : 'var(--ds-text-title)',
      }}
    >
      <span>{prefix}$</span>
      <span>{formattedDollars}</span>
      <span
        className="text-body-sm-demi align-top"
        style={{
          position: 'relative',
          top: '2px',
        }}
      >
        .{cents}
      </span>
    </span>
  )
}

function FieldLabel({children}: {children: React.ReactNode}) {
  return (
    <label className="text-label" style={{color: 'var(--ds-text-secondary)'}}>
      {children}
    </label>
  )
}

function FieldValue({children}: {children: React.ReactNode}) {
  return (
    <div className="text-body-sm" style={{color: 'var(--ds-text-default)'}}>
      {children}
    </div>
  )
}

// ============================================================================
// Timeline Components
// ============================================================================

interface TimelineStepProps {
  type: 'first' | 'last'
  title: string
  datetime: string
  attribution?: string
}

function TimelineStep({type, title, datetime, attribution}: TimelineStepProps) {
  return (
    <div className="flex gap-4 items-start w-full">
      {/* Progress indicator */}
      <div className="flex flex-col items-center shrink-0">
        {type === 'first' ? (
          <>
            <div
              className="flex items-start"
              style={{paddingTop: 2, paddingBottom: 2}}
            >
              <div
                className="rounded-full"
                style={{
                  width: 8,
                  height: 8,
                  backgroundColor: 'var(--ds-icon-primary)',
                }}
              />
            </div>
            <div
              style={{
                width: 2,
                flex: 1,
                minHeight: 16,
                backgroundColor: 'var(--ds-icon-primary)',
              }}
            />
          </>
        ) : (
          <>
            <div
              style={{
                width: 2,
                height: 16,
                backgroundColor: 'var(--ds-border-default)',
              }}
            />
            <div
              className="flex items-start"
              style={{paddingTop: 2, paddingBottom: 2}}
            >
              <div style={{width: 8, height: 11, position: 'relative'}}>
                <svg
                  viewBox="0 0 8 11"
                  fill="none"
                  style={{width: 8, height: 11, display: 'block'}}
                  aria-hidden="true"
                >
                  <path
                    d="M4 0C1.79086 0 0 1.79086 0 4C0 6.5 4 11 4 11C4 11 8 6.5 8 4C8 1.79086 6.20914 0 4 0Z"
                    fill="var(--ds-border-default)"
                  />
                </svg>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Content */}
      <div
        className="flex flex-col flex-1 min-w-0"
        style={{gap: 2, ...(type === 'last' ? {paddingTop: '16px'} : {})}}
      >
        <div
          className="text-body-demi truncate"
          style={{color: 'var(--ds-text-title)'}}
        >
          {title}
        </div>
        <div
          className="flex gap-1 items-start flex-wrap text-tiny"
          style={{
            color: 'var(--ds-text-secondary)',
            letterSpacing: '0.2px',
          }}
        >
          <span>{datetime}</span>
          {attribution && (
            <>
              <span>–</span>
              <div className="flex gap-1">
                <span>Sent by</span>
                <span style={{fontWeight: 480}}>{attribution}</span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

// ============================================================================
// File Attachment Component
// ============================================================================

interface FileAttachmentProps {
  filename: string
  uploaded?: boolean
}

function FileAttachment({filename, uploaded = true}: FileAttachmentProps) {
  return (
    <div
      className="flex items-center gap-3 p-4 rounded-lg border"
      style={{
        borderColor: 'var(--ds-border-default)',
        backgroundColor: 'var(--ds-background-default)',
      }}
    >
      {/* File preview placeholder */}
      <div
        className="rounded-md flex items-center justify-center border"
        style={{
          width: 56,
          height: 72,
          backgroundColor: 'var(--ds-neutral-base-100)',
          borderColor: 'var(--ds-border-default)',
        }}
      >
        <div
          className="text-micro text-center px-1"
          style={{color: 'var(--ds-text-tertiary)'}}
        >
          PDF
        </div>
      </div>

      {/* File info */}
      <div className="flex-1 flex items-center justify-between min-w-0">
        <div className="flex items-center gap-2 min-w-0">
          <Icon
            icon={faFile}
            size="small"
            style={{color: 'var(--ds-icon-secondary)'}}
          />
          <span
            className="text-body-sm truncate"
            style={{color: 'var(--ds-text-default)'}}
          >
            {filename}
          </span>
        </div>
        {uploaded && (
          <Icon
            icon={faCircleCheck}
            size="small"
            style={{color: 'var(--ds-green-magic-600)'}}
          />
        )}
      </div>
    </div>
  )
}

// ============================================================================
// TransactionDetailPanel Component
// ============================================================================

export function TransactionDetailPanel({
  transaction,
  isOpen,
  onClose,
  className,
  getAccountType = id => id,
  categoryOptions: propCategoryOptions,
  categoryValue,
  onCategoryChange,
}: TransactionDetailPanelProps) {
  // Form state
  const [notes, setNotes] = React.useState('')
  const [internalCategory, setInternalCategory] = React.useState('')

  // Reset form when transaction changes
  React.useEffect(() => {
    if (transaction) {
      setNotes('')
      setInternalCategory(transaction.category || '')
    }
  }, [transaction?.id])

  // Handle category change
  const handleCategoryChange = (newValue: string) => {
    setInternalCategory(newValue)
    if (transaction && onCategoryChange) {
      onCategoryChange(transaction.id, newValue)
    }
  }

  const formatDateTime = (dateString: string) => {
    const date = new Date(dateString)
    const month = date.toLocaleDateString('en-US', {month: 'short'})
    const day = date.getDate()
    const time = date
      .toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      })
      .toLowerCase()
    return `${month} ${day} at ${time}`
  }

  // Get transaction direction
  const isIncoming = transaction ? transaction.amount >= 0 : false

  // Determine the category options to use
  const finalCategoryOptions = propCategoryOptions || categoryOptions

  // Header actions for the panel
  const headerActions = (
    <>
      {/* Copy Link */}
      <DSButton
        variant={{
          style: 'tertiary',
          size: 'small',
          icon: {icon: faLink, side: 'center'},
        }}
        aria-label="Copy link"
      >
        Copy link
      </DSButton>

      {/* Divider */}
      <div
        className="h-5 w-px"
        style={{backgroundColor: 'var(--ds-border-default)'}}
      />
    </>
  )

  return (
    <OverlayPanel
      isOpen={isOpen && !!transaction}
      onClose={onClose}
      title={transaction?.merchant || 'Transaction'}
      headerActions={headerActions}
      className={className}
    >
      {transaction && (
        <>
          {/* Hero Section */}
          <div
            className="flex flex-col gap-4"
            style={{
              padding: '24px',
              backgroundColor: 'var(--ds-background-default)',
            }}
          >
            {/* Money Amount */}
            <div className="w-full">
              <MoneyAmountHeadline amount={transaction.amount} />
            </div>

            {/* Timeline */}
            <div className="flex flex-col w-full">
              <TimelineStep
                type="first"
                title={isIncoming ? transaction.merchant : 'Pending'}
                datetime={formatDateTime(transaction.date)}
                attribution="First L."
              />
              <TimelineStep
                type="last"
                title={
                  isIncoming
                    ? getAccountType(transaction.accountId)
                    : `${transaction.merchant} ••1111`
                }
                datetime={formatDateTime(transaction.date)}
                attribution="First L."
              />
            </div>
          </div>

          {/* Fields Section */}
          <div
            className="flex flex-col gap-5"
            style={{
              padding: '24px',
              borderTop: '1px solid var(--ds-border-default)',
              backgroundColor: 'var(--ds-background-default)',
            }}
          >
            {/* Recipient memo */}
            <div className="flex flex-col gap-1">
              <FieldLabel>Recipient memo</FieldLabel>
              <FieldValue>From Mercury Technologies, Inc.</FieldValue>
            </div>

            {/* Category (Custom) */}
            <DSCombobox
              label="Custom"
              value={categoryValue || internalCategory}
              onChange={handleCategoryChange}
              options={finalCategoryOptions}
              placeholder="Select category"
            />

            {/* Notes */}
            <div className="flex flex-col gap-1">
              <FieldLabel>Notes</FieldLabel>
              <textarea
                className="detail-panel-textarea"
                placeholder="Add a note"
                value={notes}
                onChange={e => setNotes(e.target.value)}
                rows={2}
              />
            </div>

            {/* Attachments */}
            <div className="flex flex-col gap-2">
              <FieldLabel>Attachments</FieldLabel>
              <FileAttachment filename="Filename.pdf" uploaded />
            </div>

            {/* Bank description */}
            <div className="flex flex-col gap-1">
              <FieldLabel>Bank description</FieldLabel>
              <FieldValue>
                {transaction.description ||
                  'Send Money transition initiated on Mercury'}
              </FieldValue>
            </div>
          </div>
        </>
      )}
    </OverlayPanel>
  )
}
