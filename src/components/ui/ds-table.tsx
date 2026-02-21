'use client'

import classnames from 'classnames'
import React from 'react'
import {DSCheckbox} from './ds-checkbox'
import {DSMoneyAmount} from './ds-money-amount'
import {DSTableDetailPanel, type DetailPanelField} from './ds-table-detail-panel'

// ============================================================================
// DSTable Variants
// ============================================================================

type DSTableSize = 'sm' | 'md' | 'lg'
type DSTableVariant = 'default' | 'striped' | 'bordered' | 'fullWidth' | 'centered'

function dsTableVariants({
  size = 'md',
  variant = 'default',
}: {
  size?: DSTableSize | null
  variant?: DSTableVariant | null
} = {}) {
  return classnames(
    'w-full caption-bottom table-fixed border-collapse',
    size === 'sm' && 'text-tiny',
    size === 'md' && 'text-body',
    size === 'lg' && 'text-body-lg',
    variant === 'striped' && 'ds-table-striped',
    variant === 'bordered' && 'border border-border rounded-lg overflow-hidden',
    variant === 'fullWidth' && 'ds-table-full-width',
  )
}

function dsTableHeaderVariants({
  size = 'md',
  sortable = false,
  isFirst = false,
  isLast = false,
  isFirstCentered = false,
}: {
  size?: DSTableSize | null
  sortable?: boolean | null
  isFirst?: boolean | null
  isLast?: boolean | null
  isFirstCentered?: boolean | null
} = {}) {
  return classnames(
    'ds-table-header-cell',
    size === 'sm' && 'h-10 py-2',
    size === 'md' && 'h-11 py-2.5',
    size === 'lg' && 'h-12 py-3',
    sortable && 'cursor-pointer select-none ds-table-header-sortable',
    isFirst ? 'pl-4' : 'pl-3',
    isLast ? 'pr-4' : 'pr-3',
    isFirstCentered && 'ds-table-first-centered',
  )
}

function dsTableRowVariants({
  interactive: _interactive = true,
  selected = false,
  extendedHover = false,
}: {
  interactive?: boolean | null
  selected?: boolean | null
  extendedHover?: boolean | null
} = {}) {
  return classnames(
    'group border-b border-border transition-colors bg-background cursor-pointer relative',
    selected && 'ds-table-row-selected',
    extendedHover ? 'ds-table-row-extended-hover' : 'ds-table-row-hover',
  )
}

type DSTableCellAlign = 'left' | 'center' | 'right'

function dsTableCellVariants({
  size: _size = 'md',
  align = 'left',
  isFirst = false,
  isLast = false,
  isFirstCentered = false,
}: {
  size?: DSTableSize | null
  align?: DSTableCellAlign | null
  isFirst?: boolean | null
  isLast?: boolean | null
  isFirstCentered?: boolean | null
} = {}) {
  return classnames(
    // Body row height: 64px (border is on <tr>, so not included here)
    'ds-table-body-cell',
    // Row height is controlled via `.ds-table-body-cell { height: 50px; }` in CSS.
    // Keep vertical padding at 0 so rows are exactly 50px excluding the <tr> border.
    'py-0',
    align === 'left' && 'text-left',
    align === 'center' && 'text-center',
    align === 'right' && 'text-right',
    isFirst ? 'pl-4' : 'pl-3',
    isLast ? 'pr-4' : 'pr-3',
    isFirstCentered && 'ds-table-first-centered',
  )
}

// ============================================================================
// Column Header Icons (SVG)
// ============================================================================

function ArrowUpIcon({className}: {className?: string}) {
  return (
    <svg
      className={classnames('ds-table-sort-icon', className)}
      viewBox="0 0 384 512"
      fill="currentColor"
    >
      <path d="M214.6 41.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 141.2V448c0 17.7 14.3 32 32 32s32-14.3 32-32V141.2L329.4 246.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z" />
    </svg>
  )
}

function ArrowDownIcon({className}: {className?: string}) {
  return (
    <svg
      className={classnames('ds-table-sort-icon', className)}
      viewBox="0 0 384 512"
      fill="currentColor"
    >
      <path d="M169.4 470.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 370.8V64c0-17.7-14.3-32-32-32s-32 14.3-32 32v306.7L54.6 265.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z" />
    </svg>
  )
}

