import {
  defaultDisplaySettings,
  DSTableToolbar,
  type AmountFilterValues,
  type DataView,
  type DatePreset,
  type DateRange,
  type DisplaySettings,
  type FilterValues,
  type GroupByOption,
  type SortValue,
} from '@/components/ui/ds-table-toolbar'
import {
  GroupedTable,
  groupTransactions,
  type GroupedData,
} from '@/components/ui/grouped-table'
import {MonthlySummary} from '@/components/ui/monthly-summary'
import {SaveViewDialog} from '@/components/ui/save-view-dialog'
import {useToast} from '@/context/ToastContext'
import DSButton from '@/design-system/DSButton/DSButton'
import DSCombobox from '@/design-system/DSCombobox/DSCombobox'
import DSModalButtonContainer from '@/design-system/DSModal/DSModalButtonContainer/DSModalButtonContainer'
import DSModalForm from '@/design-system/DSModal/DSModalForm/DSModalForm'
import DSPageHeader from '@/design-system/DSPageHeader/DSPageHeader'
import DSTable from '@/design-system/DSTable'
// Import from features module
import {
  AttachmentButton,
  categoryOptions,
  getAccountType,
  getMethod,
  hasAttachment,
  quickFilters,
} from '@/features/transactions'
import {useTransactions} from '@/hooks'
import type {Transaction} from '@/types'
import classnames from 'classnames'
import {useCallback, useEffect, useMemo, useRef, useState} from 'react'
import {useSearchParams} from 'react-router-dom'

const DATA_VIEWS_STORAGE_KEY = 'mercury-transaction-data-views'

const DATE_PRESET_LABELS: Record<string, string> = {
  last_30_days: 'Last 30 days',
  this_month: 'This month',
  last_month: 'Last month',
  this_quarter: 'This quarter',
  last_quarter: 'Last quarter',
  this_year: 'This year',
  last_year: 'Last year',
  all_time: 'All time',
  custom: 'Custom',
}

function getAppliedFilterLabels(
  filterValues: FilterValues,
  datePreset: DatePreset,
  _dateRange: DateRange,
  keywordSearch: string,
  selectedKeywords: string[],
  amountFilterValues: AmountFilterValues,
): string[] {
  const labels: string[] = []
  if (datePreset && datePreset !== 'all_time') {
    labels.push(DATE_PRESET_LABELS[datePreset] ?? datePreset)
  }
  if (amountFilterValues?.direction && amountFilterValues.direction !== 'any') {
    labels.push(amountFilterValues.direction === 'in' ? 'Money In' : 'Money Out')
  }
  if (filterValues.keywords?.length) {
    filterValues.keywords.forEach(k => labels.push(k))
  }
  if (keywordSearch) {
    labels.push(keywordSearch)
  }
  selectedKeywords.forEach(k => labels.push(k))
  if (filterValues.amountDirection && filterValues.amountDirection !== 'any') {
    labels.push(filterValues.amountDirection === 'in' ? 'Money In' : 'Money Out')
  }
  if (filterValues.statuses?.length) {
    filterValues.statuses.forEach(s => labels.push(s))
  }
  if (filterValues.methods?.length) {
    filterValues.methods.forEach(m => labels.push(m))
  }
  if (filterValues.categoryFilterMode && filterValues.categoryFilterMode !== 'all') {
    labels.push(
      filterValues.categoryFilterMode === 'categorized'
        ? 'Categorized'
        : 'Uncategorized',
    )
  }
  if (filterValues.categories?.length) {
    filterValues.categories.forEach(c => labels.push(c))
  }
  return labels
}

