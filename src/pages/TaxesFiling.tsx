import {Icon} from '@/components/ui/icon'
import {MercuryProBadge} from '@/components/ui/mercury-pro-badge'
import {taxRecipients, type TaxRecipient, type W9Status} from '@/data/tax-recipients'
import DSBadge from '@/design-system/DSBadge/DSBadge'
import DSButton from '@/design-system/DSButton/DSButton'
import DSCard from '@/design-system/DSCard/DSCard'
import DSCheckbox from '@/design-system/DSCheckbox/DSCheckbox'
import DSLink from '@/design-system/DSLink/DSLink'
import DSMoneyAmount from '@/design-system/DSMoneyAmount/DSMoneyAmount'
import DSSplitButton from '@/design-system/DSSplitButton/DSSplitButton'
import DSTabBar from '@/design-system/DSTabBar/DSTabBar'
import DSTable from '@/design-system/DSTable'
import {faBell, faFile, faMessage} from '@fortawesome/pro-regular-svg-icons'
import {
  faList,
  faMagnifyingGlass,
  faPlus,
  faRotateRight,
} from '@fortawesome/pro-solid-svg-icons'
import classnames from 'classnames'
import {useMemo, useState} from 'react'

const TAX_YEAR = 2026
const IRS_DEADLINE = '2/2/27'

type DocCategory = 'w9' | 'nec' | 'misc' | 'other'

const DOC_CATEGORIES: {value: DocCategory; label: string}[] = [
  {value: 'w9', label: 'W-9/W8-BEN'},
  {value: 'nec', label: '1099-NEC'},
  {value: 'misc', label: '1099-MISC'},
  {value: 'other', label: 'Other tax documents'},
]

interface TaxDocument {
  id: string
  name: string
}

const TAX_DOCUMENTS: Record<
  DocCategory,
  {title: string; description: string; files: TaxDocument[]}
> = {
  w9: {
    title: 'Recipient tax forms',
    description: "View your recipients' W-9s or W-8BENs.",
    files: [
      {id: 'w9-1', name: 'Karim Halabi W-9'},
      {id: 'w9-2', name: 'Jason Green W-9'},
      {id: 'w9-3', name: 'Stefanie Katz W-9'},
    ],
  },
  nec: {
    title: '1099-NEC forms',
    description: 'View filed 1099-NEC forms for your recipients.',
    files: [],
  },
  misc: {
    title: '1099-MISC forms',
    description: 'View filed 1099-MISC forms for your recipients.',
    files: [],
  },
  other: {
    title: 'Other tax documents',
    description: 'View other tax-related documents.',
    files: [],
  },
}

const W9_LABELS: Record<W9Status, string> = {
  invalid_state: 'Invalid State',
  missing_address: 'Missing Address',
  missing: 'Missing',
  requested: 'Requested',
  received: 'Received',
}

const W9_BADGE_TYPE: Record<W9Status, 'error' | 'neutral' | 'warning' | 'success'> =
  {
    invalid_state: 'error',
    missing_address: 'error',
    missing: 'neutral',
    requested: 'warning',
    received: 'success',
  }

const filingUpdates = [
  {
    id: '1',
    icon: faFile,
    iconColor: 'var(--ds-icon-error)',
    message: '4 recipients are missing W-9s Liam Carter +3 more',
    action: 'Request W-9s',
  },
  {
    id: '2',
    icon: faFile,
    iconColor: 'var(--ds-icon-error)',
    message: "Sarah Invalid State's W-9 has errors that need to be fixed",
  },
  {
    id: '3',
    icon: faFile,
    iconColor: 'var(--ds-icon-error)',
    message: "Tom Missing State's W-9 has errors that need to be fixed",
  },
  {
    id: '4',
    icon: faList,
    iconColor: 'var(--ds-icon-secondary)',
    message: 'Noah Miller has transactions that have not been assigned to a 1099',
  },
  {
    id: '5',
    icon: faMagnifyingGlass,
    iconColor: 'var(--ds-icon-secondary)',
    message: 'Sophia Bennet has no payments to file',
  },
]

