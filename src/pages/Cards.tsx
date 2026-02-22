import {Chip} from '@/components/ui/chip'
import {
  DSTable,
  type DSTableColumn,
  type DSTableDetailPanelRenderContext,
} from '@/components/ui/ds-table'
import {Icon} from '@/components/ui/icon'
import DSButton from '@/design-system/DSButton/DSButton'
import DSLink from '@/design-system/DSLink/DSLink'
import DSTabBar from '@/design-system/DSTabBar/DSTabBar'
import {
  faBarsFilter,
  faChevronDown,
  faChevronRight,
  faCopy,
  faList,
  faPencil,
  faPlus,
  faSnowflake,
  faXmark,
} from '@/icons'
import classnames from 'classnames'
import {useRef, useState} from 'react'

// Card data type with additional fields for the detail panel
interface Card {
  id: string
  cardholder: string
  card: string
  cardName: string
  nickname?: string
  spentThisMonth: number
  monthlyLimit: number
  type: string
  account: string
  accountNumber: string
  billingAddress: {
    street: string
    city: string
    state: string
    zip: string
  }
}

// Column definitions
const columns: DSTableColumn<Card>[] = [
  {
    id: 'cardholder',
    header: 'Cardholder',
    accessor: 'cardholder',
    sortable: true,
  },
  {
    id: 'card',
    header: 'Card',
    accessor: 'card',
    sortable: true,
    cell: (value, row) => (
      <span className="text-body">
        <span style={{color: 'var(--ds-text-default)'}}>{value as string}</span>
        {row.nickname && (
          <span style={{color: 'var(--ds-text-secondary)'}}> · {row.nickname}</span>
        )}
      </span>
    ),
  },
  {
    id: 'spentThisMonth',
    header: 'Spent this month',
    accessor: 'spentThisMonth',
    sortable: true,
    cell: value => {
      // This column represents spend, so always display as a negative amount.
      // DSTable will render this using the shared DS money formatter.
      return -Math.abs(value as number)
    },
  },
  {
    id: 'type',
    header: 'Type',
    accessor: 'type',
    sortable: true,
  },
  {
    id: 'account',
    header: 'Account',
    accessor: 'account',
    sortable: true,
  },
]

// Sample card data - accounts match sidebar (Ops / Payroll, AP, Checking ••0297)
const cardsData: Card[] = [
  {
    id: '1',
    cardholder: 'Sarah Chen',
    cardName: 'Office Card',
    card: '•••• 4521',
    nickname: 'Office Supplies',
    spentThisMonth: 10789.0,
    monthlyLimit: 300000,
    type: 'Virtual Debit',
    account: 'Checking',
    accountNumber: '••0297',
    billingAddress: {
      street: '660 Mission St Floor 4',
      city: 'San Francisco',
      state: 'CA',
      zip: '94105',
    },
  },
  {
    id: '2',
    cardholder: 'Marcus Johnson',
    cardName: 'Marketing Card',
    card: '•••• 8934',
    nickname: 'Ad Spend',
    spentThisMonth: 1875.5,
    monthlyLimit: 50000,
    type: 'Virtual Debit',
    account: 'AP',
    accountNumber: '',
    billingAddress: {
      street: '660 Mission St Floor 4',
      city: 'San Francisco',
      state: 'CA',
      zip: '94105',
    },
  },
  {
    id: '3',
    cardholder: 'Emily Rodriguez',
    cardName: 'Engineering Card',
    card: '•••• 2156',
    nickname: 'Cloud Services',
    spentThisMonth: 5420.25,
    monthlyLimit: 100000,
    type: 'Physical Debit',
    account: 'Ops / Payroll',
    accountNumber: '',
    billingAddress: {
      street: '660 Mission St Floor 4',
      city: 'San Francisco',
      state: 'CA',
      zip: '94105',
    },
  },
  {
    id: '4',
    cardholder: 'David Kim',
    cardName: 'Sales Card',
    card: '•••• 7743',
    spentThisMonth: 890.0,
    monthlyLimit: 25000,
    type: 'Virtual Debit',
    account: 'AP',
    accountNumber: '',
    billingAddress: {
      street: '660 Mission St Floor 4',
      city: 'San Francisco',
      state: 'CA',
      zip: '94105',
    },
  },
  {
    id: '5',
    cardholder: 'Amanda Foster',
    cardName: 'Operations Card',
    card: '•••• 3367',
    nickname: 'Team Expenses',
    spentThisMonth: 2100.75,
    monthlyLimit: 75000,
    type: 'Physical Debit',
    account: 'Ops / Payroll',
    accountNumber: '',
    billingAddress: {
      street: '660 Mission St Floor 4',
      city: 'San Francisco',
      state: 'CA',
      zip: '94105',
    },
  },
  {
    id: '6',
    cardholder: 'James Wilson',
    cardName: 'Executive Card',
    card: '•••• 9012',
    nickname: 'Travel & Entertainment',
    spentThisMonth: 4500.0,
    monthlyLimit: 500000,
    type: 'Virtual Debit',
    account: 'Checking',
    accountNumber: '••0297',
    billingAddress: {
      street: '660 Mission St Floor 4',
      city: 'San Francisco',
      state: 'CA',
      zip: '94105',
    },
  },
  {
    id: '7',
    cardholder: 'Lisa Park',
    cardName: 'CS Card',
    card: '•••• 5589',
    spentThisMonth: 675.3,
    monthlyLimit: 15000,
    type: 'Physical Debit',
    account: 'AP',
    accountNumber: '',
    billingAddress: {
      street: '660 Mission St Floor 4',
      city: 'San Francisco',
      state: 'CA',
      zip: '94105',
    },
  },
  {
    id: '8',
    cardholder: 'Michael Torres',
    cardName: 'Dev Card',
    card: '•••• 1234',
    nickname: 'Software Licenses',
    spentThisMonth: 3890.0,
    monthlyLimit: 100000,
    type: 'Virtual Debit',
    account: 'Ops / Payroll',
    accountNumber: '',
    billingAddress: {
      street: '660 Mission St Floor 4',
      city: 'San Francisco',
      state: 'CA',
      zip: '94105',
    },
  },
]

