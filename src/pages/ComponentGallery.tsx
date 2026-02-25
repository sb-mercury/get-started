import {Icon} from '@/components/ui/icon'
import DSBadge from '@/design-system/DSBadge/DSBadge'
import DSButton from '@/design-system/DSButton/DSButton'
import DSCard from '@/design-system/DSCard/DSCard'
import {DSChip} from '@/design-system/DSChip/DSChip'
import DSSegmentedControl from '@/design-system/DSSegmentedControl/DSSegmentedControl'
import DSText from '@/design-system/DSText/DSText'
import {DSTableToolbar} from '@/features/transactions/components/toolbar/ds-table-toolbar'
import {componentRegistry, getComponentId} from '@/lib/component-registry'
import {faCopy, faSort} from '@fortawesome/pro-regular-svg-icons'
import {
  faArrowDown,
  faArrowUp,
  faCheck,
  faGrip,
  faList,
} from '@fortawesome/pro-solid-svg-icons'
import type React from 'react'
import {useCallback, useMemo, useState} from 'react'
import {Link, useNavigate} from 'react-router-dom'

type FunctionalCategory = 'Controls' | 'Inputs' | 'Navigation' | 'Data & Status'

const functionalCategories: FunctionalCategory[] = [
  'Controls',
  'Inputs',
  'Navigation',
  'Data & Status',
]

const functionalCategoryByComponent: Record<string, FunctionalCategory> = {
  DSAvatar: 'Data & Status',
  DSLink: 'Navigation',
  DSBadge: 'Data & Status',
  DSMoneyAmount: 'Data & Status',
  DSPaymentCardIcon: 'Data & Status',
  Icon: 'Data & Status',
  DSTable: 'Data & Status',
  DSTableDetailPanel: 'Data & Status',
  TopNav: 'Navigation',
  DSButton: 'Controls',
  DSSplitButton: 'Controls',
  DSTextInput: 'Inputs',
  DSCombobox: 'Inputs',
  DSCheckbox: 'Inputs',
  DSSelect: 'Inputs',
  DSSegmentedControl: 'Controls',
  DSChip: 'Controls',
  DSTextArea: 'Inputs',
  DSText: 'Data & Status',
  DSInputLabel: 'Inputs',
  DSDefaultInputError: 'Data & Status',
  DSRadioGroup: 'Inputs',
  DSBanner: 'Data & Status',
  DSButtonGroup: 'Controls',
  DSLoadingIndicator: 'Data & Status',
  DSLoadingSkeleton: 'Data & Status',
  DSMercuryLogo: 'Data & Status',
  DSCard: 'Data & Status',
  DSIconList: 'Data & Status',
  DSToggleSwitch: 'Controls',
  DSExpandable: 'Data & Status',
  DSKeyboardKey: 'Data & Status',
  DSTag: 'Data & Status',
  DSTabBar: 'Navigation',
  DSToast: 'Data & Status',
}

function getFunctionalCategory(componentName: string): FunctionalCategory {
  return functionalCategoryByComponent[componentName] ?? 'Data & Status'
}

type ViewMode = 'gallery' | 'list'
type SortColumn = 'name' | 'description'
type SortDir = 'asc' | 'desc'

interface ListSort {
  column: SortColumn
  direction: SortDir
}

