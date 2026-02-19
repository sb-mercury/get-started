import {Badge} from '@/components/ui/badge'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {Icon} from '@/components/ui/icon'
import {useUser} from '@/hooks/useUser'
import {
  faArrowRightArrowLeft,
  faBuilding,
  faChevronDown,
  faChevronLeft,
  faChevronUp,
  faCircle,
  faClock,
  faCreditCard,
  faFileText,
  faFont,
  faHome,
  faLayerGroup,
  faPalette,
  faPaperPlane,
  faRotateRight,
  faSquare,
  faTerminal,
} from '@/icons'
import {componentRegistry, getComponentId} from '@/lib/component-registry'
import {useMemo, useState} from 'react'
import {Link, useLocation} from 'react-router-dom'

export function Sidebar() {
  const location = useLocation()
  const {user, teamMembers} = useUser()

  const isActive = (path: string) => location.pathname === path

  // Calculate total users (current user + team members)
  const totalUsers = teamMembers.length + 1

  // Sample accounts data for the dropdown
  const orgAccounts = [
    {id: 'all', name: 'View all accounts', iconColor: '#ff6b9d'},
    {id: 'debug', name: 'Debug LLC', iconColor: '#ff9500', iconText: 'd'},
    {id: 'type', name: 'Type Code', iconColor: '#d03275', iconText: 'tc'},
    {
      id: 'pico',
      name: 'Pico Accounting Solutions',
      iconColor: '#355b7f',
      iconText: 'pico',
    },
  ]
  const isPaymentsRoute = location.pathname.startsWith('/payments')
  const isAccountsRoute = location.pathname.startsWith('/accounts')
  const isTransactionsRoute = location.pathname.startsWith('/transactions')
  const isCardsRoute = location.pathname.startsWith('/cards')
  const isInvoicingRoute =
    location.pathname.startsWith('/workflows/invoicing') ||
    location.pathname.startsWith('/invoicing')
  const isDesignSystemRoute =
    isActive('/components') ||
    location.pathname.startsWith('/components/') ||
    isActive('/colors') ||
    isActive('/typography') ||
    isActive('/border-radius')

  const [componentsExpanded, setComponentsExpanded] = useState(true)

  // Derive expanded section from current route
  const expandedSection = useMemo(() => {
    if (isAccountsRoute) return 'accounts'
    if (isTransactionsRoute) return 'transactions'
    if (isPaymentsRoute) return 'payments'
    if (isCardsRoute) return 'cards'
    if (isInvoicingRoute) return 'invoicing'
    return null
  }, [
    isAccountsRoute,
    isTransactionsRoute,
    isPaymentsRoute,
    isCardsRoute,
    isInvoicingRoute,
  ])

  // Handle accordion expansion - only one section at a time
  const handleSectionToggle = (_section: string) => {
    // Section is derived from route, so toggling is handled by navigation
  }

  // Handle parent item click - navigate and expand if needed
  const handleParentClick = (_section: string) => {
    // Section expansion is now derived from route, so no explicit state update needed
  }

  // Check if a route or any of its children/grandchildren is active
  const isRouteOrChildActive = (
    path: string,
    children?: {path: string; children?: {path: string}[]}[],
  ) => {
    if (location.pathname === path) return true
    if (location.pathname.startsWith(path + '/')) return true
    if (children) {
      return children.some(child => {
        if (
          location.pathname === child.path ||
          location.pathname.startsWith(child.path + '/')
        )
          return true
        if (child.children) {
          return child.children.some(
            grandchild =>
              location.pathname === grandchild.path ||
              location.pathname.startsWith(grandchild.path + '/'),
          )
        }
        return false
      })
    }
    return false
  }

  // Navigation structure matching Figma spec
  const navigationItems = {
    home: {path: '/home', label: 'Home', icon: faHome},
    tasks: {path: '/tasks', label: 'Tasks', icon: faClock, badge: 10},
    command: {
      path: '/command',
      label: 'Command',
      icon: faTerminal,
      keyboardShortcut: '⌘K',
    },
    accounts: {
      path: '/accounts',
      label: 'Accounts',
      icon: faBuilding,
      children: [
        {path: '/accounts/treasury', label: 'Treasury'},
        {path: '/accounts/financing', label: 'Financing'},
      ],
    },
    transactions: {
      path: '/transactions',
      label: 'Transactions',
      icon: faArrowRightArrowLeft,
      children: [
        {path: '/transactions/insights', label: 'Insights'},
        {path: '/transactions/gl-tagging', label: 'GL Tagging'},
      ],
    },
    cards: {
      path: '/cards',
      label: 'Cards',
      icon: faCreditCard,
      children: [{path: '/cards/credit', label: 'Credit'}],
    },
    payments: {
      path: '/payments',
      label: 'Payments',
      icon: faPaperPlane,
      children: [
        {path: '/payments/pending', label: 'Pending'},
        {path: '/payments/controls', label: 'Controls'},
        {path: '/payments/recipients', label: 'Recipients'},
      ],
    },
    invoicing: {
      path: '/workflows/invoicing',
      label: 'Invoicing',
      icon: faFileText,
      children: [
        {path: '/workflows/invoicing/customers', label: 'Customers'},
        {path: '/workflows/invoicing/catalog', label: 'Catalog'},
      ],
    },
    reimbursements: {
      path: '/workflows/reimbursements',
      label: 'Reimbursements',
      icon: faRotateRight,
    },
  }

  // Design System Components List - dynamically derived from the component registry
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

  // If we're on a design system route, show the design system sidebar
  if (isDesignSystemRoute) {
    return (
      <aside className="ds-sidebar">
        {/* Back to Vibes Button */}
        <div className="ds-sidebar-header">
          <Link to="/home">
            <button className="ds-sidebar-btn">
              <div className="ds-sidebar-btn-content">
                <Icon icon={faChevronLeft} />
                <span className="ds-sidebar-btn-label">Back to Vibes</span>
              </div>
            </button>
          </Link>
        </div>

        {/* Design System Pages */}
        <nav className="ds-sidebar-nav">
          {/* Overview */}
          <Link to="/components">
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

          {/* Colors */}
          <Link to="/colors">
            <button
              className={`ds-sidebar-btn ${isActive('/colors') ? 'active' : ''}`}
            >
              <div className="ds-sidebar-btn-content">
                <Icon icon={faPalette} />
                <span className="ds-sidebar-btn-label">Colors</span>
              </div>
            </button>
          </Link>

          {/* Typography */}
          <Link to="/typography">
            <button
              className={`ds-sidebar-btn ${isActive('/typography') ? 'active' : ''}`}
            >
              <div className="ds-sidebar-btn-content">
                <Icon icon={faFont} />
                <span className="ds-sidebar-btn-label">Typography</span>
              </div>
            </button>
          </Link>

          {/* Border Radius */}
          <Link to="/border-radius">
            <button
              className={`ds-sidebar-btn ${isActive('/border-radius') ? 'active' : ''}`}
            >
              <div className="ds-sidebar-btn-content">
                <Icon icon={faSquare} />
                <span className="ds-sidebar-btn-label">Border Radius</span>
              </div>
            </button>
          </Link>

          {/* Components Expandable Section */}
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

            {/* Expanded Components List */}
            {componentsExpanded && (
              <div className="ds-sidebar-submenu">
                <Link to="/components/list">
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
                    <Link key={component.id} to={`/components/${component.id}`}>
                      <button
                        className={`ds-sidebar-btn ${isComponentActive ? 'active' : ''}`}
                        style={{fontFamily: 'var(--ds-font-family-text)', padding: '4px 8px'}}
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
      {/* Company Selector */}
      <div className="ds-sidebar-header" style={{height: '64px'}}>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="ds-company-selector">
              <div className="ds-company-logo">
                <img
                  src="/logo.svg"
                  alt="Maker Inc."
                  className="ds-company-logo-img"
                />
              </div>
              <span className="ds-company-selector-name">Nano Tech</span>
              <Icon
                icon={faChevronDown}
                size="small"
                style={{color: 'var(--ds-neutral-base-500)'}}
              />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="ds-company-dropdown">
            {/* Company Header */}
            <div className="ds-company-dropdown-header">
              <div className="ds-company-dropdown-logo-large">
                <div className="ds-company-dropdown-logo-square">
                  <span className="ds-company-dropdown-logo-text">nano</span>
                </div>
              </div>
              <div className="ds-company-dropdown-info">
                <div className="ds-company-dropdown-name-row">
                  <h3 className="ds-company-dropdown-name">
                    {user?.company?.name || 'Nano Tech'}{' '}
                    {user?.company?.type || 'LLC'}
                  </h3>
                  <Badge type="neutral" className="ds-company-pro-badge">
                    Pro
                  </Badge>
                </div>
                <p className="ds-company-dropdown-meta">
                  {totalUsers} users | Mercury Pro
                </p>
              </div>
            </div>

            <DropdownMenuSeparator className="ds-dropdown-separator" />

            {/* Settings Section */}
            <DropdownMenuItem className="ds-dropdown-menu-item">
              Settings
            </DropdownMenuItem>
            <DropdownMenuItem className="ds-dropdown-menu-item">
              Users
            </DropdownMenuItem>
            <DropdownMenuItem className="ds-dropdown-menu-item">
              Documents & Data
            </DropdownMenuItem>
            <DropdownMenuItem className="ds-dropdown-menu-item">
              Plan & Billing
            </DropdownMenuItem>
            <DropdownMenuItem className="ds-dropdown-menu-item">
              Referrals
            </DropdownMenuItem>

            <DropdownMenuSeparator className="ds-dropdown-separator" />

            {/* Accounts Section */}
            {orgAccounts.map(account => (
              <DropdownMenuItem
                key={account.id}
                className="ds-dropdown-menu-item ds-dropdown-account-item"
              >
                <div
                  className="ds-dropdown-account-icon"
                  style={{backgroundColor: account.iconColor}}
                >
                  {account.iconText ? (
                    <span className="ds-dropdown-account-icon-text">
                      {account.iconText}
                    </span>
                  ) : account.id === 'all' ? (
                    <div
                      style={{
                        width: '12px',
                        height: '12px',
                        backgroundColor: 'var(--ds-neutral-base-000)',
                        borderRadius: '2px',
                      }}
                    />
                  ) : (
                    <Icon
                      icon={faCircle}
                      size="small"
                      style={{color: 'var(--ds-neutral-base-000)'}}
                    />
                  )}
                </div>
                <span style={{fontFamily: 'var(--ds-font-family-text)'}}>{account.name}</span>
              </DropdownMenuItem>
            ))}

            <DropdownMenuSeparator className="ds-dropdown-separator" />

            {/* Actions Section */}
            <DropdownMenuItem className="ds-dropdown-menu-item">
              Apply for a new account
            </DropdownMenuItem>
            <DropdownMenuItem className="ds-dropdown-menu-item">
              Link an existing account
            </DropdownMenuItem>

            <DropdownMenuSeparator className="ds-dropdown-separator" />

            <DropdownMenuItem className="ds-dropdown-menu-item">
              Log Out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Navigation Items */}
      <nav className="ds-sidebar-nav">
        {/* Home - Non-expandable (L1 Simple) */}
        <Link to={navigationItems.home.path}>
          <button
            className={`ds-sidebar-btn ds-sidebar-btn-simple ${isActive(navigationItems.home.path) ? 'active' : ''}`}
          >
            <div className="ds-sidebar-btn-content">
              <Icon icon={navigationItems.home.icon} size="small" />
              <span className="ds-sidebar-btn-label">
                {navigationItems.home.label}
              </span>
            </div>
          </button>
        </Link>

        {/* Tasks - Non-expandable (L1 Simple) */}
        <Link to={navigationItems.tasks.path}>
          <button
            className={`ds-sidebar-btn ds-sidebar-btn-simple ${isActive(navigationItems.tasks.path) ? 'active' : ''}`}
          >
            <div className="ds-sidebar-btn-content">
              <Icon icon={navigationItems.tasks.icon} size="small" />
              <span className="ds-sidebar-btn-label">
                {navigationItems.tasks.label}
              </span>
            </div>
            {navigationItems.tasks.badge && (
              <Badge type="pearl" className="ds-sidebar-btn-badge">
                {navigationItems.tasks.badge}
              </Badge>
            )}
          </button>
        </Link>

        {/* Command - Non-expandable (L1 Simple) */}
        <Link to={navigationItems.command.path}>
          <button
            className={`ds-sidebar-btn ds-sidebar-btn-simple ${isActive(navigationItems.command.path) ? 'active' : ''}`}
          >
            <div className="ds-sidebar-btn-content">
              <Icon icon={navigationItems.command.icon} size="small" />
              <span className="ds-sidebar-btn-label">
                {navigationItems.command.label}
              </span>
            </div>
            {navigationItems.command.keyboardShortcut && (
              <span className="ds-sidebar-keyboard-shortcut">
                {navigationItems.command.keyboardShortcut}
              </span>
            )}
          </button>
        </Link>

        {/* Divider */}
        <div className="ds-sidebar-divider" />

        {/* Accounts - Expandable (L1 Accordion) */}
        <div>
          <Link
            to={navigationItems.accounts.path}
            onClick={() => handleParentClick('accounts')}
          >
            <button
              className={`ds-sidebar-btn ds-sidebar-btn-accordion ${isRouteOrChildActive(navigationItems.accounts.path, navigationItems.accounts.children) ? 'active' : ''} ${expandedSection === 'accounts' ? 'expanded' : ''}`}
            >
              <div className="ds-sidebar-btn-content">
                <Icon
                  icon={navigationItems.accounts.icon}
                  size="small"
                  className="ds-sidebar-accordion-icon"
                />
                <span
                  className="ds-sidebar-chevron-inline"
                  onClick={e => {
                    e.preventDefault()
                    e.stopPropagation()
                    handleSectionToggle('accounts')
                  }}
                >
                  <Icon
                    icon={
                      expandedSection === 'accounts' ? faChevronUp : faChevronDown
                    }
                    size="small"
                  />
                </span>
                <span className="ds-sidebar-btn-label">
                  {navigationItems.accounts.label}
                </span>
              </div>
            </button>
          </Link>

          {navigationItems.accounts.children && (
            <div
              className={`ds-sidebar-submenu-wrapper ${expandedSection === 'accounts' ? 'expanded' : ''}`}
            >
              <div className="ds-sidebar-submenu">
                {navigationItems.accounts.children.map(child => {
                  const childActive =
                    isActive(child.path) ||
                    location.pathname.startsWith(child.path + '/')
                  return (
                    <Link key={child.path} to={child.path}>
                      <button
                        className={`ds-sidebar-btn ds-sidebar-btn-l2 ${childActive ? 'active' : ''}`}
                        style={{fontFamily: 'var(--ds-font-family-text)', padding: '4px 8px'}}
                      >
                        <span className="ds-sidebar-l2-indicator" />
                        <span className="ds-sidebar-btn-label">{child.label}</span>
                      </button>
                    </Link>
                  )
                })}
              </div>
            </div>
          )}
        </div>

        {/* Transactions - Expandable (L1 Accordion) */}
        <div>
          <Link
            to={navigationItems.transactions.path}
            onClick={() => handleParentClick('transactions')}
          >
            <button
              className={`ds-sidebar-btn ds-sidebar-btn-accordion ${isRouteOrChildActive(navigationItems.transactions.path, navigationItems.transactions.children) ? 'active' : ''} ${expandedSection === 'transactions' ? 'expanded' : ''}`}
            >
              <div className="ds-sidebar-btn-content">
                <Icon
                  icon={navigationItems.transactions.icon}
                  size="small"
                  className="ds-sidebar-accordion-icon"
                />
                <span
                  className="ds-sidebar-chevron-inline"
                  onClick={e => {
                    e.preventDefault()
                    e.stopPropagation()
                    handleSectionToggle('transactions')
                  }}
                >
                  <Icon
                    icon={
                      expandedSection === 'transactions'
                        ? faChevronUp
                        : faChevronDown
                    }
                    size="small"
                  />
                </span>
                <span className="ds-sidebar-btn-label">
                  {navigationItems.transactions.label}
                </span>
              </div>
            </button>
          </Link>

          {navigationItems.transactions.children && (
            <div
              className={`ds-sidebar-submenu-wrapper ${expandedSection === 'transactions' ? 'expanded' : ''}`}
            >
              <div className="ds-sidebar-submenu">
                {navigationItems.transactions.children.map(child => {
                  const childActive =
                    isActive(child.path) ||
                    location.pathname.startsWith(child.path + '/')
                  return (
                    <Link key={child.path} to={child.path}>
                      <button
                        className={`ds-sidebar-btn ds-sidebar-btn-l2 ${childActive ? 'active' : ''}`}
                        style={{fontFamily: 'var(--ds-font-family-text)', padding: '4px 8px'}}
                      >
                        <span className="ds-sidebar-l2-indicator" />
                        <span className="ds-sidebar-btn-label">{child.label}</span>
                      </button>
                    </Link>
                  )
                })}
              </div>
            </div>
          )}
        </div>

        {/* Cards - Expandable (L1 Accordion) */}
        <div>
          <Link
            to={navigationItems.cards.path}
            onClick={() => handleParentClick('cards')}
          >
            <button
              className={`ds-sidebar-btn ds-sidebar-btn-accordion ${isRouteOrChildActive(navigationItems.cards.path, navigationItems.cards.children) ? 'active' : ''} ${expandedSection === 'cards' ? 'expanded' : ''}`}
            >
              <div className="ds-sidebar-btn-content">
                <Icon
                  icon={navigationItems.cards.icon}
                  size="small"
                  className="ds-sidebar-accordion-icon"
                />
                <span
                  className="ds-sidebar-chevron-inline"
                  onClick={e => {
                    e.preventDefault()
                    e.stopPropagation()
                    handleSectionToggle('cards')
                  }}
                >
                  <Icon
                    icon={expandedSection === 'cards' ? faChevronUp : faChevronDown}
                    size="small"
                  />
                </span>
                <span className="ds-sidebar-btn-label">
                  {navigationItems.cards.label}
                </span>
              </div>
            </button>
          </Link>

          {navigationItems.cards.children && (
            <div
              className={`ds-sidebar-submenu-wrapper ${expandedSection === 'cards' ? 'expanded' : ''}`}
            >
              <div className="ds-sidebar-submenu">
                {navigationItems.cards.children.map(child => {
                  const childActive =
                    isActive(child.path) ||
                    location.pathname.startsWith(child.path + '/')
                  return (
                    <Link key={child.path} to={child.path}>
                      <button
                        className={`ds-sidebar-btn ds-sidebar-btn-l2 ${childActive ? 'active' : ''}`}
                        style={{fontFamily: 'var(--ds-font-family-text)', padding: '4px 8px'}}
                      >
                        <span className="ds-sidebar-l2-indicator" />
                        <span className="ds-sidebar-btn-label">{child.label}</span>
                      </button>
                    </Link>
                  )
                })}
              </div>
            </div>
          )}
        </div>

        {/* Payments - Expandable (L1 Accordion) */}
        <div>
          <Link
            to={navigationItems.payments.path}
            onClick={() => handleParentClick('payments')}
          >
            <button
              className={`ds-sidebar-btn ds-sidebar-btn-accordion ${isRouteOrChildActive(navigationItems.payments.path, navigationItems.payments.children) ? 'active' : ''} ${expandedSection === 'payments' ? 'expanded' : ''}`}
            >
              <div className="ds-sidebar-btn-content">
                <Icon
                  icon={navigationItems.payments.icon}
                  size="small"
                  className="ds-sidebar-accordion-icon"
                />
                <span
                  className="ds-sidebar-chevron-inline"
                  onClick={e => {
                    e.preventDefault()
                    e.stopPropagation()
                    handleSectionToggle('payments')
                  }}
                >
                  <Icon
                    icon={
                      expandedSection === 'payments' ? faChevronUp : faChevronDown
                    }
                    size="small"
                  />
                </span>
                <span className="ds-sidebar-btn-label">
                  {navigationItems.payments.label}
                </span>
              </div>
            </button>
          </Link>

          {navigationItems.payments.children && (
            <div
              className={`ds-sidebar-submenu-wrapper ${expandedSection === 'payments' ? 'expanded' : ''}`}
            >
              <div className="ds-sidebar-submenu">
                {navigationItems.payments.children.map(child => {
                  const childActive =
                    isActive(child.path) ||
                    location.pathname.startsWith(child.path + '/')
                  return (
                    <Link key={child.path} to={child.path}>
                      <button
                        className={`ds-sidebar-btn ds-sidebar-btn-l2 ${childActive ? 'active' : ''}`}
                        style={{fontFamily: 'var(--ds-font-family-text)', padding: '4px 8px'}}
                      >
                        <span className="ds-sidebar-l2-indicator" />
                        <span className="ds-sidebar-btn-label">{child.label}</span>
                      </button>
                    </Link>
                  )
                })}
              </div>
            </div>
          )}
        </div>

        {/* Invoicing - Expandable (L1 Accordion) */}
        <div>
          <Link
            to={navigationItems.invoicing.path}
            onClick={() => handleParentClick('invoicing')}
          >
            <button
              className={`ds-sidebar-btn ds-sidebar-btn-accordion ${isRouteOrChildActive(navigationItems.invoicing.path, navigationItems.invoicing.children) ? 'active' : ''} ${expandedSection === 'invoicing' ? 'expanded' : ''}`}
            >
              <div className="ds-sidebar-btn-content">
                <Icon
                  icon={navigationItems.invoicing.icon}
                  size="small"
                  className="ds-sidebar-accordion-icon"
                />
                <span
                  className="ds-sidebar-chevron-inline"
                  onClick={e => {
                    e.preventDefault()
                    e.stopPropagation()
                    handleSectionToggle('invoicing')
                  }}
                >
                  <Icon
                    icon={
                      expandedSection === 'invoicing' ? faChevronUp : faChevronDown
                    }
                    size="small"
                  />
                </span>
                <span className="ds-sidebar-btn-label">
                  {navigationItems.invoicing.label}
                </span>
              </div>
            </button>
          </Link>

          {navigationItems.invoicing.children && (
            <div
              className={`ds-sidebar-submenu-wrapper ${expandedSection === 'invoicing' ? 'expanded' : ''}`}
            >
              <div className="ds-sidebar-submenu">
                {navigationItems.invoicing.children.map(child => {
                  const childActive =
                    isActive(child.path) ||
                    location.pathname.startsWith(child.path + '/')
                  return (
                    <Link key={child.path} to={child.path}>
                      <button
                        className={`ds-sidebar-btn ds-sidebar-btn-l2 ${childActive ? 'active' : ''}`}
                        style={{fontFamily: 'var(--ds-font-family-text)', padding: '4px 8px'}}
                      >
                        <span className="ds-sidebar-l2-indicator" />
                        <span className="ds-sidebar-btn-label">{child.label}</span>
                      </button>
                    </Link>
                  )
                })}
              </div>
            </div>
          )}
        </div>

        {/* Reimbursements - Non-expandable (L1 Simple) */}
        <Link to={navigationItems.reimbursements.path}>
          <button
            className={`ds-sidebar-btn ds-sidebar-btn-simple ${isActive(navigationItems.reimbursements.path) ? 'active' : ''}`}
          >
            <div className="ds-sidebar-btn-content">
              <Icon icon={navigationItems.reimbursements.icon} size="small" />
              <span className="ds-sidebar-btn-label">
                {navigationItems.reimbursements.label}
              </span>
            </div>
          </button>
        </Link>

        {/* Divider */}
        <div className="ds-sidebar-divider" />
      </nav>

      {/* Shortcuts Section */}
      <div className="ds-sidebar-footer">
        <div className="ds-sidebar-section">
          <div className="ds-sidebar-section-title">Shortcuts 0</div>
        </div>
      </div>
    </aside>
  )
}
