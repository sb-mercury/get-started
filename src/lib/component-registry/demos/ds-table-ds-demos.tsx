import DSTable from '@/design-system/DSTable'
import {faBuilding, faCreditCard} from '@fortawesome/pro-regular-svg-icons'
import {faGlobe, faLandmark} from '@fortawesome/pro-solid-svg-icons'
import {
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type SortingState,
} from '@tanstack/react-table'
import type React from 'react'
import {useMemo, useState} from 'react'

// ============================================================================
// Shared sample data
// ============================================================================

interface Person {
  id: string
  name: string
  email: string
  role: string
  department: string
}

const samplePeople: Person[] = [
  {
    id: '1',
    name: 'Alice Johnson',
    email: 'alice@mercury.com',
    role: 'Engineer',
    department: 'Engineering',
  },
  {
    id: '2',
    name: 'Bob Chen',
    email: 'bob@mercury.com',
    role: 'Designer',
    department: 'Product',
  },
  {
    id: '3',
    name: 'Carol Davis',
    email: 'carol@mercury.com',
    role: 'Manager',
    department: 'Operations',
  },
  {
    id: '4',
    name: 'Dan Park',
    email: 'dan@mercury.com',
    role: 'Analyst',
    department: 'Finance',
  },
  {
    id: '5',
    name: 'Eva Martinez',
    email: 'eva@mercury.com',
    role: 'Engineer',
    department: 'Engineering',
  },
]

// ============================================================================
// 1. DSTableDefaultDemo — Basic 4-column table, no sorting
// ============================================================================

export function DSTableDSDefaultDemo() {
  return (
    <DSTable caption="Team members">
      <DSTable.Head>
        <DSTable.HeadCell>Name</DSTable.HeadCell>
        <DSTable.HeadCell>Email</DSTable.HeadCell>
        <DSTable.HeadCell>Role</DSTable.HeadCell>
        <DSTable.HeadCell>Department</DSTable.HeadCell>
      </DSTable.Head>
      <DSTable.Body>
        {samplePeople.map(person => (
          <DSTable.Row key={person.id} id={person.id}>
            <DSTable.Cell.Text>{person.name}</DSTable.Cell.Text>
            <DSTable.Cell.Text textProps={{color: 'text-secondary'}}>
              {person.email}
            </DSTable.Cell.Text>
            <DSTable.Cell.Text>{person.role}</DSTable.Cell.Text>
            <DSTable.Cell.Text>{person.department}</DSTable.Cell.Text>
          </DSTable.Row>
        ))}
      </DSTable.Body>
    </DSTable>
  )
}

// ============================================================================
// 2. DSTableSortableDemo — TanStack sorting integration
// ============================================================================

export function DSTableDSSortableDemo() {
  const [sorting, setSorting] = useState<SortingState>([])

  const columns = useMemo<ColumnDef<Person>[]>(
    () => [
      {
        accessorKey: 'name',
        header: 'Name',
      },
      {
        accessorKey: 'email',
        header: 'Email',
      },
      {
        accessorKey: 'role',
        header: 'Role',
      },
      {
        accessorKey: 'department',
        header: 'Department',
      },
    ],
    [],
  )

  const table = useReactTable({
    data: samplePeople,
    columns,
    state: {sorting},
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  })

  const getSorted = (columnId: string): 'asc' | 'desc' | false => {
    const sort = sorting.find(s => s.id === columnId)
    if (!sort) {
      return false
    }
    return sort.desc ? 'desc' : 'asc'
  }

  const handleSort = (columnId: string, direction: 'asc' | 'desc' | false) => {
    if (direction === false) {
      setSorting(prev => prev.filter(s => s.id !== columnId))
    } else {
      setSorting([{id: columnId, desc: direction === 'desc'}])
    }
  }

  return (
    <DSTable caption="Sortable team members">
      <DSTable.Head>
        {table.getHeaderGroups().map(headerGroup =>
          headerGroup.headers.map(header => (
            <DSTable.HeadCell.Sortable
              key={header.id}
              sorted={getSorted(header.id)}
              onSort={dir => handleSort(header.id, dir)}
            >
              {
                flexRender(
                  header.column.columnDef.header,
                  header.getContext(),
                ) as string
              }
            </DSTable.HeadCell.Sortable>
          )),
        )}
      </DSTable.Head>
      <DSTable.Body>
        {table.getRowModel().rows.map(row => (
          <DSTable.Row key={row.id} id={row.id}>
            {row.getVisibleCells().map(cell => (
              <DSTable.Cell.Text key={cell.id}>
                {flexRender(cell.column.columnDef.cell, cell.getContext())}
              </DSTable.Cell.Text>
            ))}
          </DSTable.Row>
        ))}
      </DSTable.Body>
    </DSTable>
  )
}

