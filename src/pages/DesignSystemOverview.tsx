import {Icon} from '@/components/ui/icon'
import DSCard from '@/design-system/DSCard/DSCard'
import DSTable from '@/design-system/DSTable'
import {componentRegistry, getComponentId} from '@/lib/component-registry'
import {faLayerGroup, faSquare} from '@fortawesome/pro-regular-svg-icons'
import {faFont, faGrip, faPalette} from '@fortawesome/pro-solid-svg-icons'
import {useCallback} from 'react'
import {Link, useNavigate} from 'react-router-dom'

export function DesignSystemOverview() {
  const uiComponents = componentRegistry.filter(c => c.category === 'ui')
  const coreComponents = componentRegistry.filter(c => c.category === 'core')
  const navigate = useNavigate()

  const handleRowClick = useCallback(
    (name: string) => {
      navigate(`/components/${getComponentId(name)}`)
    },
    [navigate],
  )

  const handleCopy = useCallback((e: React.MouseEvent, name: string) => {
    e.stopPropagation()
    navigator.clipboard.writeText(name)
  }, [])

  return (
    <div className="ds-page-stack">
      {/* Hero Section */}
      <div className="pb-4">
        <h1 className="text-title-main mb-4">Design System</h1>
        <p className="text-body-lg text-muted-foreground max-w-2xl">
          A comprehensive collection of reusable components, colors, and typography
          styles that ensure consistency across the Mercury Vibe application.
        </p>
      </div>

      {/* Quick Links */}
      <div className="ds-grid-responsive-3">
        <Link to="/components/list">
          <DSCard className="ds-card h-full ds-card-link" noHover>
            <div data-slot="card-header" className="ds-card-header">
              <div className="flex items-center gap-3 mb-2">
                <div className="ds-icon-tile">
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
          <DSCard className="ds-card h-full ds-card-link" noHover>
            <div data-slot="card-header" className="ds-card-header">
              <div className="flex items-center gap-3 mb-2">
                <div className="ds-icon-tile">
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
          <DSCard className="ds-card h-full ds-card-link" noHover>
            <div data-slot="card-header" className="ds-card-header">
              <div className="flex items-center gap-3 mb-2">
                <div className="ds-icon-tile">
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
          <DSCard className="ds-card h-full ds-card-link" noHover>
            <div data-slot="card-header" className="ds-card-header">
              <div className="flex items-center gap-3 mb-2">
                <div className="ds-icon-tile">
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
          <DSCard className="ds-card h-full ds-card-link" noHover>
            <div data-slot="card-header" className="ds-card-header">
              <div className="flex items-center gap-3 mb-2">
                <div className="ds-icon-tile">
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

      {/* All Components Table */}
      <DSTable caption="All design system components">
        <DSTable.Head>
          <DSTable.HeadCell>Name</DSTable.HeadCell>
          <DSTable.HeadCell>Description</DSTable.HeadCell>
          <DSTable.HeadCell>Used In</DSTable.HeadCell>
          <DSTable.HeadCell alignment="end">Variants</DSTable.HeadCell>
          <DSTable.HeadCell alignment="end" />
        </DSTable.Head>
        <DSTable.Body>
          {componentRegistry.map(component => (
            <DSTable.Row
              key={component.name}
              id={getComponentId(component.name)}
              onClick={() => handleRowClick(component.name)}
            >
              <DSTable.Cell.Text textProps={{size: 'body-default-demi'}}>
                {component.name}
              </DSTable.Cell.Text>
              <DSTable.Cell.Text textProps={{color: 'text-secondary'}}>
                {component.description}
              </DSTable.Cell.Text>
              <DSTable.Cell.Text textProps={{color: 'text-secondary'}}>
                {component.usedIn.length > 0
                  ? component.usedIn[0] +
                    (component.usedIn.length > 1
                      ? ` +${component.usedIn.length - 1}`
                      : '')
                  : '—'}
              </DSTable.Cell.Text>
              <DSTable.Cell.Text alignment="end">
                {component.variants.length}
              </DSTable.Cell.Text>
              <DSTable.Cell.Button
                buttonProps={{
                  onClick: e => handleCopy(e, component.name),
                }}
              >
                Copy name
              </DSTable.Cell.Button>
            </DSTable.Row>
          ))}
        </DSTable.Body>
      </DSTable>

      {/* Statistics */}
      <DSCard className="ds-card" noHover>
        <div data-slot="card-header" className="ds-card-header">
          <div data-slot="card-title" className="ds-card-title text-label-demi">
            Design System Statistics
          </div>
        </div>
        <div data-slot="card-content" className="ds-card-content">
          <div className="ds-grid-responsive-2-4">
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