function ArrowUpDownIcon({className}: {className?: string}) {
  return (
    <svg
      className={classnames('ds-table-sort-icon', className)}
      viewBox="0 0 576 512"
      fill="currentColor"
    >
      <path d="M151.6 42.4C145.5 35.8 136 32 126.1 32s-19.4 3.8-25.5 10.4l-88 96c-11.9 13-11.1 33.3 2 45.2s33.3 11.1 45.2-2L96 141.2V432c0 17.7 14.3 32 32 32s32-14.3 32-32V141.2l36.2 39.4c11.9 13 32.2 13.9 45.2 2s13.9-32.2 2-45.2l-92.8-96zM320 480h32c17.7 0 32-14.3 32-32s-14.3-32-32-32H320c-17.7 0-32 14.3-32 32s14.3 32 32 32zm0-128h96c17.7 0 32-14.3 32-32s-14.3-32-32-32H320c-17.7 0-32 14.3-32 32s14.3 32 32 32zm0-128H480c17.7 0 32-14.3 32-32s-14.3-32-32-32H320c-17.7 0-32 14.3-32 32s14.3 32 32 32zm0-128H544c17.7 0 32-14.3 32-32s-14.3-32-32-32H320c-17.7 0-32 14.3-32 32s14.3 32 32 32z" />
    </svg>
  )
}

// ============================================================================
// Column Label Component (matches Figma design)
// ============================================================================

interface ColumnLabelProps {
  title: string
  sortState?: 'none' | 'asc' | 'desc'
  sortable?: boolean
  aligned?: 'left' | 'center' | 'right'
  onClick?: () => void
}

function ColumnLabel({
  title,
  sortState = 'none',
  sortable = false,
  aligned = 'left',
  onClick,
}: ColumnLabelProps) {
  const isRightAligned = aligned === 'right'

  // Container uses negative margin to allow hover bg to extend beyond text alignment
  // Padding matches Figma: left-aligned 6px/2px, right-aligned 2px/6px
  const containerClasses = classnames(
    'group inline-flex items-center overflow-clip rounded-sm transition-colors',
    sortable && 'cursor-pointer ds-column-label-sortable',
  )

  const textElement = <span className="ds-column-label-text">{title}</span>

  // Icon container is always 24x24, but content varies based on sort state
  const iconContainer = (
    <span className="flex items-center justify-center w-6 h-6 shrink-0">
      {sortState === 'asc' ? (
        <ArrowUpIcon className="text-ds-700" />
      ) : sortState === 'desc' ? (
        <ArrowDownIcon className="text-ds-700" />
      ) : sortable ? (
        // Figma: show arrow-up-arrow-down on hover when not sorted
        <ArrowUpDownIcon className="text-ds-400 ds-table-sort-icon-hover" />
      ) : null}
    </span>
  )

  return (
    <span
      className={containerClasses}
      onClick={onClick}
      role={sortable ? 'button' : undefined}
      tabIndex={sortable ? 0 : undefined}
    >
      {isRightAligned ? (
        <>
          {iconContainer}
          {textElement}
        </>
      ) : (
        <>
          {textElement}
          {iconContainer}
        </>
      )}
    </span>
  )
}

// Legacy SortIcon for backwards compatibility
interface SortIconProps {
  direction: 'asc' | 'desc' | null
}

function SortIcon({direction}: SortIconProps) {
  if (direction === 'asc') {
    return <ArrowUpIcon className="ml-1 text-ds-700" />
  }
  if (direction === 'desc') {
    return <ArrowDownIcon className="ml-1 text-ds-700" />
  }
  return null
}

// ============================================================================
// Types
// ============================================================================

export type SortDirection = 'asc' | 'desc' | null

export interface DSTableColumn<T> {
  /** Unique identifier for the column */
  id: string
  /** Header text to display */
  header: string
  /** Key to access data from row object, or render function */
  accessor: keyof T | ((row: T) => React.ReactNode)
  /** Column alignment */
  align?: 'left' | 'center' | 'right'
  /** Column width (CSS value) */
  width?: string
  /** Whether this column is sortable */
  sortable?: boolean
  /** Custom cell renderer */
  cell?: (value: unknown, row: T) => React.ReactNode
}

// ============================================================================
// Money column helpers
// ============================================================================

function isAmountColumn(column: Pick<DSTableColumn<unknown>, 'id' | 'header'>) {
  const id = column.id.toLowerCase()
  const header = column.header.toLowerCase()
  return id.includes('amount') || header.includes('amount')
}

function isMoneyLikeColumnName(
  column: Pick<DSTableColumn<unknown>, 'id' | 'header'>,
) {
  const id = column.id.toLowerCase()
  const header = column.header.toLowerCase()

  // Broader than "amount" to cover real-world money fields (e.g. "spentThisMonth")
  const tokens = [
    'amount',
    'spent',
    'total',
    'balance',
    'price',
    'cost',
    'fee',
    'paid',
    'due',
    'payment',
    'revenue',
    'income',
    'expense',
  ]

  return tokens.some(t => id.includes(t) || header.includes(t))
}