// ============================================================================
// 3. DSTableCellTypesDemo — Showcase different cell variants
// ============================================================================

interface CellTypeRow {
  id: string
  name: string
  subtitle: string
  amount: number
  date: string
  status: 'success' | 'pending' | 'error'
  statusLabel: string
  channel: string
}

const cellTypeData: CellTypeRow[] = [
  {
    id: '1',
    name: 'Stripe',
    subtitle: 'Payment processor',
    amount: 12500.0,
    date: '2025-12-15',
    status: 'success',
    statusLabel: 'Completed',
    channel: 'Online',
  },
  {
    id: '2',
    name: 'AWS',
    subtitle: 'Cloud services',
    amount: -4320.5,
    date: '2025-12-14',
    status: 'pending',
    statusLabel: 'Pending',
    channel: 'Wire',
  },
  {
    id: '3',
    name: 'WeWork',
    subtitle: 'Office lease',
    amount: -8750.0,
    date: '2025-12-13',
    status: 'error',
    statusLabel: 'Failed',
    channel: 'ACH',
  },
  {
    id: '4',
    name: 'Shopify',
    subtitle: 'E-commerce platform',
    amount: 34200.75,
    date: '2025-12-12',
    status: 'success',
    statusLabel: 'Completed',
    channel: 'Card',
  },
]

const channelIcons: Record<string, typeof faGlobe> = {
  Online: faGlobe,
  Wire: faLandmark,
  ACH: faBuilding,
  Card: faCreditCard,
}

export function DSTableDSCellTypesDemo() {
  return (
    <DSTable caption="Cell type showcase">
      <DSTable.Head>
        <DSTable.HeadCell>Name (Text + subLabel)</DSTable.HeadCell>
        <DSTable.HeadCell alignment="end">Amount</DSTable.HeadCell>
        <DSTable.HeadCell>Date</DSTable.HeadCell>
        <DSTable.HeadCell>Status (Badge)</DSTable.HeadCell>
        <DSTable.HeadCell>Channel (IconText)</DSTable.HeadCell>
      </DSTable.Head>
      <DSTable.Body>
        {cellTypeData.map(row => (
          <DSTable.Row key={row.id} id={row.id}>
            <DSTable.Cell.Text subLabel={row.subtitle}>{row.name}</DSTable.Cell.Text>
            <DSTable.Cell.Amount
              dollars={row.amount}
              alignment="end"
              makePositiveGreen
            />
            <DSTable.Cell.Date>{row.date}</DSTable.Cell.Date>
            <DSTable.Cell.Badge
              badgeProps={{
                badgeType: row.status,
                label: row.statusLabel,
              }}
            />
            <DSTable.Cell.IconText icon={channelIcons[row.channel] ?? faGlobe}>
              {row.channel}
            </DSTable.Cell.IconText>
          </DSTable.Row>
        ))}
      </DSTable.Body>
    </DSTable>
  )
}

// ============================================================================
// 4. DSTableSelectionDemo — Checkbox column with select-all
// ============================================================================

