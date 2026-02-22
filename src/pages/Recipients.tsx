import {Chip} from '@/components/ui/chip'
import {DropdownMenuItem} from '@/components/ui/dropdown-menu'
import {DSSplitButton} from '@/components/ui/ds-split-button'
import {
  DSTable,
  type DSTableColumn,
  type SortDirection,
} from '@/components/ui/ds-table'
import {Icon} from '@/components/ui/icon'
import DSAvatar from '@/design-system/DSAvatar/DSAvatar'
import DSBadge from '@/design-system/DSBadge/DSBadge'
import DSButton from '@/design-system/DSButton/DSButton'
import DSMoneyAmount from '@/design-system/DSMoneyAmount/DSMoneyAmount'
import {
  faBarsFilter,
  faClock,
  faDownload,
  faFile,
  faList,
  faPaperPlane,
  faPlus,
} from '@/icons'
import {useMemo, useState} from 'react'

type TaxDocStatus = 'none' | 'received' | 'pending'
type RecipientFilter = 'all' | 'has_tax_docs' | 'needs_tax_docs'

interface RecipientRow {
  id: string
  name: string
  totalPaid: number
  lastPaid: string
  hasPendingDetails: boolean
  taxDocStatus: TaxDocStatus
}

const RECIPIENTS: RecipientRow[] = [
  {
    id: '1',
    name: 'Lighthouse Properties #3431',
    totalPaid: 110522.53,
    lastPaid: '2026-02-18',
    hasPendingDetails: true,
    taxDocStatus: 'none',
  },
  {
    id: '2',
    name: 'Nutritionist',
    totalPaid: 1.0,
    lastPaid: '2026-02-18',
    hasPendingDetails: true,
    taxDocStatus: 'received',
  },
  {
    id: '3',
    name: "Jordi O'Donnell",
    totalPaid: 213456.78,
    lastPaid: '2026-02-17',
    hasPendingDetails: false,
    taxDocStatus: 'none',
  },
  {
    id: '4',
    name: 'Domestic Ads',
    totalPaid: 99999.99,
    lastPaid: '2026-02-17',
    hasPendingDetails: true,
    taxDocStatus: 'pending',
  },
  {
    id: '5',
    name: 'Jean Vallee',
    totalPaid: 1205329.91,
    lastPaid: '2026-02-16',
    hasPendingDetails: false,
    taxDocStatus: 'none',
  },
  {
    id: '6',
    name: 'Deshaun Moore',
    totalPaid: 75018.01,
    lastPaid: '2026-02-15',
    hasPendingDetails: true,
    taxDocStatus: 'none',
  },
  {
    id: '7',
    name: 'Anil Kapoor',
    totalPaid: 43210.5,
    lastPaid: '2026-02-14',
    hasPendingDetails: false,
    taxDocStatus: 'received',
  },
  {
    id: '8',
    name: 'Bolat Akhmetov',
    totalPaid: 892.0,
    lastPaid: '2026-02-13',
    hasPendingDetails: true,
    taxDocStatus: 'pending',
  },
  {
    id: '9',
    name: 'Miles Davidson',
    totalPaid: 55000.0,
    lastPaid: '2026-02-12',
    hasPendingDetails: false,
    taxDocStatus: 'none',
  },
  {
    id: '10',
    name: 'Jerick Cheung',
    totalPaid: 167890.25,
    lastPaid: '2026-02-11',
    hasPendingDetails: false,
    taxDocStatus: 'received',
  },
  {
    id: '11',
    name: 'Stefanie Katz',
    totalPaid: 28500.0,
    lastPaid: '2026-02-10',
    hasPendingDetails: true,
    taxDocStatus: 'none',
  },
  {
    id: '12',
    name: 'Tax Bureau Inc',
    totalPaid: 15200.0,
    lastPaid: '2026-02-09',
    hasPendingDetails: false,
    taxDocStatus: 'received',
  },
]

function formatLastPaid(dateString: string): string {
  const date = new Date(dateString + 'T12:00:00')
  return date.toLocaleDateString('en-US', {month: 'short', day: 'numeric'})
}

function TaxDocIcon({status}: {status: TaxDocStatus}) {
  if (status === 'received') {
    return (
      <span style={{position: 'relative', display: 'inline-flex'}}>
        <Icon icon={faFile} style={{color: 'var(--ds-icon-secondary)'}} />
        <span
          style={{
            position: 'absolute',
            top: 0,
            right: -3,
            width: 8,
            height: 8,
            borderRadius: '50%',
            backgroundColor: '#188554',
            border: '1.5px solid var(--ds-background-default)',
          }}
        />
      </span>
    )
  }
  if (status === 'pending') {
    return <Icon icon={faClock} style={{color: 'var(--ds-icon-secondary)'}} />
  }
  return (
    <DSButton
      variant={{
        style: 'secondary',
        size: 'small',
        icon: {icon: faPlus, side: 'center'},
      }}
      aria-label="Add tax doc"
    >
      Add tax doc
    </DSButton>
  )
}

