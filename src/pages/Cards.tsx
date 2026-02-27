import {Icon} from '@/components/ui/icon'
import DSButton from '@/design-system/DSButton/DSButton'
import {DSDropdownChip} from '@/design-system/DSChip/Variants/DSDropdownChip/DSDropdownChip'
import DSLink from '@/design-system/DSLink/DSLink'
import DSPageHeader from '@/design-system/DSPageHeader/DSPageHeader'
import DSPaymentCard from '@/design-system/DSPaymentCard/DSPaymentCard'
import type {TDSPaymentCardVariant} from '@/design-system/DSPaymentCard/types'
import DSTabBar from '@/design-system/DSTabBar/DSTabBar'
import DSTable from '@/design-system/DSTable'
import {faBarsFilter, faCopy} from '@fortawesome/pro-regular-svg-icons'
import {
  faChevronDown,
  faChevronRight,
  faList,
  faPencil,
  faPlus,
  faSnowflake,
  faUsers,
  faXmark,
} from '@fortawesome/pro-solid-svg-icons'
import classnames from 'classnames'
import {useMemo, useRef, useState} from 'react'
import {useNavigate} from 'react-router-dom'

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
  fullNumber: string
  expiryMonth: string
  expiryYear: string
  cvc: string
  billingAddress: {
    street: string
    city: string
    state: string
    zip: string
  }
}

// Sort types
type SortColumn = 'cardholder' | 'card' | 'spentThisMonth' | 'type' | 'account'
type SortDirection = 'asc' | 'desc' | false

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
    fullNumber: '4242424242424521',
    expiryMonth: '09',
    expiryYear: '27',
    cvc: '482',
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
    fullNumber: '4242424242428934',
    expiryMonth: '03',
    expiryYear: '28',
    cvc: '715',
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
    fullNumber: '4242424242422156',
    expiryMonth: '11',
    expiryYear: '26',
    cvc: '390',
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
    fullNumber: '4242424242427743',
    expiryMonth: '06',
    expiryYear: '29',
    cvc: '528',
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
    fullNumber: '4242424242423367',
    expiryMonth: '01',
    expiryYear: '28',
    cvc: '641',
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
    fullNumber: '4242424242429012',
    expiryMonth: '12',
    expiryYear: '27',
    cvc: '173',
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
    type: 'Virtual Credit',
    account: 'AP',
    accountNumber: '',
    fullNumber: '5555555555555589',
    expiryMonth: '08',
    expiryYear: '26',
    cvc: '294',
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
    type: 'Physical Credit',
    account: 'Ops / Payroll',
    accountNumber: '',
    fullNumber: '5555555555551234',
    expiryMonth: '04',
    expiryYear: '29',
    cvc: '867',
    billingAddress: {
      street: '660 Mission St Floor 4',
      city: 'San Francisco',
      state: 'CA',
      zip: '94105',
    },
  },
  {
    id: '9',
    cardholder: 'Rachel Adams',
    cardName: 'Finance Card',
    card: '•••• 6601',
    nickname: 'Vendor Payments',
    spentThisMonth: 12450.0,
    monthlyLimit: 200000,
    type: 'Virtual Credit',
    account: 'Checking',
    accountNumber: '••0297',
    fullNumber: '5555555555556601',
    expiryMonth: '07',
    expiryYear: '28',
    cvc: '456',
    billingAddress: {
      street: '660 Mission St Floor 4',
      city: 'San Francisco',
      state: 'CA',
      zip: '94105',
    },
  },
]

const cardTypeToVariant = (type: string): TDSPaymentCardVariant => {
  switch (type) {
    case 'Physical Credit':
      return 'creditPhysical'
    case 'Virtual Credit':
      return 'creditVirtual'
    case 'Physical Debit':
      return 'debitPhysical'
    default:
      return 'debitVirtual'
  }
}

