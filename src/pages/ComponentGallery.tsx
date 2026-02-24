import DSBadge from '@/design-system/DSBadge/DSBadge'
import DSButton from '@/design-system/DSButton/DSButton'
import DSCard from '@/design-system/DSCard/DSCard'
import {componentRegistry, getComponentId} from '@/lib/component-registry'
import {useState} from 'react'
import {Link} from 'react-router-dom'

export function ComponentGallery() {
  const [searchTerm, setSearchTerm] = useState('')

  const filteredComponents = componentRegistry.filter(
    comp =>
      comp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      comp.description.toLowerCase().includes(searchTerm.toLowerCase()),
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
          <DSButton
            variant={{style: 'secondary', size: 'small'}}
            onClick={() => setSearchTerm('')}
          >
            Clear
          </DSButton>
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
                {componentRegistry.filter(c => c.category === 'core').length}
              </div>
              <div className="text-tiny text-muted-foreground">Core Components</div>
            </div>
          </div>
        </div>
      </DSCard>
    </div>
  )
}