export function Recipients() {
  const [activeFilter, setActiveFilter] = useState<RecipientFilter>('all')
  const [selectedRowKeys, setSelectedRowKeys] = useState<Set<string>>(new Set())
  const [sortState, setSortState] = useState<{
    columnId: string
    direction: SortDirection
  }>({
    columnId: 'lastPaid',
    direction: 'desc',
  })

  const filteredRecipients = useMemo(() => {
    switch (activeFilter) {
      case 'has_tax_docs':
        return RECIPIENTS.filter(r => r.taxDocStatus === 'received')
      case 'needs_tax_docs':
        return RECIPIENTS.filter(r => r.taxDocStatus !== 'received')
      default:
        return RECIPIENTS
    }
  }, [activeFilter])

  const sortedRecipients = useMemo(() => {
    const sorted = [...filteredRecipients]
    const {columnId, direction} = sortState
    if (!direction) return sorted
    sorted.sort((a, b) => {
      let cmp = 0
      if (columnId === 'name') cmp = a.name.localeCompare(b.name)
      else if (columnId === 'totalPaid') cmp = a.totalPaid - b.totalPaid
      else if (columnId === 'lastPaid')
        cmp = new Date(a.lastPaid).getTime() - new Date(b.lastPaid).getTime()
      return direction === 'asc' ? cmp : -cmp
    })
    return sorted
  }, [filteredRecipients, sortState])

  const columns: DSTableColumn<RecipientRow>[] = [
    {
      id: 'name',
      header: 'Name',
      accessor: 'name',
      cell: (value, row) => (
        <div className="flex items-center gap-3">
          <DSAvatar name={row.name} size="small" />
          <span className="text-body">{value as string}</span>
        </div>
      ),
    },
    {
      id: 'totalPaid',
      header: 'Total paid',
      accessor: 'totalPaid',
      align: 'right',
      width: '140px',
      cell: value => <DSMoneyAmount dollars={value as number} />,
    },
    {
      id: 'lastPaid',
      header: 'Last paid',
      accessor: 'lastPaid',
      sortable: true,
      width: '110px',
      cell: value => (
        <span className="text-body">{formatLastPaid(value as string)}</span>
      ),
    },
    {
      id: 'status',
      header: 'Status',
      accessor: 'hasPendingDetails',
      width: '150px',
      cell: value => {
        if (!value) return null
        return (
          <div className="flex items-center" style={{height: '100%'}}>
            <DSBadge badgeType="highlight" label="Pending details" />
          </div>
        )
      },
    },
    {
      id: 'taxDocs',
      header: 'Tax docs',
      accessor: 'taxDocStatus',
      width: '90px',
      align: 'center',
      cell: value => (
        <div className="flex items-center justify-center">
          <TaxDocIcon status={value as TaxDocStatus} />
        </div>
      ),
    },
    {
      id: 'actions',
      header: '',
      accessor: row => row.id,
      width: '90px',
      cell: () => (
        <div className="flex items-center gap-1">
          <DSButton
            variant={{
              style: 'tertiary',
              size: 'small',
              icon: {icon: faList, side: 'center'},
            }}
            aria-label="Transactions"
          >
            Transactions
          </DSButton>
          <DSButton
            variant={{
              style: 'tertiary',
              size: 'small',
              icon: {icon: faPaperPlane, side: 'center'},
            }}
            aria-label="Send"
          >
            Send
          </DSButton>
        </div>
      ),
    },
  ]

  return (
    <div className="relative h-full overflow-x-hidden">
      <div className="h-full flex flex-col mx-auto px-4" style={{maxWidth: 968}}>
        <div
          className="flex items-center justify-between"
          style={{marginBottom: 20}}
        >
          <h1 className="text-title-main m-0">Recipients</h1>
          <DSSplitButton
            leadingIcon={
              <Icon
                icon={faPlus}
                size="small"
                style={{color: 'var(--ds-icon-default)'}}
              />
            }
            onPrimaryClick={() => {}}
            dropdownContent={
              <>
                <DropdownMenuItem>Create individual</DropdownMenuItem>
                <DropdownMenuItem>Bulk create</DropdownMenuItem>
              </>
            }
          >
            Create recipient
          </DSSplitButton>
        </div>

        <div className="flex items-center gap-2" style={{marginBottom: 16}}>
          <Chip
            label="All"
            variant={activeFilter === 'all' ? 'selected' : 'default'}
            trailingAction="none"
            onClick={() => setActiveFilter('all')}
          />
          <Chip
            label="Has Tax Docs"
            variant={activeFilter === 'has_tax_docs' ? 'selected' : 'default'}
            trailingAction="none"
            onClick={() => setActiveFilter('has_tax_docs')}
          />
          <Chip
            label="Needs Tax Docs"
            variant={activeFilter === 'needs_tax_docs' ? 'selected' : 'default'}
            trailingAction="none"
            onClick={() => setActiveFilter('needs_tax_docs')}
          />
          <button
            type="button"
            className="ds-chip ds-chip--no-trailing"
            style={{padding: '0 10px', minWidth: 0}}
          >
            <Icon
              icon={faBarsFilter}
              size="small"
              style={{color: 'var(--ds-icon-secondary)'}}
            />
          </button>

          <div style={{marginLeft: 'auto'}}>
            <DSButton
              variant={{
                style: 'tertiary',
                size: 'small',
                icon: {icon: faDownload, side: 'left'},
              }}
            >
              Export all
            </DSButton>
          </div>
        </div>

        <div className="flex-1 overflow-auto">
          <DSTable
            columns={columns}
            data={sortedRecipients}
            getRowKey={row => row.id}
            selectable
            selectedRowKeys={selectedRowKeys}
            onSelectionChange={setSelectedRowKeys}
            sortState={sortState}
            onSort={(columnId, direction) => setSortState({columnId, direction})}
            variant="centered"
            emptyMessage="No recipients found."
          />
        </div>
      </div>
    </div>
  )
}