function TaxDocumentsTab() {
  const [activeCategory, setActiveCategory] = useState<DocCategory>('w9')
  const [selectedDocs, setSelectedDocs] = useState<Set<string>>(new Set())

  const currentDocs = TAX_DOCUMENTS[activeCategory]

  const allSelected =
    currentDocs.files.length > 0 &&
    currentDocs.files.every(f => selectedDocs.has(f.id))
  const someSelected = currentDocs.files.some(f => selectedDocs.has(f.id))

  const handleSelectAll = () => {
    if (allSelected) {
      setSelectedDocs(new Set())
    } else {
      setSelectedDocs(new Set(currentDocs.files.map(f => f.id)))
    }
  }

  const handleToggle = (id: string) => {
    const next = new Set(selectedDocs)
    if (next.has(id)) {
      next.delete(id)
    } else {
      next.add(id)
    }
    setSelectedDocs(next)
  }

  return (
    <div className="flex" style={{minHeight: 400}}>
      <nav className="ds-tax-docs-sidebar">
        {DOC_CATEGORIES.map(cat => (
          <div
            key={cat.value}
            role="tab"
            tabIndex={0}
            aria-selected={activeCategory === cat.value}
            onClick={() => {
              setActiveCategory(cat.value)
              setSelectedDocs(new Set())
            }}
            onKeyDown={e => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                setActiveCategory(cat.value)
                setSelectedDocs(new Set())
              }
            }}
            className={classnames(
              'ds-tax-docs-sidebar-item',
              activeCategory === cat.value && 'ds-tax-docs-sidebar-item--active',
            )}
          >
            {cat.label}
          </div>
        ))}
      </nav>

      <div className="flex-1" style={{minWidth: 0, paddingLeft: 32}}>
        <h2 className="text-title-secondary m-0">{currentDocs.title}</h2>
        <p
          className="text-body m-0"
          style={{color: 'var(--ds-text-secondary)', marginTop: 4, marginBottom: 20}}
        >
          {currentDocs.description}
        </p>

        {currentDocs.files.length > 0 ? (
          <>
            <div className="ds-tax-doc-list">
              <div className="ds-tax-doc-list-header">
                <DSCheckbox
                  checked={
                    someSelected && !allSelected ? 'indeterminate' : allSelected
                  }
                  onChange={handleSelectAll}
                />
                <span
                  className="text-body-sm"
                  style={{color: 'var(--ds-text-secondary)'}}
                >
                  File name
                </span>
              </div>
              {currentDocs.files.map(file => (
                <div key={file.id} className="ds-tax-doc-list-row">
                  <DSCheckbox
                    checked={selectedDocs.has(file.id)}
                    onChange={() => handleToggle(file.id)}
                  />
                  <span className="text-body-demi">{file.name}</span>
                </div>
              ))}
            </div>
            <p
              className="text-body-sm m-0"
              style={{color: 'var(--ds-text-secondary)', marginTop: 24}}
            >
              These may have been uploaded directly by your recipients. Please verify
              and use these documents at your own discretion.
            </p>
          </>
        ) : (
          <p className="text-body" style={{color: 'var(--ds-text-secondary)'}}>
            No documents available.
          </p>
        )}
      </div>
    </div>
  )
}

function Form1099Cell({row, field}: {row: TaxRecipient; field: 'nec' | 'misc'}) {
  const status = field === 'nec' ? row.necStatus : row.miscStatus
  const amount = field === 'nec' ? row.nec1099 : row.misc1099

  if (status === 'no_payments') {
    return <DSBadge badgeType="error" label="No payments" />
  }
  if (status === 'unassigned') {
    return <DSBadge badgeType="pearl" label="Unassigned" />
  }
  if (amount == null) {
    return (
      <span className="text-body" style={{color: 'var(--ds-text-secondary)'}}>
        —
      </span>
    )
  }
  return <DSMoneyAmount dollars={amount} />
}

