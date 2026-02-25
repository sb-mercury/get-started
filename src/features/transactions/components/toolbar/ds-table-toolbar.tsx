'use client'

import {Icon} from '@/components/ui/icon'
import DSButton from '@/design-system/DSButton/DSButton'
import {DSChip} from '@/design-system/DSChip/DSChip'
import {DSDropdownChip} from '@/design-system/DSChip/Variants/DSDropdownChip/DSDropdownChip'
import DSTooltip from '@/design-system/DSTooltip/DSTooltip'
import {
  Menu,
  MenuButton,
  MenuItem,
  MenuProvider,
  MenuSeparator,
  useMenuStore,
} from '@ariakit/react'
import {
  faArrowDownToLine,
  faBarsFilter,
  faBookmark,
  faLayerGroup,
  faSliders,
  faSort,
} from '@fortawesome/pro-regular-svg-icons'
import {faCheck, faPencil, faPlus, faXmark} from '@fortawesome/pro-solid-svg-icons'
import classnames from 'classnames'
import React, {useEffect, useMemo, useRef, useState} from 'react'
import {AmountFilter, type AmountFilterValues} from './amount-filter-dropdown'
import {DateFilter, type DatePreset, type DateRange} from './date-filter-dropdown'
import {
  defaultDisplaySettings,
  DisplaySettingsMenu,
  type DisplaySettings,
} from './display-settings-menu'
import {FilterMenuButton, type FilterValues} from './filter-menu'
import {GroupByButton, type GroupByOption} from './group-by-button'
import {KeywordFilter, type KeywordOption} from './keyword-filter-dropdown'
import {SortButton, type SortValue} from './sort-button'

// ============================================================================
// Data View type (saved filter preset)
// ============================================================================

export interface DataView {
  id: string
  name: string
  filters: FilterValues
  datePreset?: DatePreset
  dateRange?: DateRange
  keywordSearch?: string
  selectedKeywords?: string[]
  amountFilterValues?: AmountFilterValues
}

// ============================================================================
// DSTableToolbar Variants
// ============================================================================

type DSTableToolbarSize = 'sm' | 'md' | 'lg'

function dsTableToolbarVariants({
  size = 'md',
}: {size?: DSTableToolbarSize | null} = {}) {
  return classnames(
    'flex items-center justify-between w-full',
    size === 'sm' && 'h-10 gap-2',
    size === 'md' && 'h-11 gap-2',
    size === 'lg' && 'h-12 gap-3',
  )
}

// ============================================================================
// Sub-components
// ============================================================================

function ToolbarDivider() {
  return (
    <div className="w-2 h-8 flex items-center justify-center shrink-0">
      <div
        className="h-4"
        style={{width: 1, backgroundColor: 'var(--ds-border-emphasized)'}}
      />
    </div>
  )
}

// ============================================================================
// Helper functions for filter chips
// ============================================================================

interface AppliedFilter {
  id: string
  label: string
  onClear: () => void
}

/**
 * Extract active filters from filterValues that should be displayed as chips.
 * Excludes date, keywords, and amount filters (which have their own UI).
 */