export function DSTableDSSelectionDemo() {
  const [selected, setSelected] = useState<Set<string>>(new Set())

  const allSelected = selected.size === samplePeople.length
  const someSelected = selected.size > 0 && selected.size < samplePeople.length

  const headerChecked = allSelected ? true : someSelected ? 'indeterminate' : false

  const toggleAll = () => {
    if (allSelected) {
      setSelected(new Set())
    } else {
      setSelected(new Set(samplePeople.map(p => p.id)))
    }
  }

  const toggleOne = (id: string) => {
    setSelected(prev => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  return (
    <div className="flex flex-col gap-2">
      <span className="text-label-demi" style={{color: 'var(--ds-text-secondary)'}}>
        {selected.size} of {samplePeople.length} selected
      </span>
      <DSTable caption="Selectable team members">
        <DSTable.Head>
          <DSTable.HeadCell.Checkbox
            checked={headerChecked}
            onChange={toggleAll}
            width={40}
          />
          <DSTable.HeadCell>Name</DSTable.HeadCell>
          <DSTable.HeadCell>Email</DSTable.HeadCell>
          <DSTable.HeadCell>Role</DSTable.HeadCell>
          <DSTable.HeadCell>Department</DSTable.HeadCell>
        </DSTable.Head>
        <DSTable.Body>
          {samplePeople.map(person => (
            <DSTable.Row key={person.id} id={person.id}>
              <DSTable.Cell.Checkbox
                checkboxProps={{
                  checked: selected.has(person.id),
                  onClick: () => toggleOne(person.id),
                }}
                width={40}
              />
              <DSTable.Cell.Text>{person.name}</DSTable.Cell.Text>
              <DSTable.Cell.Text textProps={{color: 'text-secondary'}}>
                {person.email}
              </DSTable.Cell.Text>
              <DSTable.Cell.Text>{person.role}</DSTable.Cell.Text>
              <DSTable.Cell.Text>{person.department}</DSTable.Cell.Text>
            </DSTable.Row>
          ))}
        </DSTable.Body>
      </DSTable>
    </div>
  )
}

// ============================================================================
// 5. DSTableLoadingDemo — Table with status="pending"
// ============================================================================

export function DSTableDSLoadingDemo() {
  return (
    <DSTable caption="Loading table" status="pending">
      <DSTable.Head>
        <DSTable.HeadCell>Name</DSTable.HeadCell>
        <DSTable.HeadCell>Email</DSTable.HeadCell>
        <DSTable.HeadCell>Role</DSTable.HeadCell>
        <DSTable.HeadCell>Department</DSTable.HeadCell>
      </DSTable.Head>
      <DSTable.Body>
        {[
          ['72%', '90%', '55%', '80%'],
          ['58%', '75%', '68%', '45%'],
          ['85%', '60%', '78%', '65%'],
          ['45%', '82%', '50%', '90%'],
          ['68%', '55%', '85%', '60%'],
        ].map((widths, i) => (
          <DSTable.Row key={`row-${i}`} id={`row-${i}`}>
            <DSTable.Cell loading loadingWidth={widths[0]} />
            <DSTable.Cell loading loadingWidth={widths[1]} />
            <DSTable.Cell loading loadingWidth={widths[2]} />
            <DSTable.Cell loading loadingWidth={widths[3]} />
          </DSTable.Row>
        ))}
      </DSTable.Body>
    </DSTable>
  )
}

// ============================================================================
// 6. DSTableEmptyDemo — Table with status="noData"
// ============================================================================

export function DSTableDSEmptyDemo() {
  return (
    <DSTable caption="Empty table" status="noData">
      <DSTable.Head>
        <DSTable.HeadCell>Name</DSTable.HeadCell>
        <DSTable.HeadCell>Email</DSTable.HeadCell>
        <DSTable.HeadCell>Role</DSTable.HeadCell>
        <DSTable.HeadCell>Department</DSTable.HeadCell>
      </DSTable.Head>
      <DSTable.Body>
        {/* No rows — the noData overlay handles the message */}
        <DSTable.Row id="empty-placeholder">
          <DSTable.Cell.Empty />
          <DSTable.Cell.Empty />
          <DSTable.Cell.Empty />
          <DSTable.Cell.Empty />
        </DSTable.Row>
      </DSTable.Body>
    </DSTable>
  )
}

// ============================================================================
// Variant component map for ComponentDetail page
// ============================================================================

export const dsTableDSVariantComponents: Record<string, React.ComponentType> = {
  Default: DSTableDSDefaultDemo,
  'Sortable (TanStack)': DSTableDSSortableDemo,
  'Cell Types': DSTableDSCellTypesDemo,
  Selection: DSTableDSSelectionDemo,
  Loading: DSTableDSLoadingDemo,
  Empty: DSTableDSEmptyDemo,
}