export function TaxesFiling() {
  const [activeTab, setActiveTab] = useState<'1099' | 'documents'>('1099')
  const [selectedRowKeys, setSelectedRowKeys] = useState<Set<string>>(new Set())
  const [sortState, setSortState] = useState<{
    columnId: string
    direction: 'asc' | 'desc' | false
  }>({
    columnId: 'w9',
    direction: 'asc',
  })

  const sortedRecipients = useMemo(() => {
    const sorted = [...taxRecipients]
    const {columnId, direction} = sortState
    if (!direction) {
      return sorted
    }
    sorted.sort((a, b) => {
      if (columnId === 'name') {
        const cmp = a.name.localeCompare(b.name)
        return direction === 'asc' ? cmp : -cmp
      }
      if (columnId === 'w9') {
        const order: W9Status[] = [
          'missing',
          'invalid_state',
          'missing_address',
          'requested',
          'received',
        ]
        const ia = order.indexOf(a.w9Status)
        const ib = order.indexOf(b.w9Status)
        const cmp = ia - ib
        return direction === 'asc' ? cmp : -cmp
      }
      return 0
    })
    return sorted
  }, [sortState])

  const allSelected =
    sortedRecipients.length > 0 &&
    sortedRecipients.every(r => selectedRowKeys.has(r.id))
  const someSelected = sortedRecipients.some(r => selectedRowKeys.has(r.id))

  const headerChecked = allSelected ? true : someSelected ? 'indeterminate' : false

  const toggleAll = () => {
    if (allSelected) {
      setSelectedRowKeys(new Set())
    } else {
      setSelectedRowKeys(new Set(sortedRecipients.map(r => r.id)))
    }
  }

  const toggleOne = (id: string) => {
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

  const getSorted = (columnId: string): 'asc' | 'desc' | false => {
    if (sortState.columnId !== columnId) {
      return false
    }
    return sortState.direction
  }

  const handleSort = (columnId: string, direction: 'asc' | 'desc' | false) => {
    setSortState({columnId, direction})
  }

  return (
    <div className="relative h-full overflow-x-hidden">
      <div className="h-full flex flex-col mx-auto px-4" style={{maxWidth: 968}}>
        <div className="mb-3">
          <div className="flex items-center gap-3">
            <h1 className="text-title-main m-0">Taxes</h1>
            <MercuryProBadge />
          </div>
        </div>

        <div style={{marginBottom: 16}}>
          <DSTabBar
            orderedHumanChoices={{
              '1099': '1099 Filing',
              documents: 'Tax Documents',
            }}
            selected={activeTab}
            onSelect={v => setActiveTab(v)}
          />
        </div>

        {activeTab === '1099' ? (
          <>
            <div
              className="flex flex-wrap items-center gap-3"
              style={{marginBottom: 24}}
            >
              <span
                className="text-body"
                style={{color: 'var(--ds-text-secondary)'}}
              >
                Tax Year {TAX_YEAR}
              </span>
              <div className="flex items-center" style={{marginLeft: 8}}>
                <DSSplitButton
                  icon={faPlus}
                  onPrimaryClick={() => {}}
                  dropdownMenuItems={[
                    {
                      uniqueId: 'add-individual',
                      label: 'Add individual',
                      onClick: () => {},
                    },
                    {
                      uniqueId: 'bulk-add',
                      label: 'Bulk add',
                      onClick: () => {},
                    },
                  ]}
                >
                  Add recipient
                </DSSplitButton>
              </div>
              <DSButton
                variant={{
                  style: 'tertiary',
                  size: 'small',
                  icon: {icon: faRotateRight, side: 'left'},
                }}
              >
                Refresh
              </DSButton>
              <div className="flex items-center gap-2" style={{marginLeft: 'auto'}}>
                <DSBadge
                  badgeType="highlight"
                  label={`IRS Deadline ${IRS_DEADLINE}`}
                  icon={{definition: faBell}}
                />
                <DSBadge
                  badgeType="highlight"
                  label="Feedback"
                  icon={{definition: faMessage}}
                />
              </div>
            </div>

            <div style={{marginBottom: 24}}>
              <DSCard className="ds-card" noHover>
                <div
                  data-slot="card-content"
                  className="ds-card-content flex flex-col gap-4"
                  style={{padding: 20}}
                >
                  <h3 className="text-title-minor m-0">Filing updates and tasks</h3>
                  <div className="ds-filing-updates-list">
                    {filingUpdates.map(item => (
                      <div key={item.id} className="ds-filing-updates-item">
                        <Icon
                          icon={item.icon}
                          size="small"
                          style={{
                            color: item.iconColor,
                            flexShrink: 0,
                          }}
                        />
                        <span className="text-body ds-filing-updates-message">
                          {item.message}
                        </span>
                        {item.action && (
                          <DSLink href="#" variant="primary">
                            {item.action}
                          </DSLink>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </DSCard>
            </div>

            <div className="flex-1 overflow-auto">
              <DSTable caption="Tax recipients">
                <DSTable.Head>
                  <DSTable.HeadCell.Checkbox
                    checked={headerChecked}
                    onChange={toggleAll}
                    width={40}
                  />
                  <DSTable.HeadCell.Sortable
                    sorted={getSorted('name')}
                    onSort={dir => handleSort('name', dir)}
                  >
                    Name
                  </DSTable.HeadCell.Sortable>
                  <DSTable.HeadCell.Sortable
                    sorted={getSorted('w9')}
                    onSort={dir => handleSort('w9', dir)}
                  >
                    W-9
                  </DSTable.HeadCell.Sortable>
                  <DSTable.HeadCell alignment="end">1099-NEC</DSTable.HeadCell>
                  <DSTable.HeadCell alignment="end">1099-MISC</DSTable.HeadCell>
                </DSTable.Head>
                <DSTable.Body>
                  {sortedRecipients.map(row => (
                    <DSTable.Row
                      key={row.id}
                      id={row.id}
                      selected={selectedRowKeys.has(row.id)}
                    >
                      <DSTable.Cell.Checkbox
                        checkboxProps={{
                          checked: selectedRowKeys.has(row.id),
                          onClick: () => toggleOne(row.id),
                        }}
                        width={40}
                      />
                      <DSTable.Cell.Text>{row.name}</DSTable.Cell.Text>
                      <DSTable.Cell.Badge
                        badgeProps={{
                          badgeType: W9_BADGE_TYPE[row.w9Status],
                          label: W9_LABELS[row.w9Status],
                        }}
                      />
                      <DSTable.Cell.Custom alignment="end">
                        <Form1099Cell row={row} field="nec" />
                      </DSTable.Cell.Custom>
                      <DSTable.Cell.Custom alignment="end">
                        <Form1099Cell row={row} field="misc" />
                      </DSTable.Cell.Custom>
                    </DSTable.Row>
                  ))}
                </DSTable.Body>
              </DSTable>
            </div>
          </>
        ) : (
          <TaxDocumentsTab />
        )}
      </div>
    </div>
  )
}