function parseMoneyString(value: string): number | null {
  const raw = value.trim()
  if (!raw) return null

  // Handle "(123.45)" as negative
  const isParensNegative = raw.startsWith('(') && raw.endsWith(')')
  const normalized = (isParensNegative ? raw.slice(1, -1) : raw)
    .replaceAll('−', '-')
    .replaceAll(',', '')
    .replaceAll('$', '')
    .trim()

  // Strip everything except digits, sign, and decimal point
  const cleaned = normalized.replace(/[^\d.+-]/g, '')
  if (!cleaned) return null

  const parsed = Number.parseFloat(cleaned)
  if (!Number.isFinite(parsed)) return null

  return isParensNegative ? -parsed : parsed
}

function coerceMoneyValue(value: unknown): number | null {
  if (typeof value === 'number' && Number.isFinite(value)) return value
  if (typeof value === 'string') return parseMoneyString(value)
  return null
}

function formatDetailValue(value: unknown): React.ReactNode {
  if (value === null || value === undefined) return '-'

  if (typeof value === 'string') {
    return value.trim() ? value : '-'
  }

  if (
    typeof value === 'number' ||
    typeof value === 'boolean' ||
    typeof value === 'bigint'
  ) {
    return String(value)
  }

  if (value instanceof Date) {
    return value.toLocaleString()
  }

  if (React.isValidElement(value)) {
    return '[Rendered value]'
  }

  if (typeof value === 'object') {
    try {
      const asJson = JSON.stringify(value)
      return asJson && asJson !== '{}' ? asJson : '-'
    } catch {
      return '[Complex value]'
    }
  }

  return String(value)
}

export interface DSTableDetailPanelRenderContext<T> {
  /** The currently selected row (or null if none is selected) */
  row: T | null
  /** Whether the detail panel should be visible */
  isOpen: boolean
  /** Helper to close the detail panel from within the renderer */
  close: () => void
}

export interface DSTableProps<T> {
  /** Table size variant */
  size?: DSTableSize | null
  /** Table style variant */
  variant?: DSTableVariant | null
  /** Array of column definitions */
  columns: DSTableColumn<T>[]
  /** Array of data rows */
  data: T[]
  /** Function to get unique key for each row */
  getRowKey: (row: T) => string
  /** Additional className for the table container */
  className?: string
  /** Additional className for the table */
  tableClassName?: string
  /** Callback when row is clicked */
  onRowClick?: (row: T) => void
  /** Currently selected row key */
  selectedRowKey?: string | null
  /** Callback when sort changes */
  onSort?: (columnId: string, direction: SortDirection) => void
  /** Current sort state */
  sortState?: {columnId: string; direction: SortDirection}
  /** Show loading skeleton */
  loading?: boolean
  /** Number of skeleton rows to show when loading */
  loadingRowCount?: number
  /** Empty state message */
  emptyMessage?: string
  /** Empty state component */
  emptyComponent?: React.ReactNode
  /** Sticky header */
  stickyHeader?: boolean
  /** Enable row selection with checkboxes */
  selectable?: boolean
  /** Set of selected row keys */
  selectedRowKeys?: Set<string>
  /** Callback when selection changes */
  onSelectionChange?: (selectedKeys: Set<string>) => void
  /** Optional renderer to show a row detail panel (click row to toggle) */
  renderDetailPanel?: (
    context: DSTableDetailPanelRenderContext<T>,
  ) => React.ReactNode
  /** Callback fired when the detail panel open state changes */
  onDetailPanelOpenChange?: (open: boolean, row: T | null) => void
  /** Initial row key to open detail panel for on mount */
  initialDetailRowKey?: string | null
}

// ============================================================================
// DSTable Component
// ============================================================================

