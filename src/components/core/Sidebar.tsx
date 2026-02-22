import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {Icon} from '@/components/ui/icon'
import {useDataSettings} from '@/context/DataContext'
import {useUI} from '@/context/UIContext'
import DSBadge from '@/design-system/DSBadge/DSBadge'
import {
  faArrowRightArrowLeft,
  faBookOpen,
  faBuilding,
  faChartLine,
  faChevronDown,
  faChevronLeft,
  faChevronUp,
  faCreditCard,
  faEnvelope,
  faFileText,
  faFont,
  faGrip,
  faHome,
  faInbox,
  faLayerGroup,
  faList,
  faPalette,
  faRotateRight,
  faSquare,
} from '@/icons'
import {componentRegistry, getComponentId} from '@/lib/component-registry'
import {useEffect, useMemo, useState} from 'react'
import {Link, useLocation} from 'react-router-dom'

export function Sidebar() {
  const location = useLocation()
  const {isMobileViewport, setIsMobileSidebarOpen} = useUI()

  const handleNavClick = () => {
    if (isMobileViewport) {
      setIsMobileSidebarOpen(false)
    }
  }

  const isActive = (path: string) => location.pathname === path
  const isPaymentsRoute = location.pathname.startsWith('/payments')
  const isAccountsRoute = location.pathname.startsWith('/accounts')
  const isInvoicingRoute = location.pathname.startsWith('/workflows/invoicing')
  const isDesignSystemRoute =
    isActive('/components') ||
    location.pathname.startsWith('/components/') ||
    isActive('/colors') ||
    isActive('/typography') ||
    isActive('/border-radius') ||
    isActive('/icons')

  const [componentsExpanded, setComponentsExpanded] = useState(true)
  const [paymentsExpanded, setPaymentsExpanded] = useState(isPaymentsRoute)
  const [accountsExpanded, setAccountsExpanded] = useState(isAccountsRoute)
  const [invoicingExpanded, setInvoicingExpanded] = useState(isInvoicingRoute)

  useEffect(() => {
    if (
      location.pathname.startsWith('/components/') ||
      isActive('/components/list')
    ) {
      setComponentsExpanded(true)
    }
  }, [location.pathname])

  useEffect(() => {
    if (isPaymentsRoute) setPaymentsExpanded(true)
  }, [isPaymentsRoute])

  useEffect(() => {
    if (isAccountsRoute) setAccountsExpanded(true)
  }, [isAccountsRoute])

  useEffect(() => {
    if (isInvoicingRoute) setInvoicingExpanded(true)
  }, [isInvoicingRoute])

  // Primary nav: Home, Tasks (48), Transactions, Insights (Beta) - no Command
  const primaryNavItems = [
    {path: '/home', label: 'Home', icon: faHome},
    {path: '/tasks', label: 'Tasks', icon: faInbox, badge: 48},
    {path: '/transactions', label: 'Transactions', icon: faList},
    {
      path: '/transactions/insights',
      label: 'Insights',
      icon: faChartLine,
      badgeLabel: 'Beta',
    },
  ]

  const {getAccountBalances} = useDataSettings()
  const dynamicAccounts = getAccountBalances()
  const accountsData = [
    {id: 'credit-card', label: 'Credit Card', hasPage: false},
    ...dynamicAccounts.map(acc => ({
      id: acc.id,
      label: acc.name,
      hasPage: acc.type !== 'treasury',
    })),
  ]

  const paymentsSubmenuItems = [
    {path: '/payments/recipients', label: 'Recipients'},
    {path: '/payments/taxes', label: 'Taxes', badge: 'New'},
    {path: '/payments/wire-drawdowns', label: 'Wire Drawdowns'},
    {path: '/payments/ach-authorizations', label: 'ACH Authorizations'},
  ]

  const invoicingSubmenuItems = [
    {path: '/workflows/invoicing/recurring', label: 'Recurring'},
    {path: '/workflows/invoicing/catalog', label: 'Catalog'},
    {path: '/workflows/invoicing/customers', label: 'Customers'},
  ]

  const designSystemComponents = useMemo(
    () =>
      componentRegistry
        .map(comp => ({
          name: comp.name,
          id: getComponentId(comp.name),
        }))
        .sort((a, b) => a.name.localeCompare(b.name)),
    [],
  )

  if (isDesignSystemRoute) {
    return (
      <aside className="ds-sidebar">
        <div className="ds-sidebar-header">
          <Link to="/home" onClick={handleNavClick}>
            <button className="ds-sidebar-btn">
              <div className="ds-sidebar-btn-content">
                <Icon icon={faChevronLeft} />
                <span className="ds-sidebar-btn-label">Back to Vibes</span>
              </div>
            </button>
          </Link>
        </div>

        <nav className="ds-sidebar-nav">
          <Link to="/components" onClick={handleNavClick}>
            <button
              className={`ds-sidebar-btn ${
                isActive('/components') &&
                !location.pathname.startsWith('/components/') &&
                !isActive('/components/list')
                  ? 'active'
                  : ''
              }`}
            >
              <div className="ds-sidebar-btn-content">
                <Icon icon={faLayerGroup} />
                <span className="ds-sidebar-btn-label">Overview</span>
              </div>
            </button>
          </Link>

          <Link to="/colors" onClick={handleNavClick}>
            <button
              className={`ds-sidebar-btn ${isActive('/colors') ? 'active' : ''}`}
            >
              <div className="ds-sidebar-btn-content">
                <Icon icon={faPalette} />
                <span className="ds-sidebar-btn-label">Colors</span>
              </div>
            </button>
          </Link>

          <Link to="/typography" onClick={handleNavClick}>
            <button
              className={`ds-sidebar-btn ${isActive('/typography') ? 'active' : ''}`}
            >
              <div className="ds-sidebar-btn-content">
                <Icon icon={faFont} />
                <span className="ds-sidebar-btn-label">Typography</span>
              </div>
            </button>
          </Link>

          <Link to="/border-radius" onClick={handleNavClick}>
            <button
              className={`ds-sidebar-btn ${isActive('/border-radius') ? 'active' : ''}`}
            >
              <div className="ds-sidebar-btn-content">
                <Icon icon={faSquare} />
                <span className="ds-sidebar-btn-label">Border Radius</span>
              </div>
            </button>
          </Link>

          <Link to="/icons" onClick={handleNavClick}>
            <button
              className={`ds-sidebar-btn ${isActive('/icons') ? 'active' : ''}`}
            >
              <div className="ds-sidebar-btn-content">
                <Icon icon={faGrip} />
                <span className="ds-sidebar-btn-label">Icons</span>
              </div>
            </button>
          </Link>

          <div>
            <button
              onClick={() => setComponentsExpanded(!componentsExpanded)}
              className={`ds-sidebar-btn ${
                location.pathname.startsWith('/components/') ||
                isActive('/components/list')
                  ? 'active'
                  : ''
              }`}
            >
              <div className="ds-sidebar-btn-content">
                <Icon icon={faLayerGroup} />
                <span className="ds-sidebar-btn-label">Components</span>
              </div>
              <span
                className={`ds-sidebar-chevron ${componentsExpanded ? 'expanded' : ''}`}
              >
                <Icon icon={faChevronDown} size="small" />
              </span>
            </button>

            {componentsExpanded && (
              <div className="ds-sidebar-submenu">
                <Link to="/components/list" onClick={handleNavClick}>
                  <button
                    className={`ds-sidebar-btn ${isActive('/components/list') ? 'active' : ''}`}
                    style={{
                      fontFamily: 'var(--ds-font-family-text)',
                      fontSize: '13px',
                      lineHeight: '20px',
                      padding: '4px 8px',
                    }}
                  >
                    <span className="ds-sidebar-btn-label">All Components</span>
                  </button>
                </Link>
                {designSystemComponents.map(component => {
                  const isComponentActive =
                    location.pathname === `/components/${component.id}`
                  return (
                    <Link
                      key={component.id}
                      to={`/components/${component.id}`}
                      onClick={handleNavClick}
                    >
                      <button
                        className={`ds-sidebar-btn ${isComponentActive ? 'active' : ''}`}
                        style={{
                          fontFamily: 'var(--ds-font-family-text)',
                          padding: '4px 8px',
                        }}
                      >
                        <span className="ds-sidebar-btn-label">
                          {component.name}
                        </span>
                      </button>
                    </Link>
                  )
                })}
              </div>
            )}
          </div>
        </nav>
      </aside>
    )
  }

  return (
    <aside className="ds-sidebar">
      <div className="ds-sidebar-header" style={{height: '64px'}}>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="ds-company-selector">
              <div className="ds-company-logo">
                <img src="/logo.svg" alt="Company" className="ds-company-logo-img" />
              </div>
              <span className="ds-company-selector-name">Maker Inc.</span>
              <Icon
                icon={faChevronDown}
                size="small"
                style={{color: 'var(--ds-icon-secondary)'}}
              />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="ds-company-dropdown">
            <DropdownMenuItem className="ds-dropdown-menu-item">
              Settings
            </DropdownMenuItem>
            <DropdownMenuItem className="ds-dropdown-menu-item">
              Docs & Statements
            </DropdownMenuItem>
            <DropdownMenuSeparator className="ds-dropdown-separator" />
            <DropdownMenuItem className="ds-dropdown-menu-item">
              Apply for a new account
            </DropdownMenuItem>
            <DropdownMenuItem className="ds-dropdown-menu-item">
              Link existing account
            </DropdownMenuItem>
            <DropdownMenuSeparator className="ds-dropdown-separator" />
            <DropdownMenuItem className="ds-dropdown-menu-item">
              Log Out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <nav className="ds-sidebar-nav">
        {primaryNavItems.map(item => (
          <Link key={item.path} to={item.path} onClick={handleNavClick}>
            <button
              className={`ds-sidebar-btn ${isActive(item.path) ? 'active' : ''}`}
            >
              <div className="ds-sidebar-btn-content">
                <Icon icon={item.icon} size="small" />
                <span className="ds-sidebar-btn-label">{item.label}</span>
              </div>
              {item.badge != null && (
                <DSBadge
                  badgeType="pearl"
                  label={String(item.badge)}
                  className="ds-sidebar-btn-badge"
                />
              )}
              {item.badgeLabel && (
                <DSBadge
                  badgeType="neutral"
                  label={item.badgeLabel}
                  className="ds-sidebar-btn-badge"
                />
              )}
            </button>
          </Link>
        ))}

        {/* Payments - expandable with navigable parent */}
        <div>
          <div
            className={`ds-sidebar-btn ds-sidebar-btn-split ${isPaymentsRoute ? 'active' : ''}`}
          >
            <Link
              to="/payments"
              onClick={() => {
                handleNavClick()
                setPaymentsExpanded(true)
              }}
              className="ds-sidebar-btn-link-area"
            >
              <div className="ds-sidebar-btn-content">
                <Icon icon={faArrowRightArrowLeft} size="small" />
                <span className="ds-sidebar-btn-label">Payments</span>
              </div>
            </Link>
            <button
              className="ds-sidebar-chevron-toggle"
              onClick={e => {
                e.stopPropagation()
                setPaymentsExpanded(!paymentsExpanded)
              }}
            >
              <Icon
                icon={paymentsExpanded ? faChevronUp : faChevronDown}
                size="small"
              />
            </button>
          </div>
          {paymentsExpanded && (
            <div className="ds-sidebar-submenu">
              {paymentsSubmenuItems.map(item => (
                <Link key={item.path} to={item.path} onClick={handleNavClick}>
                  <button
                    className={`ds-sidebar-btn ${isActive(item.path) ? 'active' : ''}`}
                  >
                    <span className="ds-sidebar-btn-label">{item.label}</span>
                    {item.badge && (
                      <DSBadge
                        badgeType="pearl"
                        label={String(item.badge)}
                        className="ds-sidebar-btn-badge"
                      />
                    )}
                  </button>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Cards */}
        <Link to="/cards" onClick={handleNavClick}>
          <button className={`ds-sidebar-btn ${isActive('/cards') ? 'active' : ''}`}>
            <div className="ds-sidebar-btn-content">
              <Icon icon={faCreditCard} size="small" />
              <span className="ds-sidebar-btn-label">Cards</span>
            </div>
          </button>
        </Link>

        {/* Capital */}
        <Link to="/capital" onClick={handleNavClick}>
          <button
            className={`ds-sidebar-btn ${isActive('/capital') ? 'active' : ''}`}
          >
            <div className="ds-sidebar-btn-content">
              <Icon icon={faChartLine} size="small" />
              <span className="ds-sidebar-btn-label">Capital</span>
            </div>
          </button>
        </Link>

        {/* Accounts - expandable, simple list (no balances) */}
        <div>
          <button
            onClick={() => setAccountsExpanded(!accountsExpanded)}
            className={`ds-sidebar-btn ${location.pathname.startsWith('/accounts') ? 'active' : ''}`}
          >
            <div className="ds-sidebar-btn-content">
              <Icon icon={faBuilding} size="small" />
              <span className="ds-sidebar-btn-label">Accounts</span>
            </div>
            <span className="ds-sidebar-chevron">
              <Icon
                icon={accountsExpanded ? faChevronUp : faChevronDown}
                size="small"
              />
            </span>
          </button>
          {accountsExpanded && (
            <div className="ds-sidebar-submenu" style={{gap: '2px'}}>
              {accountsData.map(account => {
                const isAccountActive =
                  location.pathname === `/accounts/${account.id}`
                const content = (
                  <div
                    className={`ds-account-list-item ${account.hasPage ? 'ds-account-list-item-clickable' : ''} ${isAccountActive ? 'active' : ''}`}
                  >
                    <div className="ds-account-list-name">{account.label}</div>
                  </div>
                )
                if (account.hasPage) {
                  return (
                    <Link
                      key={account.id}
                      to={`/accounts/${account.id}`}
                      onClick={handleNavClick}
                    >
                      {content}
                    </Link>
                  )
                }
                return <div key={account.id}>{content}</div>
              })}
            </div>
          )}
        </div>

        {/* Workflows */}
        <div className="ds-sidebar-section">
          <div className="ds-sidebar-section-title">Workflows</div>
          <div style={{display: 'flex', flexDirection: 'column', gap: '4px'}}>
            <Link to="/workflows/bill-pay" onClick={handleNavClick}>
              <button
                className={`ds-sidebar-btn ${isActive('/workflows/bill-pay') ? 'active' : ''}`}
              >
                <div className="ds-sidebar-btn-content">
                  <Icon icon={faEnvelope} size="small" />
                  <span className="ds-sidebar-btn-label">Bill Pay</span>
                </div>
              </button>
            </Link>

            {/* Invoicing - expandable with navigable parent */}
            <div>
              <div
                className={`ds-sidebar-btn ds-sidebar-btn-split ${isActive('/workflows/invoicing') ? 'active' : ''}`}
              >
                <Link
                  to="/workflows/invoicing"
                  onClick={() => {
                    handleNavClick()
                    setInvoicingExpanded(true)
                  }}
                  className="ds-sidebar-btn-link-area"
                >
                  <div className="ds-sidebar-btn-content">
                    <Icon icon={faFileText} size="small" />
                    <span className="ds-sidebar-btn-label">Invoicing</span>
                  </div>
                </Link>
                <button
                  className="ds-sidebar-chevron-toggle"
                  onClick={e => {
                    e.stopPropagation()
                    setInvoicingExpanded(!invoicingExpanded)
                  }}
                >
                  <Icon
                    icon={invoicingExpanded ? faChevronUp : faChevronDown}
                    size="small"
                  />
                </button>
              </div>
              {invoicingExpanded && (
                <div className="ds-sidebar-submenu" style={{marginTop: 4}}>
                  {invoicingSubmenuItems.map(item => (
                    <Link key={item.path} to={item.path} onClick={handleNavClick}>
                      <button
                        className={`ds-sidebar-btn ${isActive(item.path) ? 'active' : ''}`}
                      >
                        <span className="ds-sidebar-btn-label">{item.label}</span>
                      </button>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link to="/workflows/reimbursements" onClick={handleNavClick}>
              <button
                className={`ds-sidebar-btn ${isActive('/workflows/reimbursements') ? 'active' : ''}`}
              >
                <div className="ds-sidebar-btn-content">
                  <Icon icon={faRotateRight} size="small" />
                  <span className="ds-sidebar-btn-label">Reimbursements</span>
                </div>
              </button>
            </Link>

            <Link to="/workflows/books" onClick={handleNavClick}>
              <button
                className={`ds-sidebar-btn ${isActive('/workflows/books') ? 'active' : ''}`}
              >
                <div className="ds-sidebar-btn-content">
                  <Icon icon={faBookOpen} size="small" />
                  <span className="ds-sidebar-btn-label">Books</span>
                </div>
              </button>
            </Link>

            <Link to="/workflows/accounting" onClick={handleNavClick}>
              <button
                className={`ds-sidebar-btn ${isActive('/workflows/accounting') ? 'active' : ''}`}
              >
                <div className="ds-sidebar-btn-content">
                  <Icon icon={faBookOpen} size="small" />
                  <span className="ds-sidebar-btn-label">Accounting</span>
                </div>
              </button>
            </Link>
          </div>
        </div>
      </nav>

      <div className="ds-sidebar-footer">
        <Link to="/components" onClick={handleNavClick}>
          <button
            className={`ds-sidebar-btn ${isDesignSystemRoute ? 'active' : ''}`}
          >
            <div className="ds-sidebar-btn-content">
              <Icon icon={faLayerGroup} size="small" />
              <span className="ds-sidebar-btn-label">Design System</span>
            </div>
          </button>
        </Link>
      </div>
    </aside>
  )
}
