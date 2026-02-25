import {Icon} from '@/components/ui/icon'
import DSButton from '@/design-system/DSButton/DSButton'
import type {TChecked} from '@/design-system/DSCheckbox/DSCheckbox'
import {DSBooleanChip} from '@/design-system/DSChip/Variants/DSBooleanChip/DSBooleanChip'
import DSPageHeader from '@/design-system/DSPageHeader/DSPageHeader'
import DSSplitButton from '@/design-system/DSSplitButton/DSSplitButton'
import DSTable from '@/design-system/DSTable'
import {
  faBarsFilter,
  faClock,
  faDownload,
  faFile,
  faPaperPlane,
} from '@fortawesome/pro-regular-svg-icons'
import {faList, faPlus} from '@fortawesome/pro-solid-svg-icons'
import {useCallback, useMemo, useState} from 'react'

type TaxDocStatus = 'none' | 'received' | 'pending'
type RecipientFilter = 'all' | 'has_tax_docs' | 'needs_tax_docs'
type SortColumn = 'name' | 'totalPaid' | 'lastPaid'
type SortDirection = 'asc' | 'desc' | false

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
  const [selectedKeys, setSelectedKeys] = useState<Set<string>>(new Set())
  const [sortColumn, setSortColumn] = useState<SortColumn>('lastPaid')
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc')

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
    if (sortDirection === false) {
      return sorted
    }
    sorted.sort((a, b) => {
      let cmp = 0
      if (sortColumn === 'name') {
        cmp = a.name.localeCompare(b.name)
      } else if (sortColumn === 'totalPaid') {
        cmp = a.totalPaid - b.totalPaid
      } else if (sortColumn === 'lastPaid') {
        cmp = new Date(a.lastPaid).getTime() - new Date(b.lastPaid).getTime()
      }
      return sortDirection === 'asc' ? cmp : -cmp
    })
    return sorted
  }, [filteredRecipients, sortColumn, sortDirection])

  const handleSort = (column: SortColumn) => (mode: 'asc' | 'desc' | false) => {
    setSortColumn(column)
    setSortDirection(mode)
  }

  const sortedFor = (column: SortColumn): 'asc' | 'desc' | false => {
    return sortColumn === column ? sortDirection : false
  }

  // --- Selection helpers ---
  const allKeys = useMemo(() => sortedRecipients.map(r => r.id), [sortedRecipients])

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
        <div style={{marginBottom: 4}}>
          <DSPageHeader
            title="Recipients"
            mainControl={
              <DSSplitButton
                icon={faPlus}
                onPrimaryClick={() => {}}
                dropdownMenuItems={[
                  {
                    uniqueId: 'create-individual',
                    label: 'Create individual',
                    onClick: () => {},
                  },
                  {
                    uniqueId: 'bulk-create',
                    label: 'Bulk create',
                    onClick: () => {},
                  },
                ]}
              >
                Create recipient
              </DSSplitButton>
            }
          />
        </div>

        <div className="flex items-center gap-2" style={{marginBottom: 16}}>
          <DSBooleanChip
            label="All"
            active={activeFilter === 'all'}
            onClick={() => setActiveFilter('all')}
          />
          <DSBooleanChip
            label="Has Tax Docs"
            active={activeFilter === 'has_tax_docs'}
            onClick={() => setActiveFilter('has_tax_docs')}
          />
          <DSBooleanChip
            label="Needs Tax Docs"
            active={activeFilter === 'needs_tax_docs'}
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
          <DSTable caption="Recipients">
            <DSTable.Head>
              <DSTable.HeadCell.Checkbox
                checked={headCheckboxChecked}
                onChange={handleHeadCheckboxChange}
              />
              <DSTable.HeadCell.Sortable
                sorted={sortedFor('name')}
                onSort={handleSort('name')}
              >
                Name
              </DSTable.HeadCell.Sortable>
              <DSTable.HeadCell.Sortable
                alignment="end"
                width={140}
                sorted={sortedFor('totalPaid')}
                onSort={handleSort('totalPaid')}
              >
                Total paid
              </DSTable.HeadCell.Sortable>
              <DSTable.HeadCell.Sortable
                width={110}
                sorted={sortedFor('lastPaid')}
                onSort={handleSort('lastPaid')}
              >
                Last paid
              </DSTable.HeadCell.Sortable>
              <DSTable.HeadCell width={150}>Status</DSTable.HeadCell>
              <DSTable.HeadCell width={90} alignment="center">
                Tax docs
              </DSTable.HeadCell>
              <DSTable.HeadCell width={90} />
            </DSTable.Head>

            <DSTable.Body>
              {sortedRecipients.length === 0 ? (
                <DSTable.Row id="empty-row">
                  <DSTable.Cell alignment="center">
                    <span className="text-body">No recipients found.</span>
                  </DSTable.Cell>
                </DSTable.Row>
              ) : (
                sortedRecipients.map(row => (
                  <DSTable.Row
                    key={row.id}
                    id={`recipient-${row.id}`}
                    selected={selectedKeys.has(row.id)}
                  >
                    <DSTable.Cell.Checkbox
                      checkboxProps={{
                        checked: selectedKeys.has(row.id),
                        onClick: () => toggleRowSelection(row.id),
                        'aria-label': `Select ${row.name}`,
                      }}
                    />
                    <DSTable.Cell.AvatarText avatarProps={{name: row.name}}>
                      {row.name}
                    </DSTable.Cell.AvatarText>
                    <DSTable.Cell.Amount alignment="end" dollars={row.totalPaid} />
                    <DSTable.Cell.Date format="MMM d">
                      {row.lastPaid}
                    </DSTable.Cell.Date>
                    {row.hasPendingDetails ? (
                      <DSTable.Cell.Badge
                        badgeProps={{
                          badgeType: 'highlight',
                          label: 'Pending details',
                        }}
                      />
                    ) : (
                      <DSTable.Cell.Empty />
                    )}
                    <DSTable.Cell.Custom alignment="center">
                      <div className="flex items-center justify-center">
                        <TaxDocIcon status={row.taxDocStatus} />
                      </div>
                    </DSTable.Cell.Custom>
                    <DSTable.Cell.Custom>
                      <div className="flex items-center gap-1">
                        <DSButton
                          variant={{
                            style: 'tertiary',
                            size: 'small',
                            icon: {
                              icon: faList,
                              side: 'center',
                            },
                          }}
                          aria-label="Transactions"
                        >
                          Transactions
                        </DSButton>
                        <DSButton
                          variant={{
                            style: 'tertiary',
                            size: 'small',
                            icon: {
                              icon: faPaperPlane,
                              side: 'center',
                            },
                          }}
                          aria-label="Send"
                        >
                          Send
                        </DSButton>
                      </div>
                    </DSTable.Cell.Custom>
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