function loadDataViewsFromStorage(): DataView[] {
  try {
    const raw = localStorage.getItem(DATA_VIEWS_STORAGE_KEY)
    if (!raw) {
      return []
    }
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

// ============================================================================
// Detail panel helper components (extracted from old DSTableDetailPanel)
// ============================================================================

function DetailFieldLabel({children}: {children: React.ReactNode}) {
  return (
    <label className="text-label" style={{color: 'var(--ds-text-secondary)'}}>
      {children}
    </label>
  )
}

function DetailFieldValue({children}: {children: React.ReactNode}) {
  return (
    <div className="text-body-sm" style={{color: 'var(--ds-text-default)'}}>
      {children}
    </div>
  )
}

interface TimelineStepProps {
  type: 'first' | 'last'
  title: string
  datetime: string
  attribution?: string
}

function TimelineStep({type, title, datetime, attribution}: TimelineStepProps) {
  const isFirst = type === 'first'
  const dotColor = 'var(--ds-icon-secondary)'

  return (
    <div style={{display: 'flex', gap: 12}}>
      {/* Indicator column */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          width: 20,
          flexShrink: 0,
        }}
      >
        {!isFirst && (
          <div
            style={{
              width: 2,
              height: 20,
              backgroundColor: 'var(--ds-border-emphasized)',
            }}
          />
        )}
        <div
          style={{
            width: 8,
            height: 8,
            borderRadius: '50%',
            backgroundColor: dotColor,
            marginTop: isFirst ? 7 : 4,
            flexShrink: 0,
          }}
        />
        {isFirst && (
          <div
            style={{
              width: 2,
              flex: 1,
              minHeight: 12,
              backgroundColor: 'var(--ds-border-emphasized)',
              marginTop: 4,
            }}
          />
        )}
      </div>

      {/* Content */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
          minWidth: 0,
          gap: 2,
          paddingTop: !isFirst ? 12 : 0,
        }}
      >
        <div
          className="text-body-demi truncate"
          style={{color: 'var(--ds-text-title)'}}
        >
          {title}
        </div>
        <div
          className="text-tiny"
          style={{
            color: 'var(--ds-text-secondary)',
            letterSpacing: '0.2px',
            display: 'flex',
            gap: 4,
            flexWrap: 'wrap',
          }}
        >
          <span>{datetime}</span>
          {attribution && (
            <>
              <span>&ndash;</span>
              <span>Sent by</span>
              <span style={{fontWeight: 480}}>{attribution}</span>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

interface FileAttachmentProps {
  filename: string
  uploaded?: boolean
}

function FileAttachment({filename, uploaded = true}: FileAttachmentProps) {
  return (
    <div
      className="flex items-center gap-3 p-4 rounded-lg border"
      style={{
        borderColor: 'var(--ds-border-default)',
        backgroundColor: 'var(--ds-background-default)',
      }}
    >
      {/* File preview placeholder */}
      <div
        className="rounded-md flex items-center justify-center border"
        style={{
          width: 56,
          height: 72,
          backgroundColor: 'var(--ds-neutral-base-100)',
          borderColor: 'var(--ds-border-default)',
        }}
      >
        <div
          className="text-micro text-center px-1"
          style={{color: 'var(--ds-text-tertiary)'}}
        >
          PDF
        </div>
      </div>

      {/* File info */}
      <div className="flex-1 flex items-center justify-between min-w-0">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className="text-body-sm truncate"
            style={{color: 'var(--ds-text-default)'}}
          >
            {filename}
          </span>
        </div>
        {uploaded && (
          <div
            style={{
              width: 16,
              height: 16,
              borderRadius: '50%',
              backgroundColor: 'var(--ds-green-magic-600)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <path
                d="M2 5L4 7L8 3"
                stroke="white"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        )}
      </div>
    </div>
  )
}

// ============================================================================
// Main component
// ============================================================================

export function Transactions() {
  const [searchParams] = useSearchParams()
  const initialTransactionId = searchParams.get('id')
  const {transactions, isLoading} = useTransactions()
  const {showToast} = useToast()
  // Sort state - derived from sortValue for the table
  const [sortValue, setSortValue] = useState<SortValue>({
    field: 'date',
    direction: 'desc',
  })

  // Track category values per transaction (in a real app this would be in the data/API)
  const [categoryValues, setCategoryValues] = useState<Record<string, string>>({})

  // Date filter state
  const [datePreset, setDatePreset] = useState<DatePreset>('all_time')
  const [dateRange, setDateRange] = useState<DateRange>({})

  // Keyword filter state
  const [keywordSearch, setKeywordSearch] = useState('')
  const [selectedKeywords, setSelectedKeywords] = useState<string[]>([])

  // Amount filter state
  const [amountFilterValues, setAmountFilterValues] = useState<AmountFilterValues>(
    {},
  )

  // Row selection state
  const [selectedRowKeys, setSelectedRowKeys] = useState<Set<string>>(new Set())

  // Display settings state
  const [displaySettings, setDisplaySettings] = useState<DisplaySettings>(
    defaultDisplaySettings,
  )

  // Filter menu values state
  const [filterValues, setFilterValues] = useState<FilterValues>({})

  // Filter menu open state (controlled so "+ Create view" in Data Views can open it)
  const [filterMenuOpen, setFilterMenuOpen] = useState(false)

  // Data views (saved filter presets)
  const [dataViews, setDataViews] = useState<DataView[]>(loadDataViewsFromStorage)
  const [activeViewId, setActiveViewId] = useState<string | null>(null)
  const [saveViewDialogOpen, setSaveViewDialogOpen] = useState(false)
  const [renameViewId, setRenameViewId] = useState<string | null>(null)
  const [renameViewName, setRenameViewName] = useState('')

  // Persist data views to localStorage when they change
  useEffect(() => {
    try {
      localStorage.setItem(DATA_VIEWS_STORAGE_KEY, JSON.stringify(dataViews))
    } catch {
      // ignore
    }
  }, [dataViews])

  // Monthly summary expanded state
  const [summaryExpanded, setSummaryExpanded] = useState(false)

  // Expanded groups state for grouped view
  const [expandedGroups, setExpandedGroups] = useState<Set<string>>(new Set())

  // Detail panel state
  const [detailRow, setDetailRow] = useState<Transaction | null>(null)

  // Open detail panel from URL on initial load
  useEffect(() => {
    if (initialTransactionId && transactions.length > 0 && !detailRow) {
      const found = transactions.find(t => t.id === initialTransactionId)
      if (found) {
        setDetailRow(found)
      }
    }
  }, [initialTransactionId, transactions, detailRow])

  // Textarea state for detail panel notes
  const [detailNotesValue, setDetailNotesValue] = useState('')

  // Reset notes when detail row changes
  useEffect(() => {
    setDetailNotesValue('')
  }, [detailRow?.id])

  // Calculate monthly summary values from transactions
  const monthlySummary = useMemo(() => {
    const moneyIn = transactions
      .filter(t => t.amount > 0)
      .reduce((sum, t) => sum + t.amount, 0)
    const moneyOut = transactions
      .filter(t => t.amount < 0)
      .reduce((sum, t) => sum + Math.abs(t.amount), 0)
    const netChange = moneyIn - moneyOut

    return {netChange, moneyIn, moneyOut}
  }, [transactions])

  const handleCategoryChange = (transactionId: string, newValue: string) => {
    setCategoryValues(prev => ({
      ...prev,
      [transactionId]: newValue,
    }))

    // Show toast notification when category is applied
    if (newValue) {
      const categoryLabel =
        categoryOptions.find(opt => opt.value === newValue)?.label || newValue
      showToast({
        message:
          'Similar transactions will now use [Category]. Want to update past ones?',
        interpolateValue: categoryLabel,
        action: {
          label: 'Review and Update',
          onClick: () => {
            console.log(
              'Review and update past transactions with category:',
              categoryLabel,
            )
          },
        },
        duration: 6000,
      })
    }
  }

  // Wrapped filter setters that clear active data view when user changes filters
  const handleFilterValuesChange = useCallback((values: FilterValues) => {
    setActiveViewId(null)
    setFilterValues(values)
  }, [])
  const handleDatePresetChange = useCallback((preset: DatePreset) => {
    setActiveViewId(null)
    setDatePreset(preset)
  }, [])
  const handleDateRangeChange = useCallback((range: DateRange) => {
    setActiveViewId(null)
    setDateRange(range)
  }, [])
  const handleKeywordSearchChange = useCallback((query: string) => {
    setActiveViewId(null)
    setKeywordSearch(query)
  }, [])
  const handleKeywordSelectionChange = useCallback((keywords: string[]) => {
    setActiveViewId(null)
    setSelectedKeywords(keywords)
  }, [])
  const handleAmountFilterChange = useCallback((values: AmountFilterValues) => {
    setActiveViewId(null)
    setAmountFilterValues(values)
  }, [])

  const handleSelectView = useCallback(
    (id: string) => {
      const view = dataViews.find(v => v.id === id)
      if (!view) {
        return
      }
      setFilterValues(view.filters ?? {})
      if (view.datePreset !== undefined) {
        setDatePreset(view.datePreset)
      }
      if (view.dateRange !== undefined) {
        setDateRange(view.dateRange)
      }
      if (view.keywordSearch !== undefined) {
        setKeywordSearch(view.keywordSearch)
      }
      if (view.selectedKeywords !== undefined) {
        setSelectedKeywords(view.selectedKeywords)
      }
      if (view.amountFilterValues !== undefined) {
        setAmountFilterValues(view.amountFilterValues)
      }
      setActiveViewId(id)
    },
    [dataViews],
  )

  const handleRequestOpenFilters = useCallback(() => {
    setFilterMenuOpen(true)
  }, [])

  const handleCreateView = useCallback(() => {
    setSaveViewDialogOpen(true)
  }, [])

  const handleSaveView = useCallback(
    (name: string) => {
      const view: DataView = {
        id: crypto.randomUUID(),
        name,
        filters: filterValues,
        datePreset: datePreset,
        dateRange: dateRange,
        keywordSearch: keywordSearch,
        selectedKeywords: selectedKeywords,
        amountFilterValues: amountFilterValues,
      }
      setDataViews(prev => [...prev, view])
      setActiveViewId(view.id)
      setSaveViewDialogOpen(false)
    },
    [
      filterValues,
      datePreset,
      dateRange,
      keywordSearch,
      selectedKeywords,
      amountFilterValues,
    ],
  )

  const handleRenameRequest = useCallback(
    (id: string) => {
      const view = dataViews.find(v => v.id === id)
      if (view) {
        setRenameViewId(id)
        setRenameViewName(view.name)
      }
    },
    [dataViews],
  )

  const handleRenameView = useCallback((id: string, newName: string) => {
    setDataViews(prev =>
      prev.map(v => (v.id === id ? {...v, name: newName.trim()} : v)),
    )
    setRenameViewId(null)
    setRenameViewName('')
  }, [])

  const handleDeleteView = useCallback(
    (id: string) => {
      setDataViews(prev => prev.filter(v => v.id !== id))
      if (activeViewId === id) {
        setActiveViewId(null)
      }
    },
    [activeViewId],
  )

  const appliedFilterLabels = useMemo(
    () =>
      getAppliedFilterLabels(
        filterValues,
        datePreset,
        dateRange,
        keywordSearch,
        selectedKeywords,
        amountFilterValues ?? {},
      ),
    [
      filterValues,
      datePreset,
      dateRange,
      keywordSearch,
      selectedKeywords,
      amountFilterValues,
    ],
  )

  const filteredTransactions = useMemo(() => {
    const normalizedSelectedCategories =
      filterValues.categories?.map(c => c.toLowerCase().trim()).filter(Boolean) ?? []

    const categoryFilterMode = filterValues.categoryFilterMode ?? 'all'

    // Filter transactions based on keyword search (searches To/From column) + category filters
    return transactions.filter(transaction => {
      // Category filtering
      const effectiveCategory = (
        categoryValues[transaction.id] ??
        transaction.category ??
        ''
      ).trim()
      const isCategorized =
        effectiveCategory.length > 0 &&
        effectiveCategory.toLowerCase() !== 'uncategorized'

      if (categoryFilterMode === 'categorized' && !isCategorized) {
        return false
      }
      if (categoryFilterMode === 'uncategorized' && isCategorized) {
        return false
      }

      if (normalizedSelectedCategories.length > 0) {
        const effectiveLower = effectiveCategory.toLowerCase()
        const matchesCategory = normalizedSelectedCategories.includes(effectiveLower)
        if (!matchesCategory) {
          return false
        }
      }

      // Keyword filtering
      if (!keywordSearch && selectedKeywords.length === 0) {
        return true
      }

      const merchantLower = transaction.merchant.toLowerCase()
      const descriptionLower = transaction.description.toLowerCase()

      // Check if keyword search matches merchant (To/From) or description
      if (keywordSearch) {
        const searchLower = keywordSearch.toLowerCase()
        if (
          merchantLower.includes(searchLower) ||
          descriptionLower.includes(searchLower)
        ) {
          return true
        }
      }

      // Check if any selected keyword matches merchant (To/From) or description
      if (selectedKeywords.length > 0) {
        const matchesSelectedKeyword = selectedKeywords.some(keyword => {
          const k = keyword.toLowerCase()
          return merchantLower.includes(k) || descriptionLower.includes(k)
        })
        if (matchesSelectedKeyword) {
          return true
        }
      }

      // If we have search criteria but no matches, exclude
      return false
    })
  }, [
    transactions,
    keywordSearch,
    selectedKeywords,
    filterValues.categoryFilterMode,
    filterValues.categories,
    categoryValues,
  ])

  // Sort filtered transactions based on current sort state
  const sortedTransactions = useMemo(() => {
    return [...filteredTransactions].sort((a, b) => {
      if (!sortValue || !sortValue.direction) {
        return 0
      }

      const {field, direction} = sortValue
      let comparison = 0

      switch (field) {
        case 'date':
          comparison = new Date(a.date).getTime() - new Date(b.date).getTime()
          break
        case 'amount':
          comparison = a.amount - b.amount
          break
        case 'merchant':
        case 'description':
          comparison = a.merchant.localeCompare(b.merchant)
          break
        case 'category': {
          const catA = categoryValues[a.id] || a.category
          const catB = categoryValues[b.id] || b.category
          comparison = catA.localeCompare(catB)
          break
        }
        case 'account':
          comparison = getAccountType(a.accountId).localeCompare(
            getAccountType(b.accountId),
          )
          break
        case 'method':
          comparison = getMethod(a).localeCompare(getMethod(b))
          break
        default:
          comparison = 0
      }

      return direction === 'asc' ? comparison : -comparison
    })
  }, [filteredTransactions, sortValue, categoryValues])

  // Group transactions when groupBy is not "none"
  const groupedTransactions = useMemo((): GroupedData<Transaction>[] => {
    if (displaySettings.groupBy === 'none') {
      return []
    }

    const groupBy = displaySettings.groupBy

    const getGroupKey = (transaction: Transaction): string => {
      switch (groupBy) {
        case 'account':
          return getAccountType(transaction.accountId)
        case 'category':
          return categoryValues[transaction.id] || transaction.category
        case 'method':
          return getMethod(transaction)
        case 'date': {
          const date = new Date(transaction.date)
          return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
        }
        default:
          return 'Other'
      }
    }

    const getGroupLabel = (transaction: Transaction): string => {
      switch (groupBy) {
        case 'account':
          return getAccountType(transaction.accountId)
        case 'category':
          return categoryValues[transaction.id] || transaction.category
        case 'method':
          return getMethod(transaction)
        case 'date': {
          const date = new Date(transaction.date)
          return date.toLocaleDateString('en-US', {
            month: 'long',
            year: 'numeric',
          })
        }
        default:
          return 'Other'
      }
    }

    return groupTransactions(
      sortedTransactions,
      groupBy as 'account' | 'category' | 'method' | 'date',
      getGroupKey,
      getGroupLabel,
    )
  }, [sortedTransactions, displaySettings.groupBy, categoryValues])

  // Handler for toggling group expansion
  const handleToggleGroup = (groupKey: string) => {
    setExpandedGroups(prev => {
      const newSet = new Set(prev)
      if (newSet.has(groupKey)) {
        newSet.delete(groupKey)
      } else {
        newSet.add(groupKey)
      }
      return newSet
    })
  }

  // Handler for "Expand group" link click
  const handleExpandGroup = (groupKey: string) => {
    setExpandedGroups(prev => new Set(prev).add(groupKey))
  }

  // Helper to format date/time for timeline
  const formatDateTime = (dateString: string) => {
    const date = new Date(dateString)
    const month = date.toLocaleDateString('en-US', {
      month: 'short',
    })
    const day = date.getDate()
    const time = date
      .toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      })
      .toLowerCase()
    return `${month} ${day} at ${time}`
  }

  // Money amount headline component
  const MoneyAmountHeadline = ({amount}: {amount: number}) => {
    const isPositive = amount >= 0
    const absAmount = Math.abs(amount)
    const totalCents = Math.round(absAmount * 100)
    const dollars = Math.floor(totalCents / 100)
    const cents = String(totalCents % 100).padStart(2, '0')
    const formattedDollars = dollars.toLocaleString('en-US')
    const prefix = isPositive ? '' : '\u2212'

    return (
      <span
        className={classnames(
          'text-title-main font-display tabular-nums whitespace-nowrap',
        )}
        style={{
          color: isPositive ? 'var(--ds-green-magic-600)' : 'var(--ds-text-title)',
        }}
      >
        <span>{prefix}$</span>
        <span>{formattedDollars}</span>
        <span
          className="text-body-sm-demi align-top"
          style={{
            position: 'relative',
            top: '2px',
          }}
        >
          .{cents}
        </span>
      </span>
    )
  }

  // Ref to track current selected keys for stable callbacks
  const selectedKeysRef = useRef(selectedRowKeys)
  selectedKeysRef.current = selectedRowKeys

  // Stable callback for dismissing selection
  const handleBulkDismiss = useCallback(() => {
    setSelectedRowKeys(new Set())
  }, [])

  // Stable callback for category change
  const handleBulkCategoryChange = useCallback(
    (value: string) => {
      // Use ref to access current selected keys
      const keysToUpdate = Array.from(selectedKeysRef.current)

      // Apply the selected category to all selected transactions
      setCategoryValues(prevValues => {
        const newCategoryValues = {...prevValues}
        keysToUpdate.forEach(key => {
          newCategoryValues[key] = value
        })
        return newCategoryValues
      })

      // Show toast notification for bulk category change
      if (value) {
        const categoryLabel =
          categoryOptions.find(opt => opt.value === value)?.label || value
        showToast({
          message:
            'Similar transactions will now use [Category]. Want to update past ones?',
          interpolateValue: categoryLabel,
          action: {
            label: 'Review and Update',
            onClick: () => {
              console.log(
                'Review and update past transactions with category:',
                categoryLabel,
              )
            },
          },
          duration: 6000,
        })
      }
    },
    [showToast],
  )

  // Stable overflow actions
  const bulkOverflowActions = useMemo(
    () => [
      {
        label: 'Export selected',
        onClick: () =>
          console.log('Export selected', Array.from(selectedKeysRef.current)),
      },
      {
        label: 'Delete selected',
        onClick: () =>
          console.log('Delete selected', Array.from(selectedKeysRef.current)),
      },
    ],
    [],
  )

  // Create bulk actions object - only recalculates when selection COUNT changes
  const _bulkActionsProps = useMemo(() => {
    if (selectedRowKeys.size === 0) {
      return undefined
    }

    return {
      selectedCount: selectedRowKeys.size,
      onDismiss: handleBulkDismiss,
      categoryOptions: categoryOptions,
      categoryValue: '',
      onCategoryChange: handleBulkCategoryChange,
      overflowActions: bulkOverflowActions,
    }
  }, [
    selectedRowKeys.size,
    handleBulkDismiss,
    handleBulkCategoryChange,
    bulkOverflowActions,
  ])
  void _bulkActionsProps

  // Sorting handler for DSTable.HeadCell.Sortable
  const getSortedState = (columnId: string): 'asc' | 'desc' | false => {
    if (sortValue.field === columnId) {
      return sortValue.direction as 'asc' | 'desc'
    }
    return false
  }

  const handleSort = (columnId: string, mode: 'asc' | 'desc' | false) => {
    if (mode === false) {
      setSortValue({field: 'date', direction: 'desc'})
    } else {
      setSortValue({
        field: columnId as SortValue['field'],
        direction: mode,
      })
    }
  }

  // Selection helpers
  const allSelected =
    sortedTransactions.length > 0 &&
    sortedTransactions.every(t => selectedRowKeys.has(t.id))
  const someSelected =
    sortedTransactions.some(t => selectedRowKeys.has(t.id)) && !allSelected

  const handleSelectAll = () => {
    if (allSelected) {
      setSelectedRowKeys(new Set())
    } else {
      setSelectedRowKeys(new Set(sortedTransactions.map(t => t.id)))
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

  // Render the transaction table rows (shared between normal + grouped views)
  const renderTransactionTable = (items: Transaction[]) => (
    <DSTable caption="Transactions">
      <DSTable.Head>
        <DSTable.HeadCell.Checkbox
          checked={allSelected ? true : someSelected ? 'indeterminate' : false}
          onChange={handleSelectAll}
          width={40}
        />
        <DSTable.HeadCell.Sortable
          sorted={getSortedState('date')}
          onSort={(mode: 'asc' | 'desc' | false) => handleSort('date', mode)}
          width={80}
        >
          Date
        </DSTable.HeadCell.Sortable>
        <DSTable.HeadCell.Sortable
          sorted={getSortedState('merchant')}
          onSort={(mode: 'asc' | 'desc' | false) => handleSort('merchant', mode)}
        >
          To/From
        </DSTable.HeadCell.Sortable>
        <DSTable.HeadCell.Sortable
          sorted={getSortedState('amount')}
          onSort={(mode: 'asc' | 'desc' | false) => handleSort('amount', mode)}
          alignment="end"
          width={120}
        >
          Amount
        </DSTable.HeadCell.Sortable>
        <DSTable.HeadCell.Sortable
          sorted={getSortedState('account')}
          onSort={(mode: 'asc' | 'desc' | false) => handleSort('account', mode)}
        >
          Account
        </DSTable.HeadCell.Sortable>
        <DSTable.HeadCell.Sortable
          sorted={getSortedState('method')}
          onSort={(mode: 'asc' | 'desc' | false) => handleSort('method', mode)}
        >
          Method
        </DSTable.HeadCell.Sortable>
        <DSTable.HeadCell.Sortable
          sorted={getSortedState('category')}
          onSort={(mode: 'asc' | 'desc' | false) => handleSort('category', mode)}
        >
          Category
        </DSTable.HeadCell.Sortable>
        <DSTable.HeadCell alignment="center" width={100}>
          Attachments
        </DSTable.HeadCell>
      </DSTable.Head>
      <DSTable.Body>
        {isLoading ? (
          Array.from({length: 10}, (_, i) => `loading-${i}`).map(id => (
            <DSTable.Row key={id} id={id}>
              <DSTable.Cell loading width={40} />
              <DSTable.Cell loading width={80} />
              <DSTable.Cell loading />
              <DSTable.Cell loading width={120} />
              <DSTable.Cell loading />
              <DSTable.Cell loading />
              <DSTable.Cell loading />
              <DSTable.Cell loading width={100} />
            </DSTable.Row>
          ))
        ) : items.length === 0 ? (
          <DSTable.Row id="empty-row">
            <DSTable.Cell.Custom>
              <span
                className="text-body"
                style={{
                  color: 'var(--ds-text-secondary)',
                  padding: '24px 0',
                  display: 'block',
                }}
              >
                {keywordSearch || selectedKeywords.length > 0
                  ? `No transactions found matching "${keywordSearch || selectedKeywords.join(', ')}"`
                  : 'No transactions found.'}
              </span>
            </DSTable.Cell.Custom>
          </DSTable.Row>
        ) : (
          items.map(row => (
            <DSTable.Row
              key={row.id}
              id={row.id}
              type="dialog"
              selected={selectedRowKeys.has(row.id) || detailRow?.id === row.id}
              onClick={() => setDetailRow(row)}
            >
              <DSTable.Cell.Checkbox
                checkboxProps={{
                  checked: selectedRowKeys.has(row.id),
                  onClick: e => {
                    e.stopPropagation()
                    handleSelectRow(row.id)
                  },
                }}
                width={40}
              />
              <DSTable.Cell.Date format="MMM d" width={80}>
                {row.date}
              </DSTable.Cell.Date>
              <DSTable.Cell.AvatarText
                avatarProps={{
                  name: row.merchant,
                  size: 'small',
                }}
              >
                {row.merchant}
              </DSTable.Cell.AvatarText>
              <DSTable.Cell.Amount
                dollars={row.amount}
                alignment="end"
                makePositiveGreen
                width={120}
              />
              <DSTable.Cell.Text>{getAccountType(row.accountId)}</DSTable.Cell.Text>
              <DSTable.Cell.Text>{getMethod(row)}</DSTable.Cell.Text>
              <DSTable.Cell.Custom onClick={e => e.stopPropagation()}>
                <DSCombobox
                  label=""
                  hideLabel
                  value={categoryValues[row.id] || row.category}
                  options={categoryOptions}
                  onChange={newValue => handleCategoryChange(row.id, newValue)}
                  placeholder="Select category"
                  className="w-full"
                />
              </DSTable.Cell.Custom>
              <DSTable.Cell.Custom alignment="center" width={100}>
                <AttachmentButton hasAttachment={hasAttachment(row.id)} />
              </DSTable.Cell.Custom>
            </DSTable.Row>
          ))
        )}
      </DSTable.Body>
    </DSTable>
  )

  return (
    <div className="relative h-full overflow-x-hidden">
      <SaveViewDialog
        open={saveViewDialogOpen}
        onOpenChange={setSaveViewDialogOpen}
        appliedFilters={appliedFilterLabels}
        onSave={handleSaveView}
      />
      {!!renameViewId && (
        <DSModalForm
          title="Rename view"
          size="small"
          onRequestClose={() => {
            setRenameViewId(null)
            setRenameViewName('')
          }}
        >
          <div className="flex flex-col gap-2">
            <label
              htmlFor="rename-view-name"
              className="text-label"
              style={{color: 'var(--ds-text-secondary)'}}
            >
              Name
            </label>
            <input
              id="rename-view-name"
              type="text"
              value={renameViewName}
              onChange={e => setRenameViewName(e.target.value)}
              onKeyDown={e => {
                if (e.key === 'Enter' && renameViewId) {
                  handleRenameView(renameViewId, renameViewName)
                }
              }}
              className="ds-input"
              aria-label="View name"
            />
          </div>
          <DSModalButtonContainer layoutStyle="right-align">
            <DSButton
              variant={{style: 'secondary', size: 'small'}}
              onClick={() => {
                setRenameViewId(null)
                setRenameViewName('')
              }}
            >
              Cancel
            </DSButton>
            <DSButton
              variant={{style: 'primary', size: 'small'}}
              disabled={!renameViewName.trim()}
              onClick={() => {
                if (renameViewId) {
                  handleRenameView(renameViewId, renameViewName)
                  setRenameViewId(null)
                }
              }}
            >
              Save
            </DSButton>
          </DSModalButtonContainer>
        </DSModalForm>
      )}
      {/* Main Content */}
      <div className="h-full flex flex-col">
        <div className="px-4">
          <DSPageHeader title="Transactions" />
        </div>

        {/* Table Toolbar */}
        <div className="px-4 mb-4 border-b border-border">
          <DSTableToolbar
            className="h-auto py-3"
            viewMenuLabel="Data Views"
            dataViews={dataViews}
            activeViewId={activeViewId}
            onSelectView={handleSelectView}
            onRequestOpenFilters={handleRequestOpenFilters}
            onCreateView={handleCreateView}
            onRenameRequest={handleRenameRequest}
            onDeleteView={handleDeleteView}
            filterMenuOpen={filterMenuOpen}
            onFilterMenuOpenChange={setFilterMenuOpen}
            quickFilters={quickFilters}
            filterValues={filterValues}
            onFilterValuesChange={handleFilterValuesChange}
            filterViewName="All Transactions"
            dateFilterPreset={datePreset}
            dateFilterRange={dateRange}
            onDatePresetChange={handleDatePresetChange}
            onDateRangeChange={handleDateRangeChange}
            keywordSearchQuery={keywordSearch}
            keywordSelectedKeywords={selectedKeywords}
            onKeywordSearchChange={handleKeywordSearchChange}
            onKeywordSelectionChange={handleKeywordSelectionChange}
            amountFilterValues={amountFilterValues}
            onAmountFilterChange={handleAmountFilterChange}
            showGroupButton
            groupByValue={displaySettings.groupBy}
            onGroupByChange={(value: GroupByOption) =>
              setDisplaySettings({
                ...displaySettings,
                groupBy: value,
              })
            }
            showSortButton
            sortValue={sortValue}
            onSortValueChange={setSortValue}
            showDisplayButton
            displayButtonType="icon"
            displaySettings={displaySettings}
            onDisplaySettingsChange={setDisplaySettings}
            showExportButton
          />
        </div>

        {/* Monthly Summary */}
        <MonthlySummary
          netChange={monthlySummary.netChange}
          moneyIn={monthlySummary.moneyIn}
          moneyOut={monthlySummary.moneyOut}
          expanded={summaryExpanded}
          onToggle={() => setSummaryExpanded(!summaryExpanded)}
        />

        <div className="flex-1 overflow-auto">
          {displaySettings.groupBy !== 'none' ? (
            <GroupedTable
              groups={groupedTransactions}
              expandedGroups={expandedGroups}
              onToggleGroup={handleToggleGroup}
              onExpandGroup={handleExpandGroup}
              loading={isLoading}
              getItemKey={item => item.id}
              renderItems={items => renderTransactionTable(items)}
            />
          ) : (
            renderTransactionTable(sortedTransactions)
          )}
        </div>

        {/* Detail Panel */}
        {detailRow && (
          <DSTable.DetailPanel
            visible={!!detailRow}
            onClose={() => setDetailRow(null)}
            header={{heading: detailRow.merchant}}
          >
            {/* Hero Section */}
            <DSTable.DetailPanel.Section>
              <div className="w-full">
                <MoneyAmountHeadline amount={detailRow.amount} />
              </div>
            </DSTable.DetailPanel.Section>

            {/* Timeline */}
            <DSTable.DetailPanel.Section>
              <div className="flex flex-col w-full">
                <TimelineStep
                  type="first"
                  title={detailRow.amount >= 0 ? detailRow.merchant : 'Pending'}
                  datetime={formatDateTime(detailRow.date)}
                  attribution="First L."
                />
                <TimelineStep
                  type="last"
                  title={
                    detailRow.amount >= 0
                      ? getAccountType(detailRow.accountId)
                      : `${detailRow.merchant} \u2022\u20221111`
                  }
                  datetime={formatDateTime(detailRow.date)}
                  attribution="First L."
                />
              </div>
            </DSTable.DetailPanel.Section>

            {/* Fields */}
            <DSTable.DetailPanel.Section>
              <div className="flex flex-col gap-5">
                {/* Recipient memo */}
                <div className="flex flex-col gap-1">
                  <DetailFieldLabel>Recipient memo</DetailFieldLabel>
                  <DetailFieldValue>
                    From Mercury Technologies, Inc.
                  </DetailFieldValue>
                </div>

                {/* Category combobox */}
                <DSCombobox
                  label="Category"
                  value={categoryValues[detailRow.id] || detailRow.category}
                  onChange={newValue => handleCategoryChange(detailRow.id, newValue)}
                  options={categoryOptions}
                  placeholder="Select category"
                />

                {/* Notes textarea */}
                <div className="flex flex-col gap-1">
                  <DetailFieldLabel>Notes</DetailFieldLabel>
                  <textarea
                    className="detail-panel-textarea"
                    placeholder="Add a note"
                    value={detailNotesValue}
                    onChange={e => setDetailNotesValue(e.target.value)}
                    rows={2}
                  />
                </div>

                {/* Attachments */}
                <div className="flex flex-col gap-2">
                  <DetailFieldLabel>Attachments</DetailFieldLabel>
                  {hasAttachment(detailRow.id) ? (
                    <FileAttachment filename="Filename.pdf" uploaded />
                  ) : (
                    <FileAttachment filename="Filename.pdf" uploaded />
                  )}
                </div>

                {/* Bank description */}
                <div className="flex flex-col gap-1">
                  <DetailFieldLabel>Bank description</DetailFieldLabel>
                  <DetailFieldValue>
                    {detailRow.description ||
                      'Send Money transition initiated on Mercury'}
                  </DetailFieldValue>
                </div>
              </div>
            </DSTable.DetailPanel.Section>
          </DSTable.DetailPanel>
        )}

        {/* Pagination footer */}
        {!isLoading && transactions.length > 0 && (
          <div
            className="flex items-center justify-between px-4 py-3 border-t"
            style={{borderColor: 'var(--ds-border-default)'}}
          >
            <span className="text-label" style={{color: 'var(--ds-text-tertiary)'}}>
              {displaySettings.groupBy !== 'none' ? (
                // Grouped view: show group count and total transactions
                <>
                  {groupedTransactions.length > 0
                    ? `1-${groupedTransactions.length}`
                    : '0'}{' '}
                  of {groupedTransactions.length} Groups
                  <span className="mx-2">&middot;</span>
                  {sortedTransactions.length.toLocaleString()} Transactions
                </>
              ) : (
                // Normal view: show transaction count
                <>
                  {sortedTransactions.length > 0
                    ? `1-${sortedTransactions.length}`
                    : '0'}{' '}
                  of {transactions.length}
                  {(keywordSearch || selectedKeywords.length > 0) &&
                    sortedTransactions.length !== transactions.length && (
                      <span className="text-ds-400"> (filtered)</span>
                    )}
                </>
              )}
            </span>
            <div className="flex items-center gap-2">
              <button
                className="ds-pagination-btn w-8 h-8 flex items-center justify-center rounded-md text-ds-400"
                disabled
              >
                <svg className="w-4 h-4" viewBox="0 0 16 16" fill="currentColor">
                  <path
                    d="M10 12L6 8L10 4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <button
                className="ds-pagination-btn w-8 h-8 flex items-center justify-center rounded-md text-ds-400"
                disabled
              >
                <svg className="w-4 h-4" viewBox="0 0 16 16" fill="currentColor">
                  <path
                    d="M6 4L10 8L6 12"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