export function Cards() {
  const lastRowRef = useRef<Card | null>(null)

  const filteredCards = cardsData

  // Format currency for display
  const formatCurrency = (amount: number, showCents = true) => {
    if (showCents) {
      return `$${amount.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`
    }
    // Format as compact (e.g., $289.2k)
    if (amount >= 1000) {
      const k = amount / 1000
      return `$${k.toLocaleString('en-US', {maximumFractionDigits: 1})}k`
    }
    return `$${amount.toLocaleString('en-US')}`
  }

  // Shadow style matching Figma L4 - Dialog
  const shadowStyle = {
    boxShadow:
      '0px 0px 2px 0px rgba(175, 178, 206, 0.65), 0px 0px 3px 0px rgba(0, 0, 0, 0.09), 0px 12px 16px 0px rgba(0, 0, 0, 0.01), 0px 22px 28px 0px rgba(0, 0, 0, 0.04)',
  }

  const renderCardDetailPanel = ({
    row,
    isOpen,
    close,
  }: DSTableDetailPanelRenderContext<Card>) => {
    // Keep the last opened row around so we can animate the panel out while still showing content.
    if (row) lastRowRef.current = row
    const displayRow = row ?? lastRowRef.current

    const available = displayRow
      ? displayRow.monthlyLimit - displayRow.spentThisMonth
      : 0
    const spendPercentage = displayRow
      ? (displayRow.spentThisMonth / displayRow.monthlyLimit) * 100
      : 0

    const transformValue = isOpen ? 'translateX(0)' : 'translateX(calc(100% + 32px))'

    return (
      <div
        className={classnames(
          'detail-panel flex flex-col overflow-hidden rounded-lg',
          !isOpen ? 'pointer-events-none' : '',
        )}
        style={{
          position: 'fixed',
          top: 'calc(var(--ds-top-nav-height) + 16px)',
          bottom: 16,
          right: 16,
          width: 400,
          zIndex: 60,
          backgroundColor: 'var(--ds-background-default)',
          transform: transformValue,
          ...shadowStyle,
        }}
      >
        {displayRow && (
          <>
            {/* Close button row */}
            <div className="flex justify-end" style={{padding: '8px 8px 0'}}>
              <DSButton
                variant={{
                  style: 'tertiary',
                  size: 'small',
                  icon: {icon: faXmark, side: 'center'},
                }}
                onClick={close}
                aria-label="Close panel"
              >
                Close panel
              </DSButton>
            </div>

            {/* Scrollable content */}
            <div className="flex-1 overflow-y-auto">
              {/* Header section */}
              <div style={{padding: '0 24px 16px'}}>
                {/* Card name and amount row */}
                <div className="flex items-start justify-between mb-1">
                  <span
                    className="text-body-lg-demi"
                    style={{color: 'var(--ds-text-default)'}}
                  >
                    {displayRow.cardName}
                  </span>
                  <span
                    className="text-body-lg-demi tabular-nums"
                    style={{color: 'var(--ds-text-default)'}}
                  >
                    {formatCurrency(displayRow.spentThisMonth)}
                  </span>
                </div>

                {/* Cardholder and label row */}
                <div className="flex items-center justify-between mb-3">
                  <span
                    className="text-body"
                    style={{color: 'var(--ds-text-secondary)'}}
                  >
                    {displayRow.cardholder}
                  </span>
                  <span
                    className="text-body"
                    style={{color: 'var(--ds-text-secondary)'}}
                  >
                    Spent this month
                  </span>
                </div>

                {/* Progress bar */}
                <div
                  className="w-full rounded-sm mb-2 overflow-hidden"
                  style={{height: 12, backgroundColor: 'var(--ds-neutral-base-200)'}}
                >
                  <div
                    className="rounded-sm"
                    style={{
                      width: `${Math.min(spendPercentage, 100)}%`,
                      minWidth: spendPercentage > 0 ? 6 : 0,
                      height: '100%',
                      backgroundColor: 'var(--ds-icon-primary)',
                    }}
                  />
                </div>

                {/* Show details and available */}
                <div className="flex items-center justify-between">
                  <DSLink
                    variant="secondary"
                    icon={{definition: faChevronRight, position: 'left'}}
                  >
                    Show details
                  </DSLink>
                  <span
                    className="text-body"
                    style={{color: 'var(--ds-text-secondary)'}}
                  >
                    {formatCurrency(available, false)} available ·{' '}
                    {formatCurrency(displayRow.monthlyLimit, false)} limit
                  </span>
                </div>
              </div>

              {/* Card visual placeholder */}
              <div className="px-6 pb-4">
                <div
                  className="rounded-lg border p-6"
                  style={{
                    borderColor: 'var(--ds-border-default)',
                    backgroundColor: 'var(--ds-background-default)',
                    aspectRatio: '1.586',
                  }}
                >
                  <div className="flex flex-col h-full justify-between">
                    {/* Top row - chip and mastercard logo */}
                    <div className="flex items-start justify-between">
                      {/* Chip placeholder */}
                      <div
                        className="rounded-md border"
                        style={{
                          width: 48,
                          height: 36,
                          borderColor: 'var(--ds-border-default)',
                          backgroundColor: 'var(--ds-neutral-base-100)',
                        }}
                      />
                      {/* Mastercard logo placeholder */}
                      <div
                        className="flex items-center gap-0"
                        style={{marginTop: -8}}
                      >
                        <div
                          className="rounded-full"
                          style={{
                            width: 32,
                            height: 32,
                            backgroundColor: 'var(--ds-neutral-base-400)',
                          }}
                        />
                        <div
                          className="rounded-full"
                          style={{
                            width: 32,
                            height: 32,
                            backgroundColor: 'var(--ds-neutral-base-300)',
                            marginLeft: -12,
                          }}
                        />
                      </div>
                    </div>

                    {/* Bottom row - card number and pattern */}
                    <div className="flex items-end justify-between">
                      <div className="flex flex-col gap-1">
                        <span
                          className="text-body tabular-nums"
                          style={{
                            color: 'var(--ds-text-secondary)',
                            letterSpacing: '2px',
                          }}
                        >
                          •••• •••• •••• {displayRow.card.slice(-4)}
                        </span>
                        <div className="flex items-center gap-6">
                          <span
                            className="text-label"
                            style={{color: 'var(--ds-text-tertiary)'}}
                          >
                            Exp ••/••
                          </span>
                          <span
                            className="text-label"
                            style={{color: 'var(--ds-text-tertiary)'}}
                          >
                            CVC •••
                          </span>
                        </div>
                      </div>
                      {/* Pattern placeholder */}
                      <div
                        className="rounded-full"
                        style={{
                          width: 48,
                          height: 48,
                          border: '2px solid var(--ds-border-default)',
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <div className="px-6 pb-4">
                <div className="flex items-center gap-2">
                  <DSButton
                    variant={{
                      style: 'secondary',
                      size: 'small',
                      icon: {icon: faSnowflake, side: 'left'},
                    }}
                  >
                    Freeze
                  </DSButton>
                  <DSButton
                    variant={{
                      style: 'secondary',
                      size: 'small',
                      icon: {icon: faList, side: 'left'},
                    }}
                  >
                    Transactions
                  </DSButton>
                  <DSButton
                    variant={{
                      style: 'secondary',
                      size: 'small',
                      icon: {icon: faChevronDown, side: 'right'},
                    }}
                  >
                    More
                  </DSButton>
                </div>
              </div>

              {/* Separator */}
              <div
                className="mx-6"
                style={{height: 1, backgroundColor: 'var(--ds-border-default)'}}
              />

              {/* Details section */}
              <div className="p-6 flex flex-col gap-4">
                {/* Monthly spend limit */}
                <div className="flex items-center justify-between">
                  <span
                    className="text-body"
                    style={{color: 'var(--ds-text-default)'}}
                  >
                    Monthly spend limit
                  </span>
                  <div className="flex items-center gap-2">
                    <Icon
                      icon={faPencil}
                      size="small"
                      style={{color: 'var(--ds-icon-secondary)'}}
                    />
                    <span
                      className="text-body tabular-nums"
                      style={{color: 'var(--ds-text-default)'}}
                    >
                      {formatCurrency(displayRow.monthlyLimit)}
                    </span>
                  </div>
                </div>

                {/* Account */}
                <div className="flex items-center justify-between">
                  <span
                    className="text-body"
                    style={{color: 'var(--ds-text-default)'}}
                  >
                    Account
                  </span>
                  <span
                    className="text-body"
                    style={{
                      color: 'var(--ds-text-default)',
                      textDecoration: 'underline',
                      textUnderlineOffset: '2px',
                    }}
                  >
                    {displayRow.account}
                    {displayRow.accountNumber ? ` ${displayRow.accountNumber}` : ''}
                  </span>
                </div>

                {/* Card type */}
                <div className="flex items-center justify-between">
                  <span
                    className="text-body"
                    style={{color: 'var(--ds-text-default)'}}
                  >
                    Card type
                  </span>
                  <span
                    className="text-body"
                    style={{color: 'var(--ds-text-default)'}}
                  >
                    {displayRow.type}
                  </span>
                </div>
              </div>

              {/* Separator */}
              <div
                className="mx-6"
                style={{height: 1, backgroundColor: 'var(--ds-border-default)'}}
              />

              {/* Billing address section */}
              <div className="p-6">
                <div className="flex items-center gap-2 mb-2">
                  <span
                    className="text-body"
                    style={{color: 'var(--ds-text-secondary)'}}
                  >
                    Billing address
                  </span>
                  <Icon
                    icon={faCopy}
                    size="small"
                    style={{color: 'var(--ds-icon-secondary)'}}
                  />
                </div>
                <div className="flex flex-col">
                  <span
                    className="text-body"
                    style={{color: 'var(--ds-text-default)'}}
                  >
                    {displayRow.billingAddress.street}
                  </span>
                  <span
                    className="text-body"
                    style={{color: 'var(--ds-text-default)'}}
                  >
                    {displayRow.billingAddress.city},{' '}
                    {displayRow.billingAddress.state} {displayRow.billingAddress.zip}
                  </span>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    )
  }

  const [activeTab, setActiveTab] = useState<'manage' | 'subscriptions'>('manage')

  return (
    <div className="h-full flex flex-col items-center">
      <div className="w-full flex flex-col" style={{maxWidth: 1080}}>
        {/* Header: Title + Create card button */}
        <div
          className="flex items-center justify-between"
          style={{paddingTop: 24, paddingBottom: 20}}
        >
          <h1 className="text-title-main" style={{margin: 0}}>
            Cards
          </h1>
          <DSButton
            variant={{
              style: 'secondary',
              size: 'small',
              icon: {icon: faPlus, side: 'left'},
            }}
          >
            Create card
          </DSButton>
        </div>

        {/* Tabs */}
        <div style={{marginBottom: 16}}>
          <DSTabBar
            orderedHumanChoices={{
              manage: 'Manage',
              subscriptions: 'Subscriptions',
            }}
            selected={activeTab}
            onSelect={setActiveTab}
          />
        </div>

        {/* Filter row */}
        <div
          className="flex items-center gap-3"
          style={{paddingTop: 16, paddingBottom: 16}}
        >
          <Chip
            leadingIcon={
              <Icon icon={faBarsFilter} size="small" style={{color: 'inherit'}} />
            }
            label="Add filter"
            trailingAction="dropdown"
          />
          <span className="text-body" style={{color: 'var(--ds-text-tertiary)'}}>
            No filters applied
          </span>
        </div>

        {/* Table */}
        <div className="flex-1 overflow-auto">
          <DSTable
            columns={columns}
            data={filteredCards}
            getRowKey={row => row.id}
            variant="fullWidth"
            emptyMessage="No cards found"
            renderDetailPanel={renderCardDetailPanel}
          />
        </div>
      </div>
    </div>
  )
}
