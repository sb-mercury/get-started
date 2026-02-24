import {DSTableToolbar} from '@/components/ui/ds-table-toolbar'
import DSBadge from '@/design-system/DSBadge/DSBadge'
import DSButton from '@/design-system/DSButton/DSButton'
import DSCard from '@/design-system/DSCard/DSCard'
import {DSChip} from '@/design-system/DSChip/DSChip'
import {componentRegistry, getComponentId} from '@/lib/component-registry'
import {useState} from 'react'
import {Link} from 'react-router-dom'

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
  DSTableToolbar: 'Data & Status',
  InlineCombobox: 'Inputs',
  DSTable: 'Data & Status',
  DSTableDetailPanel: 'Data & Status',
  TopNav: 'Navigation',
  DSButton: 'Controls',
  DSSplitButton: 'Controls',
  MonthlySummary: 'Data & Status',
  GroupByButton: 'Controls',
  SortButton: 'Controls',
  GroupedTable: 'Data & Status',
  FilterMenu: 'Inputs',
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

export function ComponentGallery() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategories, setSelectedCategories] = useState<FunctionalCategory[]>(
    [],
  )

  const toggleCategory = (category: FunctionalCategory) => {
    setSelectedCategories(current => {
      if (current.includes(category)) {
        return current.filter(value => value !== category)
      }

      return [...current, category]
    })
  }

  const filteredComponents = componentRegistry.filter(
    comp =>
      (comp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        comp.description.toLowerCase().includes(searchTerm.toLowerCase())) &&
      (selectedCategories.length === 0 ||
        selectedCategories.includes(getFunctionalCategory(comp.name))),
  )

  return (
    <div className="ds-page-stack">
      {/* Page Header */}
      <div className="border-b border-border pb-6">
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
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 max-w-sm"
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
              </div>
            }
          />
        </div>
      </div>

      {/* Component List */}
      {filteredComponents.length === 0 ? (
        <DSCard className="ds-card p-12 text-center" noHover>
          <p className="text-body text-muted-foreground">
            No components found matching "{searchTerm}"
          </p>
        </DSCard>
      ) : (
        <div className="grid grid-cols-3 gap-6">
          {filteredComponents.map(component => {
            const componentId = getComponentId(component.name)
            return (
              <Link key={component.name} to={`/components/${componentId}`}>
                <DSCard
                  className="ds-card h-full hover:border-primary transition-colors cursor-pointer"
                  noHover
                >
                  <div data-slot="card-header" className="ds-card-header">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <div
                            data-slot="card-title"
                            className="ds-card-title text-title-secondary"
                          >
                            {component.name}
                          </div>
                          <DSBadge
                            badgeType="highlight"
                            label={getFunctionalCategory(component.name)}
                          />
                          <DSBadge badgeType="pearl" label={component.category} />
                        </div>
                        <p className="text-body-sm text-muted-foreground line-clamp-2">
                          {component.description}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div data-slot="card-content" className="ds-card-content">
                    <div className="flex items-center gap-2 text-tiny text-muted-foreground">
                      <span className="text-tiny-demi">
                        {component.variants.length} variant
                        {component.variants.length !== 1 ? 's' : ''}
                      </span>
                      {component.usedIn.length > 0 && (
                        <>
                          <span>•</span>
                          <span>
                            Used in {component.usedIn.length} file
                            {component.usedIn.length !== 1 ? 's' : ''}
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </DSCard>
              </Link>
            )
          })}
        </div>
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
