import {Icon} from '@/components/ui/icon'
import {MercuryProBadge} from '@/components/ui/mercury-pro-badge'
import DSButton from '@/design-system/DSButton/DSButton'
import type {TChecked} from '@/design-system/DSCheckbox/DSCheckbox'
import {DSBooleanChip} from '@/design-system/DSChip/Variants/DSBooleanChip/DSBooleanChip'
import {DSDropdownChip} from '@/design-system/DSChip/Variants/DSDropdownChip/DSDropdownChip'
import DSPageHeader from '@/design-system/DSPageHeader/DSPageHeader'
import DSTable from '@/design-system/DSTable'
import {
  faArrowDownToLine,
  faBarsFilter,
  faGear,
} from '@fortawesome/pro-regular-svg-icons'
import {faCircleInfo, faPlus} from '@fortawesome/pro-solid-svg-icons'
import {useCallback, useMemo, useState} from 'react'

interface InvoiceRow {
  id: string
  dueDate: string
  status: 'overdue' | 'open' | 'paid'
  customer: string
  email: string
  amount: number
  invoiceNo: string
  invoiceDate: string
  type: string
  typeSubtitle?: string
}

const INVOICES: InvoiceRow[] = [
  {
    id: '1',
    dueDate: '2025-10-20',
    status: 'overdue',
    customer: 'Anniee new',
    email: 'annie123@mercury.com',
    amount: 90,
    invoiceNo: 'AC-045-9',
    invoiceDate: '2025-08-21',
    type: 'Weekly',
    typeSubtitle: 'Series canceled',
  },
  {
    id: '2',
    dueDate: '2025-10-27',
    status: 'overdue',
    customer: 'Anniee new',
    email: 'annie123@mercury.com',
    amount: 90,
    invoiceNo: 'AC-045-10',
    invoiceDate: '2025-08-28',
    type: 'Weekly',
    typeSubtitle: 'Series canceled',
  },
  {
    id: '3',
    dueDate: '2025-10-08',
    status: 'overdue',
    customer: 'Riley Test 1',
    email: 'riley@mercury.com',
    amount: 1,
    invoiceNo: 'TEST-REC-KO-...',
    invoiceDate: '2025-09-08',
    type: 'One time',
  },
  {
    id: '4',
    dueDate: '2025-10-08',
    status: 'overdue',
    customer: 'Riley Test 1',
    email: 'riley@mercury.com',
    amount: 1,
    invoiceNo: 'RILEY-1',
    invoiceDate: '2025-09-08',
    type: 'One time',
  },
  {
    id: '5',
    dueDate: '2025-10-12',
    status: 'overdue',
    customer: 'Katerina Opocenskaaa',
    email: 'opocenska@gmail.com',
    amount: 1,
    invoiceNo: 'CUSTOMER1-IN...',
    invoiceDate: '2025-09-12',
    type: 'One time',
  },
  {
    id: '6',
    dueDate: '2025-10-12',
    status: 'overdue',
    customer: 'Katka Opocenska',
    email: 'katka@mercury.com',
    amount: 1,
    invoiceNo: 'joe-004',
    invoiceDate: '2025-09-01',
    type: 'Monthly',
    typeSubtitle: 'Series canceled',
  },
  {
    id: '7',
    dueDate: '2025-10-12',
    status: 'overdue',
    customer: 'Katerina Opocenskaaa',
    email: 'opocenska@gmail.com',
    amount: 100,
    invoiceNo: 'CUSTOMER1-IN...',
    invoiceDate: '2025-09-12',
    type: 'One time',
  },
  {
    id: '8',
    dueDate: '2025-10-17',
    status: 'overdue',
    customer: 'Riley Test 1',
    email: 'riley@mercury.com',
    amount: 1,
    invoiceNo: 'RILEY-2',
    invoiceDate: '2025-09-17',
    type: 'One time',
  },
]

function formatDate(dateStr: string): string {
  const d = new Date(dateStr + 'T12:00:00')
  return d.toLocaleDateString('en-US', {
    month: '2-digit',
    day: '2-digit',
    year: '2-digit',
  })
}

function formatRelativeTime(dateStr: string): string {
  const d = new Date(dateStr + 'T12:00:00')
  const now = new Date()
  const diffMs = now.getTime() - d.getTime()
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))
  if (diffDays < 30) return `${diffDays} days ago`
  const months = Math.floor(diffDays / 30)
  return `${months} month${months !== 1 ? 's' : ''} ago`
}

type SortColumn =
  | 'dueDate'
  | 'status'
  | 'customer'
  | 'amount'
  | 'invoiceNo'
  | 'invoiceDate'
  | 'type'

type SortDirection = 'asc' | 'desc' | false

