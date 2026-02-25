import {Icon} from '@/components/ui/icon'
import type {TDSBadgeType} from '@/design-system/DSBadge/DSBadge'
import DSButton from '@/design-system/DSButton/DSButton'
import type {TChecked} from '@/design-system/DSCheckbox/DSCheckbox'
import {DSDropdownChip} from '@/design-system/DSChip/Variants/DSDropdownChip/DSDropdownChip'
import DSTabBar from '@/design-system/DSTabBar/DSTabBar'
import DSTable from '@/design-system/DSTable'
import {
  faArrowUpFromBracket,
  faCircleUp,
  faEnvelope,
  faGear,
  faMessage,
  faPaperPlane,
} from '@fortawesome/pro-regular-svg-icons'
import {useCallback, useMemo, useState} from 'react'

// ============================================================================
// Types
// ============================================================================

interface Bill {
  id: string
  dueDate: string
  status: 'overdue' | 'pending' | 'scheduled' | 'paid'
  recipient: string
  recipientType: 'email' | 'upload'
  amount: number
  invoiceNo: string
  lastUpdated: string
}

type TabId = 'inbox' | 'needs_approval' | 'scheduled' | 'paid'
type SortColumn = 'dueDate' | 'recipient' | 'amount' | 'lastUpdated'
type SortDirection = 'asc' | 'desc' | false

// ============================================================================
// Mock Data
// ============================================================================

const mockBills: Bill[] = [
  {
    id: '1',
    dueDate: '2025-04-15',
    status: 'overdue',
    recipient: 'Debug LLC',
    recipientType: 'email',
    amount: 220.0,
    invoiceNo: 'INV-902',
    lastUpdated: '2026-01-21',
  },
  {
    id: '2',
    dueDate: '2025-12-01',
    status: 'overdue',
    recipient: 'Nano Tech LLC',
    recipientType: 'upload',
    amount: 1290.0,
    invoiceNo: 'INV-001',
    lastUpdated: '2026-01-21',
  },
  {
    id: '3',
    dueDate: '2026-01-17',
    status: 'overdue',
    recipient: 'Tax Bureau Inc',
    recipientType: 'email',
    amount: 11600.0,
    invoiceNo: 'INV-883346',
    lastUpdated: '2026-01-21',
  },
]

const tabsConfig = [
  {value: 'inbox' as const, label: 'Inbox', count: 3},
  {value: 'needs_approval' as const, label: 'Needs Approval', count: 1},
  {value: 'scheduled' as const, label: 'Scheduled', count: 3},
  {value: 'paid' as const, label: 'Paid'},
]

// ============================================================================
// Helper Functions
// ============================================================================

function formatAmount(amount: number): {dollars: string; cents: string} {
  const totalCents = Math.round(amount * 100)
  const dollars = Math.floor(totalCents / 100).toLocaleString('en-US')
  const cents = String(totalCents % 100).padStart(2, '0')
  return {dollars, cents}
}

const STATUS_BADGE_MAP: Record<Bill['status'], TDSBadgeType> = {
  overdue: 'warning',
  pending: 'neutral',
  scheduled: 'highlight',
  paid: 'success',
}

const STATUS_LABEL_MAP: Record<Bill['status'], string> = {
  overdue: 'Overdue',
  pending: 'Pending',
  scheduled: 'Scheduled',
  paid: 'Paid',
}

// ============================================================================
// Summary Card Component
// ============================================================================

interface SummaryCardProps {
  count: number
  label: string
  amount: number
  highlight?: boolean
}

function SummaryCard({count, label, amount, highlight = false}: SummaryCardProps) {
  const {dollars, cents} = formatAmount(amount)

  return (
    <div
      className="flex flex-col gap-1 p-4 rounded-lg"
      style={{
        border: '1px solid var(--ds-border-default)',
        backgroundColor: 'var(--ds-background-default)',
      }}
    >
      <span
        className="text-title-main"
        style={{
          color: highlight ? 'var(--ds-orange-magic-600)' : 'var(--ds-text-title)',
        }}
      >
        {count}
      </span>
      <span className="text-body" style={{color: 'var(--ds-text-secondary)'}}>
        {label}
      </span>
      <span
        className="text-body tabular-nums"
        style={{color: 'var(--ds-text-tertiary)'}}
      >
        ${dollars}.{cents}
      </span>
    </div>
  )
}

// ============================================================================
// Recipient Cell Component
// ============================================================================

interface RecipientCellProps {
  recipient: string
  type: 'email' | 'upload'
}

function RecipientCell({recipient, type}: RecipientCellProps) {
  return (
    <div className="flex items-center gap-3">
      <div
        className="flex items-center justify-center w-8 h-8 rounded-full"
        style={{backgroundColor: 'var(--ds-background-secondary)'}}
      >
        <Icon
          icon={type === 'email' ? faEnvelope : faCircleUp}
          size="small"
          style={{color: 'var(--ds-icon-secondary)'}}
        />
      </div>
      <span className="text-body">{recipient}</span>
    </div>
  )
}

