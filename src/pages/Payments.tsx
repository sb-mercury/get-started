import {Icon} from '@/components/ui/icon'
import paymentsData from '@/data/payments.json'
import DSBadge from '@/design-system/DSBadge/DSBadge'
import type {TDSBadgeType} from '@/design-system/DSBadge/DSBadge'
import DSButton from '@/design-system/DSButton/DSButton'
import DSHStack from '@/design-system/DSHStack/DSHStack'
import DSMoneyAmount from '@/design-system/DSMoneyAmount/DSMoneyAmount'
import DSPageHeader from '@/design-system/DSPageHeader/DSPageHeader'
import DSTabBar from '@/design-system/DSTabBar/DSTabBar'
import DSTable from '@/design-system/DSTable'
import DSText from '@/design-system/DSText/DSText'
import {useFlow} from '@/features/flows'
import {
  StatusFilterDropdown,
  type PaymentStatusFilter,
} from '@/features/payments/StatusFilterDropdown'
import {
  faEnvelope,
  faGear,
  faMessageSmile,
  faPaperPlane,
} from '@fortawesome/pro-regular-svg-icons'
import {faArrowUpFromLine} from '@fortawesome/pro-solid-svg-icons'
import {format as formatDate} from 'date-fns'
import {useMemo, useState} from 'react'

type PaymentTab = 'inbox' | 'needs_approval' | 'scheduled' | 'paid'

interface Payment {
  id: string
  tab: string
  dueDate: string | null
  status: string
  statusLabel: string
  recipientName: string | null
  amount: number | null
  foreignAmount: number | null
  foreignCurrency: string | null
  invoiceNumber: string | null
  lastUpdated: string
}

function getStatusBadgeType(status: string): TDSBadgeType {
  switch (status) {
    case 'overdue':
      return 'error'
    case 'due_next_7':
      return 'warning'
    case 'no_due_date':
      return 'pearl'
    case 'pending_approval':
      return 'pending'
    case 'scheduled':
      return 'highlight'
    case 'paid':
      return 'success'
    default:
      return 'neutral'
  }
}

function TabLabel({label, count}: {label: string; count?: number}) {
  return (
    <DSHStack gap="space-25">
      <span>{label}</span>
      {count != null && (
        <span
          style={{
            backgroundColor: 'var(--ds-neutral-base-200)',
            color: 'var(--ds-text-secondary)',
            borderRadius: 'var(--ds-border-radius-small)',
            padding: '1px 6px',
            fontSize: 12,
            fontWeight: 480,
            fontFamily: 'var(--ds-font-family-text)',
            lineHeight: '18px',
          }}
        >
          {count}
        </span>
      )}
    </DSHStack>
  )
}

