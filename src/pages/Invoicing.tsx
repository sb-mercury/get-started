import {Chip} from '@/components/ui/chip'
import {DSButton} from '@/components/ui/ds-button'
import {DSMoneyAmount} from '@/components/ui/ds-money-amount'
import {
  DSTable,
  type DSTableColumn,
  type SortDirection,
} from '@/components/ui/ds-table'
import {Icon} from '@/components/ui/icon'
import {MercuryProBadge} from '@/components/ui/mercury-pro-badge'
import {faCircleInfo, faDownload, faFilter, faPlus, faWifi} from '@/icons'
import {useMemo, useState} from 'react'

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

export function Invoicing() {
  const [selectedRowKeys, setSelectedRowKeys] = useState<Set<string>>(new Set())
  const [sortState, setSortState] = useState<{
    columnId: string
    direction: SortDirection
  }>({
    columnId: 'status',
    direction: 'asc',
  })

  const sortedInvoices = useMemo(() => {
    const sorted = [...INVOICES]
    const {columnId, direction} = sortState
    if (!direction) return sorted
    sorted.sort((a, b) => {
      let cmp = 0
      if (columnId === 'dueDate')
        cmp = new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()
      else if (columnId === 'status') cmp = a.status.localeCompare(b.status)
      else if (columnId === 'customer') cmp = a.customer.localeCompare(b.customer)
      else if (columnId === 'amount') cmp = a.amount - b.amount
      else if (columnId === 'invoiceNo') cmp = a.invoiceNo.localeCompare(b.invoiceNo)
      else if (columnId === 'invoiceDate')
        cmp = new Date(a.invoiceDate).getTime() - new Date(b.invoiceDate).getTime()
      else if (columnId === 'type') cmp = a.type.localeCompare(b.type)
      return direction === 'asc' ? cmp : -cmp
    })
    return sorted
  }, [sortState])

  const columns: DSTableColumn<InvoiceRow>[] = [
    {
      id: 'dueDate',
      header: 'Due date',
      accessor: 'dueDate',
      sortable: true,
      width: '120px',
      cell: value => (
        <div className="flex flex-col">
          <span className="text-body">{formatDate(value as string)}</span>
          <span className="text-tiny" style={{color: 'var(--ds-text-tertiary)'}}>
            {formatRelativeTime(value as string)}
          </span>
        </div>
      ),
    },
    {
      id: 'status',
      header: 'Status',
      accessor: 'status',
      sortable: true,
      width: '100px',
      cell: value => {
        const status = value as string
        if (status === 'overdue') {
          return (
            <span
              className="text-label-demi"
              style={{
                display: 'inline-block',
                padding: '2px 10px',
                borderRadius: 4,
                backgroundColor: 'var(--orange-magic-600-alpha3)',
                color: 'var(--orange-magic-700)',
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
      },
    },
    {
      id: 'customer',
      header: 'Customer',
      accessor: 'customer',
      sortable: true,
      cell: (_, row) => (
        <div className="flex flex-col">
          <span className="text-body">{row.customer}</span>
          <span className="text-tiny" style={{color: 'var(--ds-text-tertiary)'}}>
            {row.email}
          </span>
        </div>
      ),
    },
    {
      id: 'amount',
      header: 'Amount',
      accessor: 'amount',
      sortable: true,
      align: 'right',
      width: '100px',
      cell: value => <DSMoneyAmount amount={value as number} />,
    },
    {
      id: 'invoiceNo',
      header: 'Invoice no.',
      accessor: 'invoiceNo',
      sortable: true,
      width: '140px',
      cell: value => (
        <span
          className="text-body"
          style={{
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            display: 'block',
          }}
        >
          {value as string}
        </span>
      ),
    },
    {
      id: 'invoiceDate',
      header: 'Invoice date',
      accessor: 'invoiceDate',
      sortable: true,
      width: '110px',
      cell: value => (
        <span className="text-body">{formatDate(value as string)}</span>
      ),
    },
    {
      id: 'type',
      header: 'Type',
      accessor: 'type',
      sortable: true,
      width: '130px',
      cell: (value, row) => (
        <div className="flex flex-col">
          <span className="text-body">{value as string}</span>
          {row.typeSubtitle && (
            <span className="text-tiny" style={{color: 'var(--ds-text-tertiary)'}}>
              {row.typeSubtitle}
            </span>
          )}
        </div>
      ),
    },
  ]

  return (
    <div className="relative h-full overflow-x-hidden">
      <div className="h-full flex flex-col mx-auto px-4" style={{maxWidth: 968}}>
        {/* Header */}
        <div
          className="flex items-center justify-between"
          style={{marginBottom: 24}}
        >
          <div className="flex items-center gap-3">
            <h1 className="text-title-main m-0">Invoicing</h1>
            <MercuryProBadge />
          </div>
          <div className="flex items-center gap-2">
            <DSButton
              variant="secondary"
              size="small"
              leadingIcon={
                <Icon
                  icon={faWifi}
                  size="small"
                  style={{color: 'var(--ds-icon-secondary)'}}
                />
              }
            >
              Invoice settings
            </DSButton>
            <DSButton
              variant="primary"
              size="small"
              leadingIcon={
                <Icon
                  icon={faPlus}
                  size="small"
                  style={{color: 'var(--ds-icon-on-primary)'}}
                />
              }
            >
              Request money
            </DSButton>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="flex gap-4" style={{marginBottom: 24}}>
          {/* Total Open */}
          <div
            className="flex-1 rounded-md"
            style={{
              padding: '16px 20px',
              border: '1px solid var(--color-border-default)',
            }}
          >
            <div
              className="text-title-main"
              style={{color: 'var(--ds-text-title)', marginBottom: 2}}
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
              border: '1px solid var(--color-border-default)',
            }}
          >
            <div
              className="text-title-main"
              style={{color: 'var(--orange-magic-600)', marginBottom: 2}}
            >
              $98K
            </div>
            <div
              className="text-body"
              style={{color: 'var(--ds-text-secondary)', marginBottom: 4}}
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
              border: '1px solid var(--color-border-default)',
            }}
          >
            <div
              className="text-title-main"
              style={{color: 'var(--ds-text-title)', marginBottom: 2}}
            >
              $108K
            </div>
            <div
              className="text-body"
              style={{color: 'var(--ds-text-secondary)', marginBottom: 4}}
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
            <Chip
              leadingIcon={
                <Icon
                  icon={faFilter}
                  size="small"
                  style={{color: 'var(--ds-icon-secondary)'}}
                />
              }
              label="Filters"
              trailingAction="none"
              onClick={() => {}}
            />
            <Chip label="Status" trailingAction="dropdown" onClick={() => {}} />
            <Chip label="Type" trailingAction="dropdown" onClick={() => {}} />
          </div>
          <DSButton
            variant="tertiary"
            size="small"
            leadingIcon={
              <Icon
                icon={faDownload}
                size="small"
                style={{color: 'var(--ds-icon-secondary)'}}
              />
            }
          >
            Export all
          </DSButton>
        </div>

        {/* Table */}
        <div className="flex-1 overflow-auto">
          <DSTable
            columns={columns}
            data={sortedInvoices}
            getRowKey={row => row.id}
            selectable
            selectedRowKeys={selectedRowKeys}
            onSelectionChange={setSelectedRowKeys}
            sortState={sortState}
            onSort={(columnId, direction) => setSortState({columnId, direction})}
            variant="centered"
            emptyMessage="No invoices found."
          />
        </div>
      </div>
    </div>
  )
}