export function ComponentGallery() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategories, setSelectedCategories] = useState<FunctionalCategory[]>(
    [],
  )
  const [copiedName, setCopiedName] = useState<string | null>(null)
  const [viewMode, setViewMode] = useState<ViewMode>('gallery')
  const [listSort, setListSort] = useState<ListSort | null>(null)
  const navigate = useNavigate()

  const viewSegments = useMemo(
    () => [
      {
        content: {
          icon: (
            <Icon
              icon={faGrip}
              size="small"
              style={{color: 'var(--ds-icon-default)'}}
            />
          ),
          accessibilityText: 'Gallery view',
        },
        onClick: () => setViewMode('gallery'),
      },
      {
        content: {
          icon: (
            <Icon
              icon={faList}
              size="small"
              style={{color: 'var(--ds-icon-default)'}}
            />
          ),
          accessibilityText: 'List view',
        },
        onClick: () => setViewMode('list'),
      },
    ],
    [],
  )

  const handleCopy = useCallback((e: React.MouseEvent, name: string) => {
    e.preventDefault()
    e.stopPropagation()
    navigator.clipboard.writeText(name).then(() => {
      setCopiedName(name)
      setTimeout(() => setCopiedName(null), 1500)
    })
  }, [])

  const handleView = useCallback(
    (e: React.MouseEvent, componentId: string) => {
      e.preventDefault()
      e.stopPropagation()
      navigate(`/components/${componentId}`)
    },
    [navigate],
  )

  const toggleCategory = (category: FunctionalCategory) => {
    setSelectedCategories(current => {
      if (current.includes(category)) {
        return current.filter(value => value !== category)
      }

      return [...current, category]
    })
  }

  const toggleSort = useCallback((column: SortColumn) => {
    setListSort(prev => {
      if (!prev || prev.column !== column) {
        return {column, direction: 'asc'}
      }
      if (prev.direction === 'asc') {
        return {column, direction: 'desc'}
      }
      return null
    })
  }, [])

  const filteredComponents = componentRegistry.filter(
    comp =>
      (comp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        comp.description.toLowerCase().includes(searchTerm.toLowerCase())) &&
      (selectedCategories.length === 0 ||
        selectedCategories.includes(getFunctionalCategory(comp.name))),
  )

  const sortedListComponents = useMemo(() => {
    if (!listSort) {
      return filteredComponents
    }
    return [...filteredComponents].sort((a, b) => {
      const valA = a[listSort.column].toLowerCase()
      const valB = b[listSort.column].toLowerCase()
      const cmp = valA.localeCompare(valB)
      return listSort.direction === 'asc' ? cmp : -cmp
    })
  }, [filteredComponents, listSort])

  return (
    <div className="ds-page-stack">
      {/* Page Header */}
      <div className="pb-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-title-main">Component Gallery</h1>
          </div>
          <div className="flex items-center gap-2">
            <DSBadge
              badgeType="highlight"
              label={`${filteredComponents.length} Components`}
            />
            <DSBadge
              badgeType="highlight"
              label={`${filteredComponents.reduce((acc, c) => acc + c.variants.length, 0)} Variants`}
            />
          </div>
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Search components..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="ds-gallery-search-input max-w-sm"
          />
          {searchTerm && (
            <DSButton
              variant={{
                style: 'tertiary',
                size: 'small',
              }}
              onClick={() => setSearchTerm('')}
            >
              Clear search
            </DSButton>
          )}
        </div>

        <div className="mt-3">
          <DSTableToolbar
            className="max-w-full overflow-hidden"
            showFilters={false}
            showGroupButton={false}
            showSortButton={false}
            showDisplayButton={false}
            showExportButton={false}
            leftContent={
              <div className="flex items-center gap-2 min-w-0 max-w-full overflow-hidden">
                {functionalCategories.map(category => {
                  const isActive = selectedCategories.includes(category)
                  return (
                    <DSChip
                      key={category}
                      as="button"
                      label={category}
                      active={isActive}
                      truncate
                      onClick={() => {
                        toggleCategory(category)
                      }}
                    />
                  )
                })}
              </div>
            }
            rightContent={
              <div className="flex items-center gap-2">
                {selectedCategories.length > 0 && (
                  <DSButton
                    variant={{
                      style: 'tertiary',
                      size: 'small',
                    }}
                    onClick={() => setSelectedCategories([])}
                  >
                    Reset categories
                  </DSButton>
                )}
                <DSSegmentedControl
                  label="View mode"
                  labelHidden
                  size="small"
                  segments={viewSegments}
                  selectedSegment={
                    viewMode === 'gallery' ? viewSegments[0] : viewSegments[1]
                  }
                />
              </div>
            }
          />
        </div>
      </div>

      {/* Component List */}
      {filteredComponents.length === 0 ? (
        <DSCard className="ds-card p-12 text-center" noHover>
          <p className="text-body text-muted-foreground">
            No components found matching &quot;{searchTerm}&quot;
          </p>
        </DSCard>
      ) : viewMode === 'gallery' ? (
        <div className="grid grid-cols-3 gap-4">
          {filteredComponents.map(component => {
            const componentId = getComponentId(component.name)
            const DemoComponent = component.component
            return (
              <Link key={component.name} to={`/components/${componentId}`}>
                <DSCard
                  className="ds-card ds-gallery-card h-full ds-card-link"
                  noHover
                  shadow={false}
                  border
                >
                  <div className="ds-gallery-card-preview">
                    <div className="ds-gallery-card-preview-inner">
                      <DemoComponent />
                    </div>
                  </div>
                  <div className="ds-gallery-card-body">
                    <div>
                      <div
                        data-slot="card-title"
                        className="ds-card-title text-title-secondary"
                      >
                        {component.name}
                      </div>
                      <p className="text-body-sm text-muted-foreground line-clamp-2 mt-1">
                        {component.description}
                      </p>
                    </div>
                    <div className="ds-gallery-card-footer">
                      <div className="ds-gallery-card-footer-default">
                        <div className="flex items-center gap-2">
                          <DSBadge
                            badgeType="highlight"
                            label={getFunctionalCategory(component.name)}
                          />
                          <DSBadge badgeType="pearl" label={component.category} />
                        </div>
                        <span className="text-tiny-demi text-muted-foreground">
                          {component.variants.length} variant
                          {component.variants.length !== 1 ? 's' : ''}
                        </span>
                      </div>
                      <div className="ds-gallery-card-footer-hover">
                        <DSButton
                          variant={{style: 'secondary', size: 'small'}}
                          onClick={e => handleView(e, componentId)}
                        >
                          View component
                        </DSButton>
                        <DSButton
                          variant={{
                            style: 'tertiary',
                            size: 'small',
                            icon: {icon: faCopy, side: 'left'},
                          }}
                          onClick={e => handleCopy(e, component.name)}
                        >
                          {copiedName === component.name ? 'Copied!' : 'Copy name'}
                        </DSButton>
                      </div>
                    </div>
                  </div>
                </DSCard>
              </Link>
            )
          })}
        </div>
      ) : (
        <DSCard className="ds-card" noHover shadow={false} border>
          <div className="ds-gallery-list-table">
            <div className="ds-gallery-list-header">
              <button
                type="button"
                className="ds-gallery-list-col-name ds-gallery-list-sort-btn"
                onClick={() => toggleSort('name')}
              >
                <DSText size="label-demi" color="text-secondary">
                  Name
                </DSText>
                <Icon
                  icon={
                    listSort?.column === 'name'
                      ? listSort.direction === 'asc'
                        ? faArrowUp
                        : faArrowDown
                      : faSort
                  }
                  size="small"
                  style={{
                    color:
                      listSort?.column === 'name'
                        ? 'var(--ds-icon-default)'
                        : 'var(--ds-icon-tertiary)',
                  }}
                />
              </button>
              <button
                type="button"
                className="ds-gallery-list-col-desc ds-gallery-list-sort-btn"
                onClick={() => toggleSort('description')}
              >
                <DSText size="label-demi" color="text-secondary">
                  Description
                </DSText>
                <Icon
                  icon={
                    listSort?.column === 'description'
                      ? listSort.direction === 'asc'
                        ? faArrowUp
                        : faArrowDown
                      : faSort
                  }
                  size="small"
                  style={{
                    color:
                      listSort?.column === 'description'
                        ? 'var(--ds-icon-default)'
                        : 'var(--ds-icon-tertiary)',
                  }}
                />
              </button>
              <span className="ds-gallery-list-col-action" />
            </div>
            {sortedListComponents.map(component => {
              const componentId = getComponentId(component.name)
              return (
                <Link
                  key={component.name}
                  to={`/components/${componentId}`}
                  className="ds-gallery-list-row"
                >
                  <DSText
                    size="body-default-demi"
                    className="ds-gallery-list-col-name"
                  >
                    {component.name}
                  </DSText>
                  <DSText
                    size="body-secondary"
                    color="text-secondary"
                    className="ds-gallery-list-col-desc"
                  >
                    {component.description.split('.')[0]}.
                  </DSText>
                  <span className="ds-gallery-list-col-action">
                    <DSButton
                      variant={{
                        style: 'tertiary',
                        size: 'small',
                        icon: {
                          icon: copiedName === component.name ? faCheck : faCopy,
                          side: 'center',
                        },
                      }}
                      onClick={e => handleCopy(e, component.name)}
                      aria-label={`Copy ${component.name}`}
                    >
                      {copiedName === component.name ? 'Copied!' : 'Copy name'}
                    </DSButton>
                  </span>
                </Link>
              )
            })}
          </div>
        </DSCard>
      )}

      {/* Quick Stats */}
      <DSCard className="ds-card" noHover>
        <div data-slot="card-header" className="ds-card-header">
          <div data-slot="card-title" className="ds-card-title text-label-demi">
            Component Statistics
          </div>
        </div>
        <div data-slot="card-content" className="ds-card-content">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-title-main">{componentRegistry.length}</div>
              <div className="text-tiny text-muted-foreground">Total Components</div>
            </div>
            <div>
              <div className="text-title-main">
                {componentRegistry.reduce((acc, c) => acc + c.variants.length, 0)}
              </div>
              <div className="text-tiny text-muted-foreground">Total Variants</div>
            </div>
            <div>
              <div className="text-title-main">
                {selectedCategories.length === 0
                  ? componentRegistry.length
                  : componentRegistry.filter(c =>
                      selectedCategories.includes(getFunctionalCategory(c.name)),
                    ).length}
              </div>
              <div className="text-tiny text-muted-foreground">
                Matching Selected Categories
              </div>
            </div>
          </div>
        </div>
      </DSCard>
    </div>
  )
}
