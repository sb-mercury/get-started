import {Icon} from '@/components/ui/icon'
import DSBadge from '@/design-system/DSBadge/DSBadge'
import DSCard from '@/design-system/DSCard/DSCard'
import {faFont, faGrip, faLayerGroup, faPalette, faSquare} from '@/icons'
import {componentRegistry} from '@/lib/component-registry'
import {Link} from 'react-router-dom'

export function DesignSystemOverview() {
  const uiComponents = componentRegistry.filter(c => c.category === 'ui')
  const coreComponents = componentRegistry.filter(c => c.category === 'core')

  return (
    <div className="ds-page-stack">
      {/* Hero Section */}
      <div className="border-b border-border pb-8">
        <h1 className="text-title-main mb-4">Design System</h1>
        <p className="text-body-lg text-muted-foreground max-w-2xl">
          A comprehensive collection of reusable components, colors, and typography
          styles that ensure consistency across the Mercury Vibe application.
        </p>
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Link to="/components/list">
          <DSCard
            className="ds-card h-full hover:border-primary transition-colors cursor-pointer"
            noHover
          >
            <div data-slot="card-header" className="ds-card-header">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg bg-[#f2f2f7] flex items-center justify-center">
                  <Icon
                    icon={faLayerGroup}
                    style={{color: 'var(--ds-icon-primary)'}}
                  />
                </div>
                <div
                  data-slot="card-title"
                  className="ds-card-title text-title-secondary"
                >
                  Components
                </div>
              </div>
              <p className="text-body-sm text-muted-foreground">
                Browse all {componentRegistry.length} reusable components
              </p>
            </div>
            <div data-slot="card-content" className="ds-card-content">
              <div className="flex items-center gap-2 text-tiny text-muted-foreground">
                <span>{uiComponents.length} UI</span>
                <span>•</span>
                <span>{coreComponents.length} Core</span>
              </div>
            </div>
          </DSCard>
        </Link>

        <Link to="/colors">
          <DSCard
            className="ds-card h-full hover:border-primary transition-colors cursor-pointer"
            noHover
          >
            <div data-slot="card-header" className="ds-card-header">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg bg-[#f2f2f7] flex items-center justify-center">
                  <Icon icon={faPalette} style={{color: 'var(--ds-icon-primary)'}} />
                </div>
                <div
                  data-slot="card-title"
                  className="ds-card-title text-title-secondary"
                >
                  Colors
                </div>
              </div>
              <p className="text-body-sm text-muted-foreground">
                Explore the complete color palette and semantic tokens
              </p>
            </div>
          </DSCard>
        </Link>

        <Link to="/typography">
          <DSCard
            className="ds-card h-full hover:border-primary transition-colors cursor-pointer"
            noHover
          >
            <div data-slot="card-header" className="ds-card-header">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg bg-[#f2f2f7] flex items-center justify-center">
                  <Icon icon={faFont} style={{color: 'var(--ds-icon-primary)'}} />
                </div>
                <div
                  data-slot="card-title"
                  className="ds-card-title text-title-secondary"
                >
                  Typography
                </div>
              </div>
              <p className="text-body-sm text-muted-foreground">
                View all text styles and font configurations
              </p>
            </div>
          </DSCard>
        </Link>

        <Link to="/border-radius">
          <DSCard
            className="ds-card h-full hover:border-primary transition-colors cursor-pointer"
            noHover
          >
            <div data-slot="card-header" className="ds-card-header">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg bg-[#f2f2f7] flex items-center justify-center">
                  <Icon icon={faSquare} style={{color: 'var(--ds-icon-primary)'}} />
                </div>
                <div
                  data-slot="card-title"
                  className="ds-card-title text-title-secondary"
                >
                  Border Radius
                </div>
              </div>
              <p className="text-body-sm text-muted-foreground">
                4-tier border radius system for visual consistency
              </p>
            </div>
          </DSCard>
        </Link>

        <Link to="/icons">
          <DSCard
            className="ds-card h-full hover:border-primary transition-colors cursor-pointer"
            noHover
          >
            <div data-slot="card-header" className="ds-card-header">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg bg-[#f2f2f7] flex items-center justify-center">
                  <Icon icon={faGrip} style={{color: 'var(--ds-icon-primary)'}} />
                </div>
                <div
                  data-slot="card-title"
                  className="ds-card-title text-title-secondary"
                >
                  Icons
                </div>
              </div>
              <p className="text-body-sm text-muted-foreground">
                Browse all Font Awesome icons used in the app
              </p>
            </div>
          </DSCard>
        </Link>
      </div>

      {/* Component Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* UI Components */}
        <DSCard className="ds-card" noHover>
          <div data-slot="card-header" className="ds-card-header">
            <div data-slot="card-title" className="ds-card-title text-label-demi">
              UI Components
            </div>
            <p className="text-body-sm text-muted-foreground mt-1">
              Base UI primitives and reusable interface elements
            </p>
          </div>
          <div data-slot="card-content" className="ds-card-content">
            <div className="space-y-2">
              {uiComponents.slice(0, 5).map(component => (
                <div
                  key={component.name}
                  className="flex items-center justify-between py-2 border-b border-border last:border-0"
                >
                  <span className="text-body-sm">{component.name}</span>
                  <DSBadge
                    badgeType="pearl"
                    label={`${component.variants.length} variants`}
                  />
                </div>
              ))}
              {uiComponents.length > 5 && (
                <Link
                  to="/components/list"
                  className="text-body-sm text-primary hover:underline inline-block mt-2"
                >
                  View all {uiComponents.length} UI components →
                </Link>
              )}
            </div>
          </div>
        </DSCard>

        {/* Core Components */}
        <DSCard className="ds-card" noHover>
          <div data-slot="card-header" className="ds-card-header">
            <div data-slot="card-title" className="ds-card-title text-label-demi">
              Core Components
            </div>
            <p className="text-body-sm text-muted-foreground mt-1">
              Business-specific components for Mercury Vibe
            </p>
          </div>
          <div data-slot="card-content" className="ds-card-content">
            <div className="space-y-2">
              {coreComponents.slice(0, 5).map(component => (
                <div
                  key={component.name}
                  className="flex items-center justify-between py-2 border-b border-border last:border-0"
                >
                  <span className="text-body-sm">{component.name}</span>
                  <DSBadge
                    badgeType="pearl"
                    label={`${component.variants.length} variants`}
                  />
                </div>
              ))}
              {coreComponents.length > 5 && (
                <Link
                  to="/components/list"
                  className="text-body-sm text-primary hover:underline inline-block mt-2"
                >
                  View all {coreComponents.length} core components →
                </Link>
              )}
            </div>
          </div>
        </DSCard>
      </div>

      {/* Statistics */}
      <DSCard className="ds-card" noHover>
        <div data-slot="card-header" className="ds-card-header">
          <div data-slot="card-title" className="ds-card-title text-label-demi">
            Design System Statistics
          </div>
        </div>
        <div data-slot="card-content" className="ds-card-content">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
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
              <div className="text-title-main">{uiComponents.length}</div>
              <div className="text-tiny text-muted-foreground">UI Components</div>
            </div>
            <div>
              <div className="text-title-main">{coreComponents.length}</div>
              <div className="text-tiny text-muted-foreground">Core Components</div>
            </div>
          </div>
        </div>
      </DSCard>
    </div>
  )
}