export function Payments() {
  const {open} = useFlow()
  const [activeTab, setActiveTab] = useState<PaymentTab>('inbox')
  const [selectedRowKeys, setSelectedRowKeys] = useState<Set<string>>(new Set())
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc' | false>('desc')
  const [statusFilters, setStatusFilters] = useState<PaymentStatusFilter[]>([])

  const allPayments = useMemo(() => paymentsData as Payment[], [])

  const tabFilteredPayments = useMemo(
    () => allPayments.filter(p => p.tab === activeTab),
    [allPayments, activeTab],
  )

  const filteredPayments = useMemo(() => {
    if (statusFilters.length === 0) return tabFilteredPayments
    const statusSet = new Set(statusFilters)
    return tabFilteredPayments.filter(p => {
      if (statusSet.has('overdue') && p.status === 'overdue') return true
      if (statusSet.has('due_next_7') && p.status === 'due_next_7') return true
      if (statusSet.has('no_due_date') && p.status === 'no_due_date') return true
      if (
        statusSet.has('not_due_yet') &&
        (p.status === 'scheduled' || p.status === 'pending_approval')
      ) {
        return true
      }
      return false
    })
  }, [tabFilteredPayments, statusFilters])

  const sortedPayments = useMemo(() => {
    if (!sortDirection) {
      return filteredPayments
    }
    return [...filteredPayments].sort((a, b) => {
      const dateA = new Date(a.lastUpdated).getTime()
      const dateB = new Date(b.lastUpdated).getTime()
      return sortDirection === 'asc' ? dateA - dateB : dateB - dateA
    })
  }, [filteredPayments, sortDirection])

  const tabCounts = useMemo(() => {
    const counts: Record<string, number> = {}
    for (const p of allPayments) {
      counts[p.tab] = (counts[p.tab] ?? 0) + 1
    }
    return counts
  }, [allPayments])

  const allSelected =
    sortedPayments.length > 0 && sortedPayments.every(p => selectedRowKeys.has(p.id))
  const someSelected =
    sortedPayments.some(p => selectedRowKeys.has(p.id)) && !allSelected

  const handleSelectAll = () => {
    if (allSelected) {
      setSelectedRowKeys(new Set())
    } else {
      setSelectedRowKeys(new Set(sortedPayments.map(p => p.id)))
    }
  }

  const handleSelectRow = (id: string) => {
    setSelectedRowKeys(prev => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  const handleTabChange = (tab: PaymentTab) => {
    setActiveTab(tab)
    setSelectedRowKeys(new Set())
  }

  const tabChoices: Record<PaymentTab, React.ReactNode> = {
    inbox: <TabLabel label="Inbox" count={tabCounts['inbox'] ?? 0} />,
    needs_approval: (
      <TabLabel label="Needs Approval" count={tabCounts['needs_approval'] ?? 0} />
    ),
    scheduled: <TabLabel label="Scheduled" count={tabCounts['scheduled'] ?? 0} />,
    paid: <TabLabel label="Paid" />,
  }

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
      }}
    >
      <DSPageHeader
        title="Payments"
        badge={
          <DSBadge
            badgeType="pearl"
            label="Feedback"
            icon={{definition: faMessageSmile, size: 'xs'}}
          />
        }
        alternateControl={
          <DSButton
            variant={{
              style: 'tertiary',
              size: 'small',
              icon: {icon: faPaperPlane, side: 'left'},
            }}
            onClick={() => open('send-money')}
          >
            Send money
          </DSButton>
        }
        mainControl={
          <DSButton
            variant={{
              style: 'secondary',
              size: 'small',
              icon: {icon: faArrowUpFromLine, side: 'left'},
            }}
            onClick={() => open('bill-pay-upload')}
          >
            Upload bill
          </DSButton>
        }
      />

      {/* Tab bar + email info row */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          boxShadow: 'inset 0 -1px 0 var(--ds-border-default)',
        }}
      >
        <DSTabBar
          orderedHumanChoices={tabChoices}
          selected={activeTab}
          onSelect={handleTabChange}
        />
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            paddingBottom: 10,
          }}
        >
          <DSHStack gap="space-50" style={{alignItems: 'center'}}>
            <Icon icon={faEnvelope} style={{color: 'var(--ds-icon-secondary)'}} />
            <DSText size="body-secondary" color="text-secondary">
              mercury-testing-solutions-llc@ap.merc...
            </DSText>
          </DSHStack>
          <button
            type="button"
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: 4,
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <Icon icon={faGear} style={{color: 'var(--ds-icon-secondary)'}} />
          </button>
        </div>
      </div>

      {/* Filter row */}
      <StatusFilterDropdown
        selected={statusFilters}
        onSelectionChange={setStatusFilters}
      />

      {/* Payments table */}
      <DSTable caption="Payments">
        <DSTable.Head>
          <DSTable.HeadCell.Checkbox
            checked={allSelected ? true : someSelected ? 'indeterminate' : false}
            onChange={handleSelectAll}
            width={40}
          />
          <DSTable.HeadCell width={100}>Due date</DSTable.HeadCell>
          <DSTable.HeadCell width={120}>Status</DSTable.HeadCell>
          <DSTable.HeadCell>Recipient</DSTable.HeadCell>
          <DSTable.HeadCell alignment="end" width={100}>
            Amount
          </DSTable.HeadCell>
          <DSTable.HeadCell width={130}>Invoice no.</DSTable.HeadCell>
          <DSTable.HeadCell.Sortable
            sorted={sortDirection}
            onSort={mode => setSortDirection(mode)}
            alignment="end"
            width={120}
          >
            Last updated
          </DSTable.HeadCell.Sortable>
        </DSTable.Head>
        <DSTable.Body>
          {sortedPayments.length === 0 ? (
            <DSTable.Row id="empty-row">
              <DSTable.Cell.Custom>
                <DSText
                  size="body-default"
                  color="text-secondary"
                  style={{
                    padding: '24px 0',
                    display: 'block',
                  }}
                >
                  No payments found.
                </DSText>
              </DSTable.Cell.Custom>
            </DSTable.Row>
          ) : (
            sortedPayments.map(payment => (
              <DSTable.Row
                key={payment.id}
                id={payment.id}
                type="dialog"
                selected={selectedRowKeys.has(payment.id)}
              >
                <DSTable.Cell.Checkbox
                  checkboxProps={{
                    checked: selectedRowKeys.has(payment.id),
                    onClick: e => {
                      e.stopPropagation()
                      handleSelectRow(payment.id)
                    },
                  }}
                  width={40}
                />

                {payment.dueDate ? (
                  <DSTable.Cell.Date format="MMM d" width={100}>
                    {payment.dueDate}
                  </DSTable.Cell.Date>
                ) : (
                  <DSTable.Cell.Text width={100}>
                    <DSText size="body-default" color="text-tertiary">
                      &mdash;
                    </DSText>
                  </DSTable.Cell.Text>
                )}

                <DSTable.Cell.Badge
                  width={120}
                  badgeProps={{
                    label: payment.statusLabel,
                    badgeType: getStatusBadgeType(payment.status),
                  }}
                />

                {payment.recipientName ? (
                  <DSTable.Cell.AvatarText
                    avatarProps={{
                      name: payment.recipientName,
                      size: 'small',
                    }}
                  >
                    {payment.recipientName}
                  </DSTable.Cell.AvatarText>
                ) : (
                  <DSTable.Cell.Text>
                    <DSText size="body-default" color="text-tertiary">
                      &mdash;
                    </DSText>
                  </DSTable.Cell.Text>
                )}

                {payment.amount != null ? (
                  <DSTable.Cell.Custom alignment="end" width={100}>
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'flex-end',
                      }}
                    >
                      <DSMoneyAmount dollars={payment.amount} size="body-default" />
                      {payment.foreignAmount != null && payment.foreignCurrency && (
                        <DSText size="tiny" color="text-secondary">
                          &euro;
                          {payment.foreignAmount.toFixed(2)}{' '}
                          {payment.foreignCurrency}
                        </DSText>
                      )}
                    </div>
                  </DSTable.Cell.Custom>
                ) : (
                  <DSTable.Cell.Text alignment="end" width={100}>
                    <DSText size="body-default" color="text-tertiary">
                      &mdash;
                    </DSText>
                  </DSTable.Cell.Text>
                )}

                <DSTable.Cell.Text width={130}>
                  {payment.invoiceNumber ?? (
                    <DSText size="body-default" color="text-tertiary">
                      &mdash;
                    </DSText>
                  )}
                </DSTable.Cell.Text>

                <DSTable.Cell.Text alignment="end" width={120}>
                  {formatDate(new Date(payment.lastUpdated), 'MMM d')}
                </DSTable.Cell.Text>
              </DSTable.Row>
            ))
          )}
        </DSTable.Body>
      </DSTable>
    </div>
  )
}