// ============================================================================
// Bill Pay Page Component
// ============================================================================

export function BillPay() {
  const [activeTab, setActiveTab] = useState<TabId>('inbox')
  const [selectedKeys, setSelectedKeys] = useState<Set<string>>(new Set())
  const [sortColumn, setSortColumn] = useState<SortColumn>('lastUpdated')
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc')
  const [statusFilterOpen, setStatusFilterOpen] = useState(false)

  // Calculate summary values
  const summary = useMemo(() => {
    const totalOutstanding = mockBills.filter(b => b.status !== 'paid').length
    const totalAmount = mockBills
      .filter(b => b.status !== 'paid')
      .reduce((sum, b) => sum + b.amount, 0)

    const overdue = mockBills.filter(b => b.status === 'overdue').length
    const overdueAmount = mockBills
      .filter(b => b.status === 'overdue')
      .reduce((sum, b) => sum + b.amount, 0)

    // Due in next 7 days (none in mock data)
    const dueNext7Days = 0
    const dueNext7DaysAmount = 0

    return {
      totalOutstanding,
      totalAmount,
      overdue,
      overdueAmount,
      dueNext7Days,
      dueNext7DaysAmount,
    }
  }, [])

  // Filter bills by active tab
  const filteredBills = useMemo(() => {
    switch (activeTab) {
      case 'inbox':
        return mockBills.filter(
          b => b.status === 'overdue' || b.status === 'pending',
        )
      case 'needs_approval':
        return mockBills.filter(b => b.status === 'pending')
      case 'scheduled':
        return mockBills.filter(b => b.status === 'scheduled')
      case 'paid':
        return mockBills.filter(b => b.status === 'paid')
      default:
        return mockBills
    }
  }, [activeTab])

  // Sort bills
  const sortedBills = useMemo(() => {
    if (sortDirection === false) {
      return filteredBills
    }

    return [...filteredBills].sort((a, b) => {
      let comparison = 0

      switch (sortColumn) {
        case 'dueDate':
          comparison = new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()
          break
        case 'amount':
          comparison = a.amount - b.amount
          break
        case 'recipient':
          comparison = a.recipient.localeCompare(b.recipient)
          break
        case 'lastUpdated':
          comparison =
            new Date(a.lastUpdated).getTime() - new Date(b.lastUpdated).getTime()
          break
        default:
          comparison = 0
      }

      return sortDirection === 'asc' ? comparison : -comparison
    })
  }, [filteredBills, sortColumn, sortDirection])

  // --- Sort helpers ---
  const handleSort = (column: SortColumn) => (mode: 'asc' | 'desc' | false) => {
    setSortColumn(column)
    setSortDirection(mode)
  }

  const sortedFor = (column: SortColumn): 'asc' | 'desc' | false => {
    return sortColumn === column ? sortDirection : false
  }

  // --- Selection helpers ---
  const allKeys = useMemo(() => sortedBills.map(b => b.id), [sortedBills])

  const allSelected = allKeys.length > 0 && allKeys.every(k => selectedKeys.has(k))
  const someSelected = !allSelected && allKeys.some(k => selectedKeys.has(k))

  const headCheckboxChecked: TChecked = allSelected
    ? true
    : someSelected
      ? 'indeterminate'
      : false

  const handleHeadCheckboxChange = useCallback(() => {
    if (allSelected) {
      setSelectedKeys(new Set())
    } else {
      setSelectedKeys(new Set(allKeys))
    }
  }, [allSelected, allKeys])

  const toggleRowSelection = useCallback((rowId: string) => {
    setSelectedKeys(prev => {
      const next = new Set(prev)
      if (next.has(rowId)) {
        next.delete(rowId)
      } else {
        next.add(rowId)
      }
      return next
    })
  }, [])

  return (
    <div className="h-full flex flex-col items-center">
      <div className="w-full flex flex-col" style={{maxWidth: 968}}>
        {/* Header */}
        <div className="px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h1 className="text-title-main m-0">Bill Pay</h1>
            <DSButton
              variant={{
                style: 'secondary',
                size: 'small',
                icon: {icon: faMessage, side: 'left'},
              }}
            >
              Feedback
            </DSButton>
          </div>
          <div className="flex items-center gap-3">
            <DSButton
              variant={{
                style: 'tertiary',
                size: 'small',
                icon: {icon: faPaperPlane, side: 'left'},
              }}
            >
              Send Money
            </DSButton>
            <DSButton
              variant={{
                style: 'secondary',
                size: 'small',
                icon: {icon: faArrowUpFromBracket, side: 'left'},
              }}
            >
              Upload Bill
            </DSButton>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="px-6 mb-6">
          <div className="grid grid-cols-3 gap-4">
            <SummaryCard
              count={summary.totalOutstanding}
              label="Total outstanding"
              amount={summary.totalAmount}
            />
            <SummaryCard
              count={summary.overdue}
              label="Overdue"
              amount={summary.overdueAmount}
              highlight
            />
            <SummaryCard
              count={summary.dueNext7Days}
              label="Due in next 7 days"
              amount={summary.dueNext7DaysAmount}
            />
          </div>
        </div>

        {/* Tabs and Email */}
        <div
          className="px-6 flex items-center justify-between"
          style={{marginBottom: 16}}
        >
          <DSTabBar
            orderedHumanChoices={
              Object.fromEntries(tabsConfig.map(t => [t.value, t.label])) as Record<
                typeof activeTab,
                string
              >
            }
            selected={activeTab}
            onSelect={setActiveTab}
          />
          <div className="flex items-center gap-3 pb-3">
            <div className="flex items-center gap-2">
              <Icon
                icon={faEnvelope}
                size="small"
                style={{color: 'var(--ds-icon-secondary)'}}
              />
              <span
                className="text-body"
                style={{color: 'var(--ds-text-secondary)'}}
              >
                my-company-name@ap.mercury.com
              </span>
            </div>
            <button
              type="button"
              className="flex items-center justify-center w-8 h-8 rounded-md"
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
              }}
            >
              <Icon
                icon={faGear}
                size="small"
                style={{color: 'var(--ds-icon-secondary)'}}
              />
            </button>
          </div>
        </div>

        {/* Filter Row */}
        <div className="px-6 py-3">
          <DSDropdownChip
            label="Status"
            open={statusFilterOpen}
            onClick={() => setStatusFilterOpen(!statusFilterOpen)}
          />
        </div>

        {/* Table */}
        <div className="flex-1 overflow-auto">
          <DSTable caption="Bill pay">
            <DSTable.Head>
              <DSTable.HeadCell.Checkbox
                checked={headCheckboxChecked}
                onChange={handleHeadCheckboxChange}
              />
              <DSTable.HeadCell.Sortable
                width={100}
                sorted={sortedFor('dueDate')}
                onSort={handleSort('dueDate')}
              >
                Due date
              </DSTable.HeadCell.Sortable>
              <DSTable.HeadCell width={100}>Status</DSTable.HeadCell>
              <DSTable.HeadCell.Sortable
                sorted={sortedFor('recipient')}
                onSort={handleSort('recipient')}
              >
                Recipient
              </DSTable.HeadCell.Sortable>
              <DSTable.HeadCell.Sortable
                alignment="end"
                width={120}
                sorted={sortedFor('amount')}
                onSort={handleSort('amount')}
              >
                Amount
              </DSTable.HeadCell.Sortable>
              <DSTable.HeadCell width={120}>Invoice no.</DSTable.HeadCell>
              <DSTable.HeadCell.Sortable
                alignment="end"
                width={120}
                sorted={sortedFor('lastUpdated')}
                onSort={handleSort('lastUpdated')}
              >
                Last updated
              </DSTable.HeadCell.Sortable>
            </DSTable.Head>

            <DSTable.Body>
              {sortedBills.length === 0 ? (
                <DSTable.Row id="empty-row">
                  <DSTable.Cell alignment="center">
                    <span className="text-body">No bills found</span>
                  </DSTable.Cell>
                </DSTable.Row>
              ) : (
                sortedBills.map(bill => (
                  <DSTable.Row
                    key={bill.id}
                    id={`bill-${bill.id}`}
                    selected={selectedKeys.has(bill.id)}
                  >
                    <DSTable.Cell.Checkbox
                      checkboxProps={{
                        checked: selectedKeys.has(bill.id),
                        onClick: () => toggleRowSelection(bill.id),
                        'aria-label': `Select ${bill.recipient}`,
                      }}
                    />
                    <DSTable.Cell.Date format="MMM d, yyyy">
                      {bill.dueDate}
                    </DSTable.Cell.Date>
                    <DSTable.Cell.Badge
                      badgeProps={{
                        badgeType: STATUS_BADGE_MAP[bill.status],
                        label: STATUS_LABEL_MAP[bill.status],
                      }}
                    />
                    <DSTable.Cell.Custom>
                      <RecipientCell
                        recipient={bill.recipient}
                        type={bill.recipientType}
                      />
                    </DSTable.Cell.Custom>
                    <DSTable.Cell.Amount alignment="end" dollars={bill.amount} />
                    <DSTable.Cell.Text>{bill.invoiceNo}</DSTable.Cell.Text>
                    <DSTable.Cell.Date alignment="end" format="MMM d">
                      {bill.lastUpdated}
                    </DSTable.Cell.Date>
                  </DSTable.Row>
                ))
              )}
            </DSTable.Body>
          </DSTable>
        </div>
      </div>
    </div>
  )
}