function getAppliedFilters(
  filterValues?: FilterValues,
  onFilterValuesChange?: (values: FilterValues) => void,
): AppliedFilter[] {
  if (!filterValues || !onFilterValuesChange) return []

  const filters: AppliedFilter[] = []

  // Methods filter
  if (filterValues.methods && filterValues.methods.length > 0) {
    const label =
      filterValues.methods.length === 1
        ? filterValues.methods[0]
        : `${filterValues.methods.length} methods`
    filters.push({
      id: 'methods',
      label,
      onClear: () => {
        onFilterValuesChange({
          ...filterValues,
          methods: [],
        })
      },
    })
  }

  // Categories filter
  if (filterValues.categories && filterValues.categories.length > 0) {
    const label =
      filterValues.categories.length === 1
        ? filterValues.categories[0]
        : `${filterValues.categories.length} categories`
    filters.push({
      id: 'categories',
      label,
      onClear: () => {
        onFilterValuesChange({
          ...filterValues,
          categories: [],
        })
      },
    })
  }

  // Category filter mode (Categorized/Uncategorized)
  if (filterValues.categoryFilterMode && filterValues.categoryFilterMode !== 'all') {
    const label =
      filterValues.categoryFilterMode === 'categorized'
        ? 'Categorized'
        : 'Uncategorized'
    filters.push({
      id: 'categoryFilterMode',
      label,
      onClear: () => {
        onFilterValuesChange({
          ...filterValues,
          categoryFilterMode: 'all',
        })
      },
    })
  }

  // GL Codes filter
  if (filterValues.glCodes && filterValues.glCodes.length > 0) {
    const label =
      filterValues.glCodes.length === 1
        ? filterValues.glCodes[0]
        : `${filterValues.glCodes.length} GL codes`
    filters.push({
      id: 'glCodes',
      label,
      onClear: () => {
        onFilterValuesChange({
          ...filterValues,
          glCodes: [],
        })
      },
    })
  }

  // Accounts filter
  if (filterValues.accounts && filterValues.accounts.length > 0) {
    const label =
      filterValues.accounts.length === 1
        ? filterValues.accounts[0]
        : `${filterValues.accounts.length} accounts`
    filters.push({
      id: 'accounts',
      label,
      onClear: () => {
        onFilterValuesChange({
          ...filterValues,
          accounts: [],
        })
      },
    })
  }

  // Cards filter
  if (filterValues.cards && filterValues.cards.length > 0) {
    const label =
      filterValues.cards.length === 1
        ? filterValues.cards[0]
        : `${filterValues.cards.length} cards`
    filters.push({
      id: 'cards',
      label,
      onClear: () => {
        onFilterValuesChange({
          ...filterValues,
          cards: [],
        })
      },
    })
  }

  // Status filter
  if (filterValues.statuses && filterValues.statuses.length > 0) {
    const label =
      filterValues.statuses.length === 1
        ? filterValues.statuses[0]
        : `${filterValues.statuses.length} statuses`
    filters.push({
      id: 'statuses',
      label,
      onClear: () => {
        onFilterValuesChange({
          ...filterValues,
          statuses: [],
        })
      },
    })
  }

  // Policies filter
  if (filterValues.policies && filterValues.policies.length > 0) {
    const label =
      filterValues.policies.length === 1
        ? filterValues.policies[0]
        : `${filterValues.policies.length} policies`
    filters.push({
      id: 'policies',
      label,
      onClear: () => {
        onFilterValuesChange({
          ...filterValues,
          policies: [],
        })
      },
    })
  }

  // Attachments filter
  if (filterValues.hasAttachments !== undefined) {
    filters.push({
      id: 'attachments',
      label: filterValues.hasAttachments ? 'Has attachments' : 'No attachments',
      onClear: () => {
        onFilterValuesChange({
          ...filterValues,
          hasAttachments: undefined,
        })
      },
    })
  }

  return filters
}

// ============================================================================
// Types
// ============================================================================

export interface QuickFilter {
  /** Unique identifier */
  id: string
  /** Display label */
  label: string
  /** Whether the filter is active */
  active?: boolean
  /** Selected value (for active state display) */
  value?: string
  /** Callback when clicked */
  onClick?: () => void
  /** Callback when cleared (for active filters) */
  onClear?: () => void
}

export interface DSTableToolbarProps {
  size?: DSTableToolbarSize | null
  /** Additional className */
  className?: string

  // View Menu / Data Views
  /** View menu label when no view is selected */
  viewMenuLabel?: string
  /** Callback when view menu is clicked (legacy, when data views not used) */
  onViewMenuClick?: () => void
  /** Saved data views for the dropdown */
  dataViews?: DataView[]
  /** ID of the currently selected view */
  activeViewId?: string | null
  /** Callback when user selects a view */
  onSelectView?: (id: string) => void
  /** Callback when user clicks "+ Create view" in dropdown (opens filters) */
  onRequestOpenFilters?: () => void
  /** Callback when user clicks "+ Create View" next to Reset (opens save dialog) */
  onCreateView?: () => void
  /** Callback when user requests rename for a view (parent shows dialog) */
  onRenameRequest?: (id: string) => void
  /** Callback when user deletes a view */
  onDeleteView?: (id: string) => void