function StatusBadge({status}: {status: InvoiceRow['status']}) {
  if (status === 'overdue') {
    return (
      <span
        className="text-label-demi"
        style={{
          display: 'inline-block',
          padding: '2px 10px',
          borderRadius: 4,
          backgroundColor: 'var(--ds-orange-magic-600-alpha-3)',
          color: 'var(--ds-text-warning)',
        }}
      >
        Overdue
      </span>
    )
  }
  if (status === 'paid') {
    return <span className="text-body">Paid</span>
  }
  return <span className="text-body">Open</span>
}

export function Invoicing() {
  const [selectedKeys, setSelectedKeys] = useState<Set<string>>(new Set())
  const [sortColumn, setSortColumn] = useState<SortColumn>('status')
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc')

  const sortedInvoices = useMemo(() => {
    const sorted = [...INVOICES]
    if (sortDirection === false) {
      return sorted
    }
    sorted.sort((a, b) => {
      let cmp = 0
      if (sortColumn === 'dueDate') {
        cmp = new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()
      } else if (sortColumn === 'status') {
        cmp = a.status.localeCompare(b.status)
      } else if (sortColumn === 'customer') {
        cmp = a.customer.localeCompare(b.customer)
      } else if (sortColumn === 'amount') {
        cmp = a.amount - b.amount
      } else if (sortColumn === 'invoiceNo') {
        cmp = a.invoiceNo.localeCompare(b.invoiceNo)
      } else if (sortColumn === 'invoiceDate') {
        cmp = new Date(a.invoiceDate).getTime() - new Date(b.invoiceDate).getTime()
      } else if (sortColumn === 'type') {
        cmp = a.type.localeCompare(b.type)
      }
      return sortDirection === 'asc' ? cmp : -cmp
    })
    return sorted
  }, [sortColumn, sortDirection])

  const handleSort = (column: SortColumn) => (mode: 'asc' | 'desc' | false) => {
    setSortColumn(column)
    setSortDirection(mode)
  }

  const sortedFor = (column: SortColumn): 'asc' | 'desc' | false => {
    return sortColumn === column ? sortDirection : false
  }

  // --- Selection helpers ---
  const allKeys = useMemo(() => sortedInvoices.map(r => r.id), [sortedInvoices])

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
    <div className="relative h-full overflow-x-hidden">
      <div className="h-full flex flex-col mx-auto px-4" style={{maxWidth: 968}}>
        {/* Header */}
        <div style={{marginBottom: 8}}>
          <DSPageHeader
            title="Invoicing"
            badge={<MercuryProBadge />}
            alternateControl={
              <DSButton
                variant={{
                  style: 'tertiary',
                  size: 'small',
                  icon: {icon: faGear, side: 'left'},
                }}
              >
                Invoice settings
              </DSButton>
            }
            mainControl={
              <DSButton
                variant={{
                  style: 'primary',
                  size: 'small',
                  icon: {icon: faPlus, side: 'left'},
                }}
              >
                Request money
              </DSButton>
            }
          />
        </div>

        {/* Summary Cards */}
        <div className="flex gap-4" style={{marginBottom: 24}}>
          {/* Total Open */}
          <div
            className="flex-1 rounded-md"
            style={{
              padding: '16px 20px',
              border: '1px solid var(--ds-border-default)',
              boxShadow: 'var(--ds-shadow-low)',
            }}
          >
            <div
              className="text-title-main"
              style={{
                color: 'var(--ds-text-title)',
                marginBottom: 2,
              }}
            >
              $175K
            </div>
            <div className="flex items-center gap-1.5" style={{marginBottom: 4}}>
              <span
                className="text-body"
                style={{color: 'var(--ds-text-secondary)'}}
              >
                Total open
              </span>
              <Icon
                icon={faCircleInfo}
                size="small"
                style={{color: 'var(--ds-icon-tertiary)'}}
              />
            </div>
            <div className="text-tiny" style={{color: 'var(--ds-text-tertiary)'}}>
              224 Invoices &bull; 18 Payment links
            </div>
          </div>

          {/* Overdue */}
          <div
            className="flex-1 rounded-md"
            style={{
              padding: '16px 20px',
              border: '1px solid var(--ds-border-default)',
              boxShadow: 'var(--ds-shadow-low)',
            }}
          >
            <div
              className="text-title-main"
              style={{
                color: 'var(--ds-icon-warning)',
                marginBottom: 2,
              }}
            >
              $98K
            </div>
            <div
              className="text-body"
              style={{
                color: 'var(--ds-text-secondary)',
                marginBottom: 4,
              }}
            >
              Overdue
            </div>
            <div className="text-tiny" style={{color: 'var(--ds-text-tertiary)'}}>
              153 Invoices
            </div>
          </div>

          {/* Paid */}
          <div
            className="flex-1 rounded-md"
            style={{
              padding: '16px 20px',
              border: '1px solid var(--ds-border-default)',
              boxShadow: 'var(--ds-shadow-low)',
            }}
          >
            <div
              className="text-title-main"
              style={{
                color: 'var(--ds-text-title)',
                marginBottom: 2,
              }}
            >
              $108K
            </div>
            <div
              className="text-body"
              style={{
                color: 'var(--ds-text-secondary)',
                marginBottom: 4,
              }}
            >
              Paid
            </div>
            <div className="text-tiny" style={{color: 'var(--ds-text-tertiary)'}}>
              55 Invoices &bull; 6 Payment links
            </div>
          </div>
        </div>

        {/* Toolbar */}
        <div className="flex items-center justify-between" style={{marginBottom: 8}}>
          <div className="flex items-center gap-2">
            <DSBooleanChip
              decorativeIcon={faBarsFilter}
              label="Filters"
              onClick={() => {}}
            />
            <DSDropdownChip label="Status" onClick={() => {}} />
            <DSDropdownChip label="Type" onClick={() => {}} />
          </div>
          <DSButton
            variant={{
              style: 'tertiary',
              size: 'small',
              icon: {icon: faArrowDownToLine, side: 'left'},
            }}
          >
            Export all
          </DSButton>
        </div>

        {/* Table */}
        <div className="flex-1 overflow-auto">
          <DSTable caption="Invoices">
            <DSTable.Head>
              <DSTable.HeadCell.Checkbox
                checked={headCheckboxChecked}
                onChange={handleHeadCheckboxChange}
              />
              <DSTable.HeadCell.Sortable
                width={120}
                sorted={sortedFor('dueDate')}
                onSort={handleSort('dueDate')}
              >
                Due date
              </DSTable.HeadCell.Sortable>
              <DSTable.HeadCell.Sortable
                width={100}
                sorted={sortedFor('status')}
                onSort={handleSort('status')}
              >
                Status
              </DSTable.HeadCell.Sortable>
              <DSTable.HeadCell.Sortable
                sorted={sortedFor('customer')}
                onSort={handleSort('customer')}
              >
                Customer
              </DSTable.HeadCell.Sortable>
              <DSTable.HeadCell.Sortable
                alignment="end"
                width={100}
                sorted={sortedFor('amount')}
                onSort={handleSort('amount')}
              >
                Amount
              </DSTable.HeadCell.Sortable>
              <DSTable.HeadCell.Sortable
                width={140}
                sorted={sortedFor('invoiceNo')}
                onSort={handleSort('invoiceNo')}
              >
                Invoice no.
              </DSTable.HeadCell.Sortable>
              <DSTable.HeadCell.Sortable
                width={110}
                sorted={sortedFor('invoiceDate')}
                onSort={handleSort('invoiceDate')}
              >
                Invoice date
              </DSTable.HeadCell.Sortable>
              <DSTable.HeadCell.Sortable
                width={130}
                sorted={sortedFor('type')}
                onSort={handleSort('type')}
              >
                Type
              </DSTable.HeadCell.Sortable>
            </DSTable.Head>

            <DSTable.Body>
              {sortedInvoices.length === 0 ? (
                <DSTable.Row id="empty-row">
                  <DSTable.Cell alignment="center">
                    <span className="text-body">No invoices found.</span>
                  </DSTable.Cell>
                </DSTable.Row>
              ) : (
                sortedInvoices.map(row => (
                  <DSTable.Row
                    key={row.id}
                    id={`invoice-${row.id}`}
                    selected={selectedKeys.has(row.id)}
                  >
                    <DSTable.Cell.Checkbox
                      checkboxProps={{
                        checked: selectedKeys.has(row.id),
                        onClick: () => toggleRowSelection(row.id),
                        'aria-label': `Select invoice ${row.invoiceNo}`,
                      }}
                    />
                    <DSTable.Cell.Text
                      subLabel={formatRelativeTime(row.dueDate)}
                      width={120}
                    >
                      {formatDate(row.dueDate)}
                    </DSTable.Cell.Text>
                    <DSTable.Cell.Custom width={100}>
                      <StatusBadge status={row.status} />
                    </DSTable.Cell.Custom>
                    <DSTable.Cell.Text subLabel={row.email}>
                      {row.customer}
                    </DSTable.Cell.Text>
                    <DSTable.Cell.Amount
                      alignment="end"
                      width={100}
                      dollars={row.amount}
                    />
                    <DSTable.Cell.Text width={140} textProps={{ellipsis: true}}>
                      {row.invoiceNo}
                    </DSTable.Cell.Text>
                    <DSTable.Cell.Date width={110} format="MM/dd/yy">
                      {row.invoiceDate}
                    </DSTable.Cell.Date>
                    <DSTable.Cell.Text width={130} subLabel={row.typeSubtitle}>
                      {row.type}
                    </DSTable.Cell.Text>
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