function DSTableComponent<T>(
  {
    columns,
    data,
    getRowKey,
    className,
    tableClassName,
    size = 'md',
    variant = 'default',
    onRowClick,
    selectedRowKey,
    onSort,
    sortState,
    loading = false,
    loadingRowCount = 5,
    emptyMessage = 'No data available',
    emptyComponent,
    stickyHeader = false,
    selectable = false,
    selectedRowKeys = new Set(),
    onSelectionChange,
    renderDetailPanel,
    onDetailPanelOpenChange,
    initialDetailRowKey,
  }: DSTableProps<T>,
  ref: React.ForwardedRef<HTMLTableElement>,
) {
  // `detailPanelOpenRow` controls whether the panel is open.
  // `detailPanelRenderRow` keeps the last selected row mounted so the panel can animate out smoothly.
  const [detailPanelOpenRow, setDetailPanelOpenRow] = React.useState<T | null>(null)
  const [detailPanelRenderRow, setDetailPanelRenderRow] = React.useState<T | null>(
    null,
  )

  const closeDetailPanel = React.useCallback(() => {
    setDetailPanelOpenRow(null)
    onDetailPanelOpenChange?.(false, null)
  }, [onDetailPanelOpenChange])

  const getCellValue = React.useCallback((row: T, column: DSTableColumn<T>) => {
    if (typeof column.accessor === 'function') {
      return column.accessor(row)
    }
    return row[column.accessor]
  }, [])

  const defaultDetailPanelFields = React.useMemo<DetailPanelField<T>[]>(() => {
    return columns.map(column => ({
      id: column.id,
      label: column.header,
      type: 'text',
      getValue: (rowData: T) => formatDetailValue(getCellValue(rowData, column)),
    }))
  }, [columns, getCellValue])

  const getDefaultPanelTitle = React.useCallback(
    (row: T) => {
      const firstColumn = columns[0]
      if (!firstColumn) return `Row ${getRowKey(row)}`
      const primaryValue = formatDetailValue(getCellValue(row, firstColumn))
      if (typeof primaryValue === 'string' && primaryValue !== '-')
        return primaryValue
      return `Row ${getRowKey(row)}`
    },
    [columns, getCellValue, getRowKey],
  )

  const defaultDetailPanelRenderer = React.useCallback(
    ({row, isOpen, close}: DSTableDetailPanelRenderContext<T>) => (
      <DSTableDetailPanel
        row={row}
        isOpen={isOpen}
        onClose={close}
        title={getDefaultPanelTitle}
        fields={defaultDetailPanelFields}
      />
    ),
    [defaultDetailPanelFields, getDefaultPanelTitle],
  )

  const detailPanelRenderer = renderDetailPanel ?? defaultDetailPanelRenderer

  // Close the detail panel if the selected row no longer exists (e.g., after filtering)
  React.useEffect(() => {
    if (!detailPanelRenderRow) return

    const selectedKey = getRowKey(detailPanelRenderRow)
    const stillExists = data.some(row => getRowKey(row) === selectedKey)

    if (!stillExists) {
      setDetailPanelOpenRow(null)
      setDetailPanelRenderRow(null)
      onDetailPanelOpenChange?.(false, null)
    }
  }, [data, detailPanelRenderRow, getRowKey, onDetailPanelOpenChange])

  // Track if we've processed the initial detail row key
  const initialDetailRowProcessed = React.useRef(false)

  // Open detail panel for initial row when data is available
  React.useEffect(() => {
    if (!initialDetailRowKey || initialDetailRowProcessed.current) return
    if (data.length === 0) return

    const initialRow = data.find(row => getRowKey(row) === initialDetailRowKey)
    if (initialRow) {
      initialDetailRowProcessed.current = true
      setDetailPanelOpenRow(initialRow)
      setDetailPanelRenderRow(initialRow)
      onDetailPanelOpenChange?.(true, initialRow)
    }
  }, [data, initialDetailRowKey, getRowKey, onDetailPanelOpenChange])

  const handleHeaderClick = (column: DSTableColumn<T>) => {
    if (!column.sortable || !onSort) return

    const currentDirection =
      sortState?.columnId === column.id ? sortState.direction : null
    let newDirection: SortDirection = 'asc'

    if (currentDirection === 'asc') {
      newDirection = 'desc'
    } else if (currentDirection === 'desc') {
      newDirection = null
    }

    onSort(column.id, newDirection)
  }

  const moneyColumnIds = React.useMemo(() => {
    const ids = new Set<string>()

    for (const column of columns) {
      if (isMoneyLikeColumnName(column)) {
        ids.add(column.id)
        continue
      }

      // Fall back to sniffing the first rows for currency-like output.
      // This is important for columns like "Spent this month" where the cell renderer formats "$...".
      for (const row of data) {
        const rawValue =
          typeof column.accessor === 'function'
            ? column.accessor(row)
            : row[column.accessor]

        if (typeof rawValue === 'string' && rawValue.includes('$')) {
          ids.add(column.id)
          break
        }

        if (column.cell) {
          const rendered = column.cell(rawValue, row)
          if (typeof rendered === 'string' && rendered.includes('$')) {
            ids.add(column.id)
            break
          }
        }
      }
    }

    return ids
  }, [columns, data])

  const renderCellContent = (row: T, column: DSTableColumn<T>) => {
    const value = getCellValue(row, column)
    const treatAsAmount = moneyColumnIds.has(column.id) || isAmountColumn(column)

    if (column.cell) {
      const rendered = column.cell(value, row)

      // If an "Amount" cell renderer returns a raw string/number,
      // normalize it to the DS money display.
      if (treatAsAmount) {
        const coerced = coerceMoneyValue(rendered)
        if (coerced !== null) return <DSMoneyAmount amount={coerced} />
      }

      return rendered
    }

    if (treatAsAmount) {
      const coerced = coerceMoneyValue(value)
      if (coerced !== null) return <DSMoneyAmount amount={coerced} />
    }

    return value as React.ReactNode
  }

  const handleRowClick = (row: T) => {
    onRowClick?.(row)

    const clickedRowKey = getRowKey(row)

    setDetailPanelOpenRow(previous => {
      const previousKey = previous ? getRowKey(previous) : null
      const nextRow = previousKey === clickedRowKey ? null : row

      // Keep last row mounted for animation even when closing.
      setDetailPanelRenderRow(nextRow ?? row)

      onDetailPanelOpenChange?.(!!nextRow, nextRow)
      return nextRow
    })
  }

  // Selection helpers
  const allRowKeys = React.useMemo(
    () => data.map(row => getRowKey(row)),
    [data, getRowKey],
  )
  const allSelected =
    allRowKeys.length > 0 && allRowKeys.every(key => selectedRowKeys.has(key))
  const someSelected = allRowKeys.some(key => selectedRowKeys.has(key))
  const indeterminate = someSelected && !allSelected

  const handleSelectAll = () => {
    if (!onSelectionChange) return

    if (allSelected) {
      // Deselect all
      onSelectionChange(new Set())
    } else {
      // Select all
      onSelectionChange(new Set(allRowKeys))
    }
  }

  const handleSelectRow = (rowKey: string) => {
    if (!onSelectionChange) return

    const newSelectedKeys = new Set(selectedRowKeys)
    if (newSelectedKeys.has(rowKey)) {
      newSelectedKeys.delete(rowKey)
    } else {
      newSelectedKeys.add(rowKey)
    }
    onSelectionChange(newSelectedKeys)
  }

  const isCentered = variant === 'centered'

  const containerClasses = classnames(
    'relative',
    isCentered ? 'ds-table-centered-container' : 'w-full',
    className,
  )

  // Loading skeleton
  if (loading) {
    return (
      <div
        data-slot="ds-table-container"
        className={containerClasses}
        style={{['--ds-table-detail-panel-duration' as never]: '200ms'}}
      >
        <table
          ref={ref}
          data-slot="ds-table"
          className={classnames(dsTableVariants({size, variant}), tableClassName)}
        >
          <thead
            data-slot="ds-table-header"
            className={classnames(
              'border-b border-border',
              stickyHeader && 'sticky top-0 z-10 bg-background',
            )}
          >
            <tr>
              {selectable && (
                <th
                  className={classnames(
                    dsTableHeaderVariants({
                      size,
                      sortable: false,
                      isFirst: true,
                      isLast: false,
                    }),
                    'ds-table-checkbox-col',
                  )}
                >
                  <DSCheckbox labelStyle="none" disabled />
                </th>
              )}
              {columns.map((column, colIdx) => {
                const isFirstColumn = !selectable && colIdx === 0
                const shouldUseCenteredPadding = isCentered && isFirstColumn
                const align =
                  moneyColumnIds.has(column.id) || isAmountColumn(column)
                    ? 'right'
                    : column.align

                return (
                  <th
                    key={column.id}
                    className={classnames(
                      dsTableHeaderVariants({
                        size,
                        sortable: false,
                        isFirst: isFirstColumn && !shouldUseCenteredPadding,
                        isLast: colIdx === columns.length - 1,
                        isFirstCentered: shouldUseCenteredPadding,
                      }),
                      align === 'right' && 'text-right',
                      align === 'center' && 'text-center',
                    )}
                    style={{width: column.width}}
                  >
                    {align === 'right' || align === 'center' ? (
                      <div
                        className={classnames(
                          'flex w-full',
                          align === 'center' && 'justify-center',
                          align === 'right' && 'justify-end',
                        )}
                      >
                        <ColumnLabel
                          title={column.header}
                          sortable={false}
                          sortState="none"
                          aligned={align === 'right' ? 'right' : 'center'}
                        />
                      </div>
                    ) : (
                      <ColumnLabel
                        title={column.header}
                        sortable={false}
                        sortState="none"
                        aligned="left"
                      />
                    )}
                  </th>
                )
              })}
            </tr>
          </thead>
          <tbody data-slot="ds-table-body">
            {Array.from({length: loadingRowCount}).map((_, rowIdx) => (
              <tr
                key={rowIdx}
                className={dsTableRowVariants({extendedHover: isCentered})}
              >
                {selectable && (
                  <td
                    className={classnames(
                      dsTableCellVariants({
                        size,
                        align: 'left',
                        isFirst: true,
                        isLast: false,
                      }),
                      'ds-table-checkbox-col',
                    )}
                  >
                    <div className="ds-table-skeleton-checkbox ds-table-skeleton-bg rounded-md animate-pulse" />
                  </td>
                )}
                {columns.map((column, colIdx) => {
                  const isFirstColumn = !selectable && colIdx === 0
                  const shouldUseCenteredPadding = isCentered && isFirstColumn
                  const align =
                    moneyColumnIds.has(column.id) || isAmountColumn(column)
                      ? 'right'
                      : column.align

                  return (
                    <td
                      key={column.id}
                      className={classnames(
                        dsTableCellVariants({
                          size,
                          align,
                          isFirst: isFirstColumn && !shouldUseCenteredPadding,
                          isLast: colIdx === columns.length - 1,
                          isFirstCentered: shouldUseCenteredPadding,
                        }),
                      )}
                    >
                      <div
                        className={classnames(
                          'h-5 ds-table-skeleton-bg rounded-md animate-pulse',
                          align === 'right' && 'ml-auto w-3/4',
                          align === 'center' && 'mx-auto w-1/2',
                        )}
                      />
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }

  // Empty state
  if (data.length === 0) {
    return (
      <div
        data-slot="ds-table-container"
        className={containerClasses}
        style={{['--ds-table-detail-panel-duration' as never]: '200ms'}}
      >
        <table
          ref={ref}
          data-slot="ds-table"
          className={classnames(dsTableVariants({size, variant}), tableClassName)}
        >
          <thead
            data-slot="ds-table-header"
            className={classnames(
              'border-b border-border',
              stickyHeader && 'sticky top-0 z-10 bg-background',
            )}
          >
            <tr>
              {selectable && (
                <th
                  className={classnames(
                    dsTableHeaderVariants({
                      size,
                      sortable: false,
                      isFirst: true,
                      isLast: false,
                    }),
                    'ds-table-checkbox-col',
                  )}
                >
                  <DSCheckbox labelStyle="none" disabled />
                </th>
              )}
              {columns.map((column, colIdx) => {
                const isFirstColumn = !selectable && colIdx === 0
                const align =
                  moneyColumnIds.has(column.id) || isAmountColumn(column)
                    ? 'right'
                    : column.align

                return (
                  <th
                    key={column.id}
                    className={classnames(
                      dsTableHeaderVariants({
                        size,
                        sortable: false,
                        isFirst: isFirstColumn,
                        isLast: colIdx === columns.length - 1,
                        isFirstCentered: isCentered && isFirstColumn,
                      }),
                      align === 'right' && 'text-right',
                      align === 'center' && 'text-center',
                    )}
                    style={{width: column.width}}
                  >
                    {align === 'right' || align === 'center' ? (
                      <div
                        className={classnames(
                          'flex w-full',
                          align === 'center' && 'justify-center',
                          align === 'right' && 'justify-end',
                        )}
                      >
                        <ColumnLabel
                          title={column.header}
                          sortable={column.sortable}
                          sortState="none"
                          aligned={align === 'right' ? 'right' : 'center'}
                        />
                      </div>
                    ) : (
                      <ColumnLabel
                        title={column.header}
                        sortable={column.sortable}
                        sortState="none"
                        aligned="left"
                      />
                    )}
                  </th>
                )
              })}
            </tr>
          </thead>
        </table>
        <div className="flex items-center justify-center py-12">
          {emptyComponent || (
            <p className="text-body text-muted-foreground">{emptyMessage}</p>
          )}
        </div>
      </div>
    )
  }

  return (
    <div
      data-slot="ds-table-container"
      className={classnames(containerClasses, 'relative')}
      data-all-selected={selectable && allSelected ? 'true' : undefined}
      style={{['--ds-table-detail-panel-duration' as never]: '200ms'}}
    >
      <table
        ref={ref}
        data-slot="ds-table"
        className={classnames(dsTableVariants({size, variant}), tableClassName)}
      >
        <thead
          data-slot="ds-table-header"
          className={classnames(
            'border-b border-border',
            stickyHeader && 'sticky top-0 z-10 bg-background',
          )}
        >
          <tr>
            {selectable && (
              <th
                className={classnames(
                  dsTableHeaderVariants({
                    size,
                    sortable: false,
                    isFirst: true,
                    isLast: false,
                  }),
                  'ds-table-checkbox-col',
                )}
              >
                <DSCheckbox
                  labelStyle="none"
                  checked={allSelected}
                  indeterminate={indeterminate}
                  onChange={handleSelectAll}
                  aria-label="Select all rows"
                />
              </th>
            )}
            {columns.map((column, colIdx) => {
              const isSorted = sortState?.columnId === column.id
              const sortDirection = isSorted ? sortState.direction : null
              const sortStateValue =
                sortDirection === 'asc'
                  ? 'asc'
                  : sortDirection === 'desc'
                    ? 'desc'
                    : 'none'
              const isFirstColumn = !selectable && colIdx === 0
              const shouldUseCenteredPadding = isCentered && isFirstColumn
              const align =
                moneyColumnIds.has(column.id) || isAmountColumn(column)
                  ? 'right'
                  : column.align

              return (
                <th
                  key={column.id}
                  className={classnames(
                    dsTableHeaderVariants({
                      size,
                      sortable: false, // Remove default sortable styling, handled by ColumnLabel
                      isFirst: isFirstColumn && !shouldUseCenteredPadding,
                      isLast: colIdx === columns.length - 1,
                      isFirstCentered: shouldUseCenteredPadding,
                    }),
                    align === 'right' && 'text-right',
                    align === 'center' && 'text-center',
                  )}
                  style={{width: column.width}}
                  aria-sort={
                    sortDirection === 'asc'
                      ? 'ascending'
                      : sortDirection === 'desc'
                        ? 'descending'
                        : undefined
                  }
                >
                  {align === 'right' || align === 'center' ? (
                    <div
                      className={classnames(
                        'flex w-full',
                        align === 'center' && 'justify-center',
                        align === 'right' && 'justify-end',
                      )}
                    >
                      <ColumnLabel
                        title={column.header}
                        sortable={column.sortable}
                        sortState={sortStateValue}
                        aligned={
                          align === 'right'
                            ? 'right'
                            : align === 'center'
                              ? 'center'
                              : 'left'
                        }
                        onClick={
                          column.sortable
                            ? () => handleHeaderClick(column)
                            : undefined
                        }
                      />
                    </div>
                  ) : (
                    <ColumnLabel
                      title={column.header}
                      sortable={column.sortable}
                      sortState={sortStateValue}
                      aligned="left"
                      onClick={
                        column.sortable ? () => handleHeaderClick(column) : undefined
                      }
                    />
                  )}
                </th>
              )
            })}
          </tr>
        </thead>
        <tbody data-slot="ds-table-body">
          {data.map((row, rowIndex) => {
            const rowKey = getRowKey(row)
            const isLastRow = rowIndex === data.length - 1
            const isSelected =
              selectedRowKey === rowKey ||
              selectedRowKeys.has(rowKey) ||
              (detailPanelOpenRow ? getRowKey(detailPanelOpenRow) === rowKey : false)

            const isInteractive = !!onRowClick || selectable || !!detailPanelRenderer
            const finalClassName = classnames(
              dsTableRowVariants({
                interactive: isInteractive,
                selected: !isCentered && isSelected,
                extendedHover: isCentered,
              }),
              isLastRow && 'border-b-0',
            )

            return (
              <tr
                key={rowKey}
                data-slot="ds-table-row"
                className={finalClassName}
                onClick={() => handleRowClick(row)}
                data-state={isSelected ? 'selected' : undefined}
              >
                {selectable && (
                  <td
                    data-slot="ds-table-cell"
                    className={classnames(
                      dsTableCellVariants({
                        size,
                        align: 'left',
                        isFirst: true,
                        isLast: false,
                      }),
                      'ds-table-checkbox-col',
                      isCentered &&
                        'ds-table-cell-hover-layer ds-table-cell-hover-first',
                    )}
                    onClick={e => e.stopPropagation()}
                  >
                    <span
                      className={classnames(
                        'ds-table-checkbox-content',
                        isCentered ? 'ds-table-cell-content' : 'relative z-10',
                      )}
                    >
                      <DSCheckbox
                        labelStyle="none"
                        checked={selectedRowKeys.has(rowKey)}
                        onChange={() => handleSelectRow(rowKey)}
                        aria-label={`Select row ${rowKey}`}
                      />
                    </span>
                  </td>
                )}
                {columns.map((column, colIdx) => {
                  const isFirstColumn = !selectable && colIdx === 0
                  const shouldUseCenteredPadding = isCentered && isFirstColumn
                  const isLastColumn = colIdx === columns.length - 1
                  const align =
                    moneyColumnIds.has(column.id) || isAmountColumn(column)
                      ? 'right'
                      : column.align

                  // Determine cell hover layer class for centered tables
                  let cellHoverLayerClass = ''
                  if (isCentered) {
                    if (isFirstColumn && isLastColumn) {
                      cellHoverLayerClass =
                        'ds-table-cell-hover-layer ds-table-cell-hover-only'
                    } else if (isFirstColumn) {
                      cellHoverLayerClass =
                        'ds-table-cell-hover-layer ds-table-cell-hover-first'
                    } else if (isLastColumn) {
                      cellHoverLayerClass =
                        'ds-table-cell-hover-layer ds-table-cell-hover-last'
                    } else {
                      cellHoverLayerClass =
                        'ds-table-cell-hover-layer ds-table-cell-hover-middle'
                    }
                  }

                  return (
                    <td
                      key={column.id}
                      data-slot="ds-table-cell"
                      className={classnames(
                        dsTableCellVariants({
                          size,
                          align,
                          isFirst: isFirstColumn && !shouldUseCenteredPadding,
                          isLast: isLastColumn,
                          isFirstCentered: shouldUseCenteredPadding,
                        }),
                        cellHoverLayerClass,
                      )}
                    >
                      <span
                        className={classnames(
                          'block truncate',
                          isCentered && 'ds-table-cell-content',
                        )}
                      >
                        {renderCellContent(row, column)}
                      </span>
                    </td>
                  )
                })}
              </tr>
            )
          })}
        </tbody>
      </table>
      {/* Detail Panel Container */}
      {detailPanelRenderer && (
        <div className="ds-table-detail-panel-container">
          {detailPanelRenderer({
            row: detailPanelRenderRow,
            isOpen: !!detailPanelOpenRow,
            close: closeDetailPanel,
          })}
        </div>
      )}
    </div>
  )
}

// Forward ref with generic support
export const DSTable = React.forwardRef(DSTableComponent) as <T>(
  props: DSTableProps<T> & {ref?: React.ForwardedRef<HTMLTableElement>},
) => React.ReactElement

// ============================================================================
// Convenience Components for Custom Tables
// ============================================================================

interface DSTableContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
}

export function DSTableContainer({
  className,
  children,
  ...props
}: DSTableContainerProps) {
  return (
    <div
      data-slot="ds-table-container"
      className={classnames('relative w-full overflow-x-auto', className)}
      {...props}
    >
      {children}
    </div>
  )
}

interface DSTableRootProps extends React.HTMLAttributes<HTMLTableElement> {
  size?: DSTableSize | null
  variant?: DSTableVariant | null
}

export function DSTableRoot({className, size, variant, ...props}: DSTableRootProps) {
  return (
    <table
      data-slot="ds-table"
      className={classnames(dsTableVariants({size, variant}), className)}
      {...props}
    />
  )
}

interface DSTableHeaderProps extends React.HTMLAttributes<HTMLTableSectionElement> {
  sticky?: boolean
}

export function DSTableHeader({className, sticky, ...props}: DSTableHeaderProps) {
  return (
    <thead
      data-slot="ds-table-header"
      className={classnames(
        'ds-table-header-bg border-b border-border',
        sticky && 'sticky top-0 z-10',
        className,
      )}
      {...props}
    />
  )
}

export function DSTableBody({
  className,
  ...props
}: React.HTMLAttributes<HTMLTableSectionElement>) {
  return <tbody data-slot="ds-table-body" className={className} {...props} />
}

interface DSTableRowProps extends React.HTMLAttributes<HTMLTableRowElement> {
  interactive?: boolean | null
  selected?: boolean | null
}

export function DSTableRow({
  className,
  interactive,
  selected,
  style,
  ...props
}: DSTableRowProps) {
  return (
    <tr
      data-slot="ds-table-row"
      className={classnames(dsTableRowVariants({interactive, selected}), className)}
      style={style}
      data-state={selected ? 'selected' : undefined}
      {...props}
    />
  )
}

interface DSTableHeadProps extends React.ThHTMLAttributes<HTMLTableCellElement> {
  size?: DSTableSize | null
  sortable?: boolean | null
}

export function DSTableHead({
  className,
  size,
  sortable,
  ...props
}: DSTableHeadProps) {
  return (
    <th
      data-slot="ds-table-head"
      className={classnames(dsTableHeaderVariants({size, sortable}), className)}
      {...props}
    />
  )
}

interface DSTableCellProps extends Omit<
  React.TdHTMLAttributes<HTMLTableCellElement>,
  'align'
> {
  size?: DSTableSize | null
  align?: DSTableCellAlign | null
}

export function DSTableCell({className, size, align, ...props}: DSTableCellProps) {
  return (
    <td
      data-slot="ds-table-cell"
      className={classnames(dsTableCellVariants({size, align}), className)}
      {...props}
    />
  )
}

export function DSTableFooter({
  className,
  ...props
}: React.HTMLAttributes<HTMLTableSectionElement>) {
  return (
    <tfoot
      data-slot="ds-table-footer"
      className={classnames(
        'ds-table-footer-bg border-t border-border font-medium',
        className,
      )}
      {...props}
    />
  )
}

// ============================================================================
// Exports
// ============================================================================

export {
  dsTableVariants,
  dsTableHeaderVariants,
  dsTableRowVariants,
  dsTableCellVariants,
  SortIcon,
}