  // Filter Menu
  /** Controlled filter menu open state (use with onFilterMenuOpenChange) */
  filterMenuOpen?: boolean
  /** Callback when filter menu open state changes */
  onFilterMenuOpenChange?: (open: boolean) => void
  /** Show filters button */
  showFilters?: boolean
  /** Callback when filters button is clicked */
  onFiltersClick?: () => void
  /** Active filter count for badge display */
  activeFilterCount?: number
  /** Current filter values for the FilterMenu */
  filterValues?: FilterValues
  /** Callback when filter values change */
  onFilterValuesChange?: (values: FilterValues) => void
  /** View name to display in filter menu footer */
  filterViewName?: string

  // Quick Filters
  /** Quick filter chips (Date, Keyword, Amount, etc.) */
  quickFilters?: QuickFilter[]

  // Date Filter
  /** Date filter preset */
  dateFilterPreset?: DatePreset
  /** Date filter custom range */
  dateFilterRange?: DateRange
  /** Callback when date filter preset changes */
  onDatePresetChange?: (preset: DatePreset) => void
  /** Callback when date filter range changes */
  onDateRangeChange?: (range: DateRange) => void

  // Keyword Filter
  /** Keyword filter search query */
  keywordSearchQuery?: string
  /** Keyword filter selected keywords */
  keywordSelectedKeywords?: string[]
  /** Callback when keyword search query changes */
  onKeywordSearchChange?: (query: string) => void
  /** Callback when keyword selection changes */
  onKeywordSelectionChange?: (keywords: string[]) => void
  /** Recent keyword options for the keyword filter */
  keywordRecentOptions?: KeywordOption[]

  // Amount Filter
  /** Amount filter values */
  amountFilterValues?: AmountFilterValues
  /** Callback when amount filter values change */
  onAmountFilterChange?: (values: AmountFilterValues) => void

  // Group By
  /** Show group button */
  showGroupButton?: boolean
  /** Current group by value */
  groupByValue?: GroupByOption
  /** Callback when group by value changes */
  onGroupByChange?: (value: GroupByOption) => void

  // Sort
  /** Show sort button */
  showSortButton?: boolean
  /** Current sort value */
  sortValue?: SortValue
  /** Callback when sort value changes */
  onSortValueChange?: (value: SortValue) => void

  // Display Settings
  /** Show display/settings button */
  showDisplayButton?: boolean
  /** Display button type */
  displayButtonType?: 'icon' | 'button'
  /** Callback when display button is clicked (for simple mode) */
  onDisplayClick?: () => void
  /** Display settings state */
  displaySettings?: DisplaySettings
  /** Callback when display settings change */
  onDisplaySettingsChange?: (settings: DisplaySettings) => void

  // Export
  /** Show export button */
  showExportButton?: boolean
  /** Callback when export button is clicked */
  onExportClick?: () => void

  // Custom Content
  /** Custom left content */
  leftContent?: React.ReactNode
  /** Custom right content */
  rightContent?: React.ReactNode
}

// ============================================================================
// DSTableToolbar Component
// ============================================================================