export function Cards() {
  const navigate = useNavigate()
  const lastRowRef = useRef<Card | null>(null)
  const [selectedCard, setSelectedCard] = useState<Card | null>(null)
  const [activeTab, setActiveTab] = useState<'manage' | 'subscriptions'>('manage')
  const [sortColumn, setSortColumn] = useState<SortColumn>('cardholder')
  const [sortDirection, setSortDirection] = useState<SortDirection>(false)

  const panelOpen = selectedCard !== null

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

  // --- Sort helpers ---
  const handleSort = (column: SortColumn) => (mode: 'asc' | 'desc' | false) => {
    setSortColumn(column)
    setSortDirection(mode)
  }

  const sortedFor = (column: SortColumn): 'asc' | 'desc' | false => {
    return sortColumn === column ? sortDirection : false
  }

  // Sort data
  const sortedCards = useMemo(() => {
    if (sortDirection === false) {
      return cardsData
    }

    return [...cardsData].sort((a, b) => {
      let comparison = 0

      switch (sortColumn) {
        case 'cardholder':
          comparison = a.cardholder.localeCompare(b.cardholder)
          break
        case 'card':
          comparison = a.card.localeCompare(b.card)
          break
        case 'spentThisMonth':
          comparison = a.spentThisMonth - b.spentThisMonth
          break
        case 'type':
          comparison = a.type.localeCompare(b.type)
          break
        case 'account':
          comparison = a.account.localeCompare(b.account)
          break
        default:
          comparison = 0
      }

      return sortDirection === 'asc' ? comparison : -comparison
    })
  }, [sortColumn, sortDirection])

  // --- Detail panel ---
  const closePanel = () => setSelectedCard(null)

  // Keep last row for exit animation
  if (selectedCard) {
    lastRowRef.current = selectedCard
  }
  const displayRow = selectedCard ?? lastRowRef.current

  const available = displayRow
    ? displayRow.monthlyLimit - displayRow.spentThisMonth
    : 0
  const spendPercentage = displayRow
    ? (displayRow.spentThisMonth / displayRow.monthlyLimit) * 100
    : 0

  const transformValue = panelOpen
    ? 'translateX(0)'
    : 'translateX(calc(100% + 32px))'

  return (
    <div className="h-full flex flex-col items-center">
      <div className="w-full flex flex-col" style={{maxWidth: 1080}}>
        {/* Header: Title + Create card button */}
        <div style={{paddingTop: 24, paddingBottom: 4}}>
          <DSPageHeader
            title="Cards"
            alternateControl={
              <DSButton
                variant={{
                  style: 'tertiary',
                  size: 'small',
                  icon: {icon: faUsers, side: 'left'},
                }}
                onClick={() => navigate('/cards/teams')}
              >
                Cards for Teams
              </DSButton>
            }
            mainControl={
              <DSButton
                variant={{
                  style: 'secondary',
                  size: 'small',
                  icon: {icon: faPlus, side: 'left'},
                }}
              >
                Create card
              </DSButton>
            }
          />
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
          <DSDropdownChip decorativeIcon={faBarsFilter} label="Add filter" />
          <span className="text-body" style={{color: 'var(--ds-text-tertiary)'}}>
            No filters applied
          </span>
        </div>

        {/* Table */}
        <div className="flex-1 overflow-auto">
          <DSTable caption="Cards">
            <DSTable.Head>
              <DSTable.HeadCell.Sortable
                sorted={sortedFor('cardholder')}
                onSort={handleSort('cardholder')}
              >
                Cardholder
              </DSTable.HeadCell.Sortable>
              <DSTable.HeadCell.Sortable
                sorted={sortedFor('card')}
                onSort={handleSort('card')}
              >
                Card
              </DSTable.HeadCell.Sortable>
              <DSTable.HeadCell.Sortable
                alignment="end"
                sorted={sortedFor('spentThisMonth')}
                onSort={handleSort('spentThisMonth')}
              >
                Spent this month
              </DSTable.HeadCell.Sortable>
              <DSTable.HeadCell.Sortable
                sorted={sortedFor('type')}
                onSort={handleSort('type')}
              >
                Type
              </DSTable.HeadCell.Sortable>
              <DSTable.HeadCell.Sortable
                sorted={sortedFor('account')}
                onSort={handleSort('account')}
              >
                Account
              </DSTable.HeadCell.Sortable>
            </DSTable.Head>

            <DSTable.Body>
              {sortedCards.length === 0 ? (
                <DSTable.Row id="empty-row">
                  <DSTable.Cell alignment="center">
                    <span className="text-body">No cards found</span>
                  </DSTable.Cell>
                </DSTable.Row>
              ) : (
                sortedCards.map(card => (
                  <DSTable.Row
                    key={card.id}
                    id={`card-${card.id}`}
                    type="dialog"
                    selected={selectedCard?.id === card.id}
                    onClick={() => setSelectedCard(card)}
                  >
                    <DSTable.Cell.Text>{card.cardholder}</DSTable.Cell.Text>
                    <DSTable.Cell.Text subLabel={card.nickname}>
                      {card.card}
                    </DSTable.Cell.Text>
                    <DSTable.Cell.Amount
                      alignment="end"
                      dollars={-Math.abs(card.spentThisMonth)}
                    />
                    <DSTable.Cell.Text>{card.type}</DSTable.Cell.Text>
                    <DSTable.Cell.Text>{card.account}</DSTable.Cell.Text>
                  </DSTable.Row>
                ))
              )}
            </DSTable.Body>
          </DSTable>
        </div>
      </div>

      {/* Custom detail panel (fixed position, page-level) */}
      <div
        className={classnames(
          'detail-panel flex flex-col overflow-hidden rounded-lg',
          !panelOpen ? 'pointer-events-none' : '',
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
                onClick={closePanel}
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
                    style={{
                      color: 'var(--ds-text-secondary)',
                    }}
                  >
                    {displayRow.cardholder}
                  </span>
                  <span
                    className="text-body"
                    style={{
                      color: 'var(--ds-text-secondary)',
                    }}
                  >
                    Spent this month
                  </span>
                </div>

                {/* Progress bar */}
                <div
                  className="w-full rounded-sm mb-2 overflow-hidden"
                  style={{
                    height: 12,
                    backgroundColor: 'var(--ds-neutral-base-200)',
                  }}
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
                    icon={{
                      definition: faChevronRight,
                      position: 'left',
                    }}
                  >
                    Show details
                  </DSLink>
                  <span
                    className="text-body"
                    style={{
                      color: 'var(--ds-text-secondary)',
                    }}
                  >
                    {formatCurrency(available, false)} available ·{' '}
                    {formatCurrency(displayRow.monthlyLimit, false)} limit
                  </span>
                </div>
              </div>

              {/* Card visual */}
              <div className="flex justify-center px-6 pb-4">
                <DSPaymentCard
                  variant={cardTypeToVariant(displayRow.type)}
                  lastFour={displayRow.card.slice(-4)}
                  status="active"
                  revealData={{
                    fullNumber: displayRow.fullNumber,
                    expiryMonth: displayRow.expiryMonth,
                    expiryYear: displayRow.expiryYear,
                    cvc: displayRow.cvc,
                  }}
                />
              </div>

              {/* Action buttons */}
              <div className="px-6 pb-4">
                <div className="flex items-center gap-2">
                  <DSButton
                    variant={{
                      style: 'secondary',
                      size: 'small',
                      icon: {
                        icon: faSnowflake,
                        side: 'left',
                      },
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
                      icon: {
                        icon: faChevronDown,
                        side: 'right',
                      },
                    }}
                  >
                    More
                  </DSButton>
                </div>
              </div>

              {/* Separator */}
              <div
                className="mx-6"
                style={{
                  height: 1,
                  backgroundColor: 'var(--ds-border-default)',
                }}
              />

              {/* Details section */}
              <div className="p-6 flex flex-col gap-4">
                {/* Monthly spend limit */}
                <div className="flex items-center justify-between">
                  <span
                    className="text-body"
                    style={{
                      color: 'var(--ds-text-default)',
                    }}
                  >
                    Monthly spend limit
                  </span>
                  <div className="flex items-center gap-2">
                    <Icon
                      icon={faPencil}
                      size="small"
                      style={{
                        color: 'var(--ds-icon-secondary)',
                      }}
                    />
                    <span
                      className="text-body tabular-nums"
                      style={{
                        color: 'var(--ds-text-default)',
                      }}
                    >
                      {formatCurrency(displayRow.monthlyLimit)}
                    </span>
                  </div>
                </div>

                {/* Account */}
                <div className="flex items-center justify-between">
                  <span
                    className="text-body"
                    style={{
                      color: 'var(--ds-text-default)',
                    }}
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
                    style={{
                      color: 'var(--ds-text-default)',
                    }}
                  >
                    Card type
                  </span>
                  <span
                    className="text-body"
                    style={{
                      color: 'var(--ds-text-default)',
                    }}
                  >
                    {displayRow.type}
                  </span>
                </div>
              </div>

              {/* Separator */}
              <div
                className="mx-6"
                style={{
                  height: 1,
                  backgroundColor: 'var(--ds-border-default)',
                }}
              />

              {/* Billing address section */}
              <div className="p-6">
                <div className="flex items-center gap-2 mb-2">
                  <span
                    className="text-body"
                    style={{
                      color: 'var(--ds-text-secondary)',
                    }}
                  >
                    Billing address
                  </span>
                  <Icon
                    icon={faCopy}
                    size="small"
                    style={{
                      color: 'var(--ds-icon-secondary)',
                    }}
                  />
                </div>
                <div className="flex flex-col">
                  <span
                    className="text-body"
                    style={{
                      color: 'var(--ds-text-default)',
                    }}
                  >
                    {displayRow.billingAddress.street}
                  </span>
                  <span
                    className="text-body"
                    style={{
                      color: 'var(--ds-text-default)',
                    }}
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
    </div>
  )
}