export function DSTableToolbar({
  className,
  size = 'md',
  // View Menu / Data Views
  viewMenuLabel = 'Data Views',
  onViewMenuClick,
  dataViews = [],
  activeViewId = null,
  onSelectView,
  onRequestOpenFilters,
  onCreateView,
  onRenameRequest,
  onDeleteView,
  // Filter Menu
  filterMenuOpen,
  onFilterMenuOpenChange,
  showFilters = true,
  onFiltersClick,
  activeFilterCount,
  filterValues,
  onFilterValuesChange,
  filterViewName = 'Monthly In',
  // Quick Filters
  quickFilters = [],
  // Date Filter
  dateFilterPreset,
  dateFilterRange,
  onDatePresetChange,
  onDateRangeChange,
  // Keyword Filter
  keywordSearchQuery,
  keywordSelectedKeywords,
  onKeywordSearchChange,
  onKeywordSelectionChange,
  keywordRecentOptions,
  // Amount Filter
  amountFilterValues,
  onAmountFilterChange,
  // Group By
  showGroupButton = true,
  groupByValue,
  onGroupByChange,
  // Sort
  showSortButton = true,
  sortValue,
  onSortValueChange,
  // Display Settings
  showDisplayButton = true,
  displayButtonType = 'icon',
  onDisplayClick,
  displaySettings,
  onDisplaySettingsChange,
  // Export
  showExportButton = true,
  onExportClick,
  // Custom Content
  leftContent,
  rightContent,
}: DSTableToolbarProps) {
  // Use provided display settings or default
  const currentDisplaySettings = displaySettings || defaultDisplaySettings

  // Extract applied filters (excluding date, keywords, amount)
  const appliedFilters = useMemo(() => {
    return getAppliedFilters(filterValues, onFilterValuesChange)
  }, [filterValues, onFilterValuesChange])

  // Data Views dropdown open state
  const [viewMenuOpen, setViewMenuOpen] = useState(false)
  const viewMenuStore = useMenuStore({
    open: viewMenuOpen,
    setOpen: setViewMenuOpen,
  })

  // Overflow handling for filter chips
  const filterChipsContainerRef = useRef<HTMLDivElement>(null)
  const hiddenChipsRef = useRef<HTMLDivElement>(null)
  const [visibleFilterCount, setVisibleFilterCount] = useState<number>(
    appliedFilters.length,
  )
  const [overflowCount, setOverflowCount] = useState<number>(0)

  useEffect(() => {
    if (appliedFilters.length === 0) {
      setVisibleFilterCount(0)
      setOverflowCount(0)
      return
    }

    const updateVisibleCount = () => {
      const container = filterChipsContainerRef.current
      const hiddenContainer = hiddenChipsRef.current
      if (!container || !hiddenContainer) return

      const toolbar = container.closest(
        '[data-slot="ds-table-toolbar"]',
      ) as HTMLElement
      if (!toolbar) return

      const rightSection = toolbar.querySelector(
        '[data-right-section]',
      ) as HTMLElement
      if (!rightSection) return

      const containerRect = container.getBoundingClientRect()
      const rightSectionRect = rightSection.getBoundingClientRect()
      const availableWidth = rightSectionRect.left - containerRect.left - 8

      if (availableWidth <= 0) {
        setVisibleFilterCount(0)
        setOverflowCount(appliedFilters.length)
        return
      }

      const chipElements = Array.from(hiddenContainer.children) as HTMLElement[]
      if (chipElements.length === 0) {
        setVisibleFilterCount(appliedFilters.length)
        setOverflowCount(0)
        return
      }

      let totalWidth = 0
      let visibleCount = 0
      const chipGap = 8
      const moreChipWidth = 90

      for (let i = 0; i < chipElements.length; i++) {
        const chip = chipElements[i]
        const chipRect = chip.getBoundingClientRect()
        const chipWidth = chipRect.width

        const wouldFit = totalWidth + chipWidth <= availableWidth

        if (wouldFit) {
          totalWidth += chipWidth + chipGap
          visibleCount++
        } else {
          const remainingCount = chipElements.length - visibleCount
          if (remainingCount > 0 && totalWidth + moreChipWidth <= availableWidth) {
            break
          } else if (visibleCount > 0) {
            visibleCount--
            break
          } else {
            if (moreChipWidth <= availableWidth) {
              visibleCount = 0
            }
            break
          }
        }
      }

      setVisibleFilterCount(visibleCount)
      setOverflowCount(Math.max(0, appliedFilters.length - visibleCount))
    }

    const resizeObserver = new ResizeObserver(() => {
      requestAnimationFrame(() => {
        requestAnimationFrame(updateVisibleCount)
      })
    })

    if (filterChipsContainerRef.current) {
      resizeObserver.observe(filterChipsContainerRef.current)
    }
    if (hiddenChipsRef.current) {
      resizeObserver.observe(hiddenChipsRef.current)
    }
    const parentElement = filterChipsContainerRef.current?.parentElement
    if (parentElement) {
      resizeObserver.observe(parentElement)
    }
    const toolbar = filterChipsContainerRef.current?.closest(
      '[data-slot="ds-table-toolbar"]',
    ) as HTMLElement
    if (toolbar) {
      resizeObserver.observe(toolbar)
    }

    requestAnimationFrame(() => {
      requestAnimationFrame(updateVisibleCount)
    })

    return () => {
      resizeObserver.disconnect()
    }
  }, [appliedFilters.length, appliedFilters])

  // Check if any filters are active
  const hasActiveFilters = useMemo(() => {
    // Check grouping
    const hasGrouping = groupByValue && groupByValue !== 'none'

    // Check FilterMenu values
    const hasFilterMenuFilters =
      filterValues &&
      ((filterValues.datePreset && filterValues.datePreset !== 'all_time') ||
        (filterValues.keywords && filterValues.keywords.length > 0) ||
        filterValues.amountMin !== undefined ||
        filterValues.amountMax !== undefined ||
        (filterValues.methods && filterValues.methods.length > 0) ||
        (filterValues.categories && filterValues.categories.length > 0) ||
        (filterValues.glCodes && filterValues.glCodes.length > 0) ||
        (filterValues.accounts && filterValues.accounts.length > 0) ||
        (filterValues.cards && filterValues.cards.length > 0) ||
        (filterValues.statuses && filterValues.statuses.length > 0) ||
        (filterValues.policies && filterValues.policies.length > 0) ||
        filterValues.hasAttachments !== undefined)

    // Check quick filter values (Date, Keyword, Amount chips)
    const hasDateFilter = dateFilterPreset && dateFilterPreset !== 'all_time'
    const hasKeywordFilter =
      keywordSelectedKeywords && keywordSelectedKeywords.length > 0
    const hasAmountFilter =
      amountFilterValues &&
      (amountFilterValues.exactAmount !== undefined ||
        amountFilterValues.minAmount !== undefined ||
        amountFilterValues.maxAmount !== undefined)

    return (
      hasGrouping ||
      hasFilterMenuFilters ||
      hasDateFilter ||
      hasKeywordFilter ||
      hasAmountFilter
    )
  }, [
    groupByValue,
    filterValues,
    dateFilterPreset,
    keywordSelectedKeywords,
    amountFilterValues,
  ])

  // Reset all filters
  const handleReset = () => {
    // Reset grouping
    if (groupByValue && groupByValue !== 'none' && onGroupByChange) {
      onGroupByChange('none')
    }

    // Reset FilterMenu values
    if (filterValues && onFilterValuesChange) {
      onFilterValuesChange({})
    }

    // Reset date filter
    if (dateFilterPreset && dateFilterPreset !== 'all_time' && onDatePresetChange) {
      onDatePresetChange('all_time')
      onDateRangeChange?.({})
    }

    // Reset keyword filter
    if (
      keywordSelectedKeywords &&
      keywordSelectedKeywords.length > 0 &&
      onKeywordSelectionChange
    ) {
      onKeywordSelectionChange([])
      onKeywordSearchChange?.('')
    }

    // Reset amount filter
    if (amountFilterValues && onAmountFilterChange) {
      const hasAmountValues =
        amountFilterValues.exactAmount !== undefined ||
        amountFilterValues.minAmount !== undefined ||
        amountFilterValues.maxAmount !== undefined
      if (hasAmountValues) {
        onAmountFilterChange({})
      }
    }
  }

  return (
    <div
      data-slot="ds-table-toolbar"
      className={classnames(dsTableToolbarVariants({size}), className)}
    >
      {/* Left Section: Facets + Filters */}
      <div className="flex items-center gap-2 shrink-0">
        {leftContent ? (
          leftContent
        ) : (
          <>
            {/* View Menu / Data Views */}
            {dataViews.length > 0 || onRequestOpenFilters || onCreateView ? (
              <MenuProvider store={viewMenuStore}>
                <MenuButton
                  render={
                    <DSDropdownChip
                      decorativeIcon={faBookmark}
                      label={
                        activeViewId
                          ? (dataViews.find(v => v.id === activeViewId)?.name ??
                            viewMenuLabel)
                          : viewMenuLabel
                      }
                      open={viewMenuOpen}
                    />
                  }
                />
                <Menu
                  portal
                  gutter={4}
                  className="ds-dropdown-content"
                  style={{minWidth: 200}}
                >
                  {dataViews.map(view => (
                    <MenuItem
                      key={view.id}
                      onClick={e => {
                        const target = e?.target as HTMLElement | null
                        if (target?.closest?.('[data-data-view-action]')) return
                        onSelectView?.(view.id)
                        setViewMenuOpen(false)
                      }}
                      hideOnClick={false}
                      className="ds-dropdown-item data-views-dropdown-item"
                    >
                      {activeViewId === view.id && (
                        <span
                          className="absolute left-2 flex items-center justify-center"
                          style={{width: 14, height: 14}}
                        >
                          <Icon
                            icon={faCheck}
                            size="small"
                            style={{width: 14, height: 14}}
                          />
                        </span>
                      )}
                      <span
                        className={classnames(
                          'flex-1 min-w-0 truncate',
                          activeViewId === view.id && 'pl-6',
                        )}
                      >
                        {view.name}
                      </span>
                      {(onRenameRequest || onDeleteView) && (
                        <span
                          className="flex items-center gap-0.5 shrink-0"
                          data-data-view-action
                        >
                          {onRenameRequest && (
                            <button
                              type="button"
                              className="data-views-action-btn"
                              onClick={e => {
                                e.stopPropagation()
                                e.preventDefault()
                                onRenameRequest(view.id)
                                setViewMenuOpen(false)
                              }}
                              aria-label="Rename view"
                            >
                              <Icon
                                icon={faPencil}
                                size="small"
                                style={{width: 12, height: 12}}
                              />
                            </button>
                          )}
                          {onDeleteView && (
                            <button
                              type="button"
                              className="data-views-action-btn data-views-action-btn--delete"
                              onClick={e => {
                                e.stopPropagation()
                                e.preventDefault()
                                onDeleteView(view.id)
                                setViewMenuOpen(false)
                              }}
                              aria-label="Delete view"
                            >
                              <Icon
                                icon={faXmark}
                                size="small"
                                style={{width: 12, height: 12}}
                              />
                            </button>
                          )}
                        </span>
                      )}
                    </MenuItem>
                  ))}
                  {dataViews.length > 0 && onRequestOpenFilters && (
                    <MenuSeparator className="ds-dropdown-separator" />
                  )}
                  {onRequestOpenFilters && (
                    <MenuItem
                      className="ds-dropdown-item"
                      onClick={() => {
                        onRequestOpenFilters()
                        setViewMenuOpen(false)
                      }}
                    >
                      <Icon
                        icon={faPlus}
                        size="small"
                        className="mr-2"
                        style={{width: 14, height: 14}}
                      />
                      Create view
                    </MenuItem>
                  )}
                </Menu>
              </MenuProvider>
            ) : (
              <DSDropdownChip
                decorativeIcon={faBookmark}
                label={viewMenuLabel}
                onClick={onViewMenuClick}
              />
            )}

            <ToolbarDivider />

            {/* Filters Button */}
            {showFilters &&
              (onFilterValuesChange ? (
                <FilterMenuButton
                  values={filterValues}
                  onValuesChange={onFilterValuesChange}
                  viewName={filterViewName}
                  open={filterMenuOpen}
                  onOpenChange={onFilterMenuOpenChange}
                />
              ) : (
                <DSDropdownChip
                  decorativeIcon={faBarsFilter}
                  label={
                    activeFilterCount ? `Filters (${activeFilterCount})` : 'Filters'
                  }
                  onClick={onFiltersClick}
                />
              ))}

            {/* Quick Filters */}
            {quickFilters.length > 0 && (
              <div className="flex items-center gap-2">
                {quickFilters.map(filter => {
                  // Special handling for date filter - use the DateFilter component
                  if (filter.id === 'date') {
                    return (
                      <DateFilter
                        key={filter.id}
                        preset={dateFilterPreset}
                        dateRange={dateFilterRange}
                        onPresetChange={onDatePresetChange}
                        onDateRangeChange={onDateRangeChange}
                      />
                    )
                  }

                  // Special handling for keyword filter - use the KeywordFilter component
                  if (filter.id === 'keyword') {
                    return (
                      <KeywordFilter
                        key={filter.id}
                        searchQuery={keywordSearchQuery}
                        selectedKeywords={keywordSelectedKeywords}
                        onSearchChange={onKeywordSearchChange}
                        onKeywordsChange={onKeywordSelectionChange}
                        recentKeywords={keywordRecentOptions}
                      />
                    )
                  }

                  // Special handling for amount filter - use the AmountFilter component
                  if (filter.id === 'amount') {
                    return (
                      <AmountFilter
                        key={filter.id}
                        values={amountFilterValues}
                        onValuesChange={onAmountFilterChange}
                      />
                    )
                  }

                  // For other filters with active value, show value with clear button
                  if (filter.value) {
                    return (
                      <DSDropdownChip
                        key={filter.id}
                        label={filter.value}
                        active
                        onRemove={filter.onClear}
                      />
                    )
                  }

                  // Default chip for inactive filters
                  return (
                    <DSDropdownChip
                      key={filter.id}
                      label={filter.label}
                      onClick={filter.onClick}
                    />
                  )
                })}
              </div>
            )}

            {/* Applied Filter Chips (from FilterMenu) - left aligned after Amount filter */}
            {appliedFilters.length > 0 && (
              <>
                {/* Hidden container for measuring chip widths */}
                <div
                  ref={hiddenChipsRef}
                  className="absolute invisible"
                  style={{left: '-9999px', top: '-9999px'}}
                >
                  {appliedFilters.map(filter => (
                    <DSDropdownChip
                      key={filter.id}
                      label={filter.label}
                      active
                      onRemove={() => {}}
                    />
                  ))}
                </div>

                {/* Visible container */}
                <div
                  ref={filterChipsContainerRef}
                  className="flex items-center gap-2 shrink-0"
                >
                  {appliedFilters.slice(0, visibleFilterCount).map(filter => (
                    <DSDropdownChip
                      key={filter.id}
                      label={filter.label}
                      active
                      onRemove={filter.onClear}
                    />
                  ))}
                  {overflowCount > 0 && (
                    <DSChip label={`+${overflowCount} more`} active />
                  )}
                </div>
              </>
            )}
          </>
        )}
      </div>

      {/* Right Section: Actions */}
      <div className="flex items-center gap-2 shrink-0" data-right-section>
        {rightContent ? (
          rightContent
        ) : (
          <>
            {/* Reset and + Create View when any filter is active */}
            {hasActiveFilters && (
              <>
                <DSButton
                  variant={{
                    style: 'tertiary',
                    size: 'small',
                  }}
                  onClick={handleReset}
                >
                  Reset
                </DSButton>
                {onCreateView && (
                  <>
                    <ToolbarDivider />
                    <DSButton
                      variant={{
                        style: 'primary',
                        size: 'small',
                        icon: {
                          icon: faPlus,
                          side: 'left',
                        },
                      }}
                      onClick={onCreateView}
                    >
                      Create View
                    </DSButton>
                  </>
                )}
                <ToolbarDivider />
              </>
            )}

            {/* Table Actions */}
            <div className="flex items-center gap-1.5">
              {showGroupButton &&
                (onGroupByChange ? (
                  <GroupByButton value={groupByValue} onChange={onGroupByChange} />
                ) : (
                  <DSTooltip tooltipText="Group" tooltipPlacement="top">
                    <div className="relative">
                      <DSButton
                        variant={{
                          style: 'tertiary',
                          size: 'small',
                          icon: {
                            icon: faLayerGroup,
                            side: 'center',
                          },
                        }}
                        aria-label="Group by"
                      >
                        Group by
                      </DSButton>
                      {groupByValue && groupByValue !== 'none' && (
                        <div
                          className="absolute rounded-full"
                          style={{
                            top: 7,
                            right: 7,
                            width: 6,
                            height: 6,
                            backgroundColor: 'var(--ds-background-primary)',
                          }}
                        />
                      )}
                    </div>
                  </DSTooltip>
                ))}

              {showSortButton &&
                (onSortValueChange ? (
                  <SortButton value={sortValue} onChange={onSortValueChange} />
                ) : (
                  <DSTooltip tooltipText="Sort" tooltipPlacement="top">
                    <DSButton
                      variant={{
                        style: 'tertiary',
                        size: 'small',
                        icon: {
                          icon: faSort,
                          side: 'center',
                        },
                      }}
                      aria-label="Sort"
                    >
                      Sort
                    </DSButton>
                  </DSTooltip>
                ))}

              {showDisplayButton &&
                (onDisplaySettingsChange ? (
                  <DisplaySettingsMenu
                    settings={currentDisplaySettings}
                    onSettingsChange={onDisplaySettingsChange}
                    buttonVariant={displayButtonType}
                  />
                ) : displayButtonType === 'button' ? (
                  <DSButton
                    variant={{
                      style: 'tertiary',
                      size: 'small',
                      icon: {
                        icon: faSliders,
                        side: 'left',
                      },
                    }}
                    onClick={onDisplayClick}
                  >
                    Display
                  </DSButton>
                ) : (
                  <DSTooltip tooltipText="Settings" tooltipPlacement="top">
                    <DSButton
                      variant={{
                        style: 'tertiary',
                        size: 'small',
                        icon: {
                          icon: faSliders,
                          side: 'center',
                        },
                      }}
                      onClick={onDisplayClick}
                      aria-label="Display settings"
                    >
                      Display settings
                    </DSButton>
                  </DSTooltip>
                ))}
            </div>

            {/* Export Button */}
            {showExportButton && (
              <DSButton
                variant={{
                  style: 'tertiary',
                  size: 'small',
                  icon: {
                    icon: faArrowDownToLine,
                    side: 'left',
                  },
                }}
                onClick={onExportClick}
              >
                Export
              </DSButton>
            )}
          </>
        )}
      </div>
    </div>
  )
}

// ============================================================================
// Exports
// ============================================================================

export {dsTableToolbarVariants, ToolbarDivider}
export type {DatePreset, DateRange} from './date-filter-dropdown'
export type {KeywordOption} from './keyword-filter-dropdown'
export type {AmountFilterValues, AmountDirection} from './amount-filter-dropdown'
export {AmountFilter} from './amount-filter-dropdown'
export type {
  DisplaySettings,
  SortByOption,
  SortDirection,
  TimeZone,
} from './display-settings-menu'
export type {GroupByOption} from './group-by-button'
export {GroupByButton} from './group-by-button'
export type {SortValue, SortField, SortDirection as SortDir} from './sort-button'
export {SortButton} from './sort-button'
export {defaultDisplaySettings} from './display-settings-menu'
export type {FilterValues, FilterCategory} from './filter-menu'
export {FilterMenuButton, FilterMenu, FilterMenuTrigger} from './filter-menu'
