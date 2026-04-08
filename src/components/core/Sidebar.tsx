import {Icon} from '@/components/ui/icon'
import {useDataSettings} from '@/context/DataContext'
import {useOnboarding} from '@/context/OnboardingContext'
import {useUI} from '@/context/UIContext'
import DSAvatar from '@/design-system/DSAvatar/DSAvatar'
import DSBadge from '@/design-system/DSBadge/DSBadge'
import DSText from '@/design-system/DSText/DSText'
import {componentRegistry, getComponentId} from '@/lib/component-registry'
import {
  Menu,
  MenuButton,
  MenuItem,
  MenuProvider,
  MenuSeparator,
} from '@ariakit/react'
import {
  faAnglesUpDown,
  faBookOpenCover,
  faBuildingColumns as faBuildingColumnsRegular,
  faCreditCard,
  faEnvelopeOpenText,
  faFileInvoiceDollar,
  faHome,
  faLayerGroup,
  faMailboxFlagUp,
  faMoneyBillTransfer,
  faRocketLaunch,
  faSquare,
} from '@fortawesome/pro-regular-svg-icons'
import {
  faArrowLeftToLine,
  faArrowRightArrowLeft,
  faChartLine,
  faCheck,
  faChevronDown,
  faChevronLeft,
  faChevronUp,
  faFont,
  faGrip,
  faList,
  faPalette,
} from '@fortawesome/pro-solid-svg-icons'
import {useEffect, useMemo, useState} from 'react'
import {Link, useLocation} from 'react-router-dom'

export function Sidebar() {
  const location = useLocation()
  const {isMobileViewport, setIsMobileSidebarOpen} = useUI()
  const {completedCount, totalCount} = useOnboarding()

  const handleNavClick = () => {
    if (isMobileViewport) {
      setIsMobileSidebarOpen(false)
    }
  }

  const isActive = (path: string) => location.pathname === path
  const isDesignSystemRoute =
    isActive('/components') ||
    location.pathname.startsWith('/components/') ||
    isActive('/colors') ||
    isActive('/typography') ||
    isActive('/border-radius') ||
    isActive('/icons') ||
    isActive('/designer-guide')

  const [componentsExpanded, setComponentsExpanded] = useState(true)
  const [colorsExpanded, setColorsExpanded] = useState(false)
  const [typographyExpanded, setTypographyExpanded] = useState(false)

  type ExpandableSection = 'payments' | 'accounts' | 'invoicing'
  const getSectionForPath = (pathname: string): ExpandableSection | null => {
    if (pathname.startsWith('/payments')) {
      return 'payments'
    }
    if (pathname.startsWith('/accounts')) {
      return 'accounts'
    }
    if (pathname.startsWith('/workflows/invoicing')) {
      return 'invoicing'
    }
    return null
  }

  const [expandedSection, setExpandedSection] = useState<ExpandableSection | null>(
    getSectionForPath(location.pathname),
  )

  useEffect(() => {
    if (
      location.pathname.startsWith('/components/') ||
      isActive('/components/list')
    ) {
      setComponentsExpanded(true)
    }
    if (isActive('/colors')) {
      setColorsExpanded(true)
    }
    if (isActive('/typography')) {
      setTypographyExpanded(true)
    }
  }, [location.pathname])

  useEffect(() => {
    setExpandedSection(getSectionForPath(location.pathname))
  }, [location.pathname])

  // Primary nav: Home, Tasks (48), Transactions, Insights (Beta) - no Command
  const primaryNavItems = [
    {path: '/home', label: 'Home', icon: faHome},
    {
      path: '/onboarding',
      label: 'Get Started',
      icon: faRocketLaunch,
      progress: `${completedCount} / ${totalCount}`,
    },
    {path: '/tasks', label: 'Tasks', icon: faMailboxFlagUp, badge: 48},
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
    {path: '/workflows/invoicing/get-started', label: 'Get Started'},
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

          <Link to="/designer-guide" onClick={handleNavClick}>
            <button
              className={`ds-sidebar-btn ${isActive('/designer-guide') ? 'active' : ''}`}
            >
              <div className="ds-sidebar-btn-content">
                <Icon icon={faBookOpenCover} />
                <span className="ds-sidebar-btn-label">Designer Guide</span>
              </div>
            </button>
          </Link>

          <div>
            <div
              className={`ds-sidebar-btn ds-sidebar-btn-split ${
                isActive('/colors') ? 'active' : ''
              }`}
            >
              <Link
                to="/colors"
                onClick={handleNavClick}
                className="ds-sidebar-btn-link-area"
              >
                <div className="ds-sidebar-btn-content">
                  <Icon icon={faPalette} />
                  <span className="ds-sidebar-btn-label">Colors</span>
                </div>
              </Link>
              <button
                className="ds-sidebar-chevron-toggle"
                onClick={e => {
                  e.stopPropagation()
                  setColorsExpanded(!colorsExpanded)
                }}
              >
                <Icon
                  icon={colorsExpanded ? faChevronUp : faChevronDown}
                  size="small"
                />
              </button>
            </div>

            {colorsExpanded && (
              <div className="ds-sidebar-submenu">
                {[
                  {hash: '#primary-colors', label: 'Primary'},
                  {hash: '#status-colors', label: 'Status'},
                  {hash: '#text-colors', label: 'Text'},
                  {
                    hash: '#general-backgrounds',
                    label: 'Backgrounds',
                  },
                  {hash: '#icon-colors', label: 'Icons'},
                  {hash: '#border-colors', label: 'Borders'},
                  {
                    hash: '#data-visualization-colors',
                    label: 'Data Viz',
                  },
                  {
                    hash: '#foundational',
                    label: 'Foundational',
                  },
                  {
                    hash: '#usage-guidelines',
                    label: 'Guidelines',
                  },
                ].map(item => (
                  <Link
                    key={item.hash}
                    to={`/colors${item.hash}`}
                    onClick={handleNavClick}
                  >
                    <button
                      className={`ds-sidebar-btn ${
                        isActive('/colors') && location.hash === item.hash
                          ? 'active'
                          : ''
                      }`}
                      style={{
                        fontFamily: 'var(--ds-font-family-text)',
                        padding: '4px 8px',
                      }}
                    >
                      <span className="ds-sidebar-btn-label">{item.label}</span>
                    </button>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div>
            <div
              className={`ds-sidebar-btn ds-sidebar-btn-split ${
                isActive('/typography') ? 'active' : ''
              }`}
            >
              <Link
                to="/typography"
                onClick={handleNavClick}
                className="ds-sidebar-btn-link-area"
              >
                <div className="ds-sidebar-btn-content">
                  <Icon icon={faFont} />
                  <span className="ds-sidebar-btn-label">Typography</span>
                </div>
              </Link>
              <button
                className="ds-sidebar-chevron-toggle"
                onClick={e => {
                  e.stopPropagation()
                  setTypographyExpanded(!typographyExpanded)
                }}
              >
                <Icon
                  icon={typographyExpanded ? faChevronUp : faChevronDown}
                  size="small"
                />
              </button>
            </div>

            {typographyExpanded && (
              <div className="ds-sidebar-submenu">
                {[
                  {hash: '#titles', label: 'Titles'},
                  {hash: '#body', label: 'Body'},
                  {hash: '#labels', label: 'Labels & Small'},
                  {hash: '#underlined', label: 'Underlined'},
                  {hash: '#example', label: 'Example'},
                  {hash: '#usage', label: 'Usage Guide'},
                ].map(item => (
                  <Link
                    key={item.hash}
                    to={`/typography${item.hash}`}
                    onClick={handleNavClick}
                  >
                    <button
                      className={`ds-sidebar-btn ${
                        isActive('/typography') && location.hash === item.hash
                          ? 'active'
                          : ''
                      }`}
                      style={{
                        fontFamily: 'var(--ds-font-family-text)',
                        padding: '4px 8px',
                      }}
                    >
                      <span className="ds-sidebar-btn-label">{item.label}</span>
                    </button>
                  </Link>
                ))}
              </div>
            )}
          </div>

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
            <div
              className={`ds-sidebar-btn ds-sidebar-btn-split ${
                location.pathname.startsWith('/components/') ||
                isActive('/components/list')
                  ? 'active'
                  : ''
              }`}
            >
              <Link
                to="/components/list"
                onClick={handleNavClick}
                className="ds-sidebar-btn-link-area"
              >
                <div className="ds-sidebar-btn-content">
                  <Icon icon={faLayerGroup} />
                  <span className="ds-sidebar-btn-label">Components</span>
                </div>
              </Link>
              <button
                className="ds-sidebar-chevron-toggle"
                onClick={e => {
                  e.stopPropagation()
                  setComponentsExpanded(!componentsExpanded)
                }}
              >
                <Icon
                  icon={componentsExpanded ? faChevronUp : faChevronDown}
                  size="small"
                />
              </button>
            </div>

            {componentsExpanded && (
              <div className="ds-sidebar-submenu">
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
      <div className="ds-sidebar-header">
        <MenuProvider placement="bottom-start">
          <div className="ds-sidebar-header-row">
            <MenuButton className="ds-company-selector">
              <div className="ds-company-logo">
                <img src="/logo.svg" alt="Company" className="ds-company-logo-img" />
              </div>
              <span className="ds-company-selector-name">MTS LLC</span>
              <Icon
                icon={faAnglesUpDown}
                size="small"
                style={{color: 'var(--ds-icon-secondary)'}}
              />
            </MenuButton>
            {isMobileViewport && (
              <button
                type="button"
                className="sidebar-close-btn"
                onClick={() => setIsMobileSidebarOpen(false)}
                aria-label="Close sidebar"
              >
                <Icon icon={faArrowLeftToLine} />
              </button>
            )}
          </div>
          <Menu
            className="ds-dropdown-content ds-company-dropdown"
            portal
            gutter={4}
          >
            <MenuItem className="ds-dropdown-menu-item">Settings</MenuItem>
            <MenuItem className="ds-dropdown-menu-item">Users</MenuItem>
            <MenuItem className="ds-dropdown-menu-item">Documents & Data</MenuItem>
            <MenuItem className="ds-dropdown-menu-item">Plan & Billing</MenuItem>
            <MenuItem className="ds-dropdown-menu-item">
              Referrals
              <span className="org-referral-badge">
                <Icon icon={faGrip} size="small" />
                Earn $250
              </span>
            </MenuItem>

            <div className="org-section-label">Switch accounts</div>

            <MenuItem className="ds-dropdown-menu-item org-account-row">
              <Icon icon={faGrip} style={{color: 'var(--ds-icon-default)'}} />
              View All Accounts
            </MenuItem>

            <MenuItem className="ds-dropdown-menu-item org-account-row">
              <DSAvatar avatarSrc="/logo.svg" name="MTS LLC" size="small" orgStyle />
              <DSText className="org-account-name" size="body-default">
                MTS LLC
              </DSText>
              <Icon
                icon={faCheck}
                size="small"
                style={{
                  color: 'var(--ds-icon-primary)',
                  marginLeft: 'auto',
                }}
              />
            </MenuItem>

            <MenuItem className="ds-dropdown-menu-item org-account-row">
              <DSAvatar name="Eddie" size="small" orgStyle />
              <DSText className="org-account-name" size="body-default">
                Eddie
              </DSText>
            </MenuItem>

            <MenuItem className="ds-dropdown-menu-item org-account-row">
              <DSAvatar name="Intimate Scenes" size="small" orgStyle />
              <DSText className="org-account-name" size="body-default">
                Intimate Scenes
              </DSText>
            </MenuItem>

            <MenuItem className="ds-dropdown-menu-item org-account-row">
              <DSAvatar name="Mercury" size="small" orgStyle />
              <DSText className="org-account-name" size="body-default">
                Mercury
              </DSText>
            </MenuItem>

            <MenuItem className="ds-dropdown-menu-item org-account-row">
              <DSAvatar name="Tinker Studio Labs" size="small" orgStyle />
              <DSText className="org-account-name" size="body-default">
                Tinker Studio Labs
              </DSText>
            </MenuItem>

            <MenuSeparator className="ds-dropdown-separator" />
            <MenuItem className="ds-dropdown-menu-item">
              Apply for a new account
            </MenuItem>
            <MenuItem className="ds-dropdown-menu-item">
              Link an existing account
            </MenuItem>
            <MenuSeparator className="ds-dropdown-separator" />
            <MenuProvider>
              <MenuItem render={<MenuButton />} className="ds-dropdown-menu-item">
                Internal Tools
              </MenuItem>
              <Menu className="ds-dropdown-content" portal gutter={4}>
                <MenuItem className="ds-dropdown-menu-item">
                  Developer Console
                </MenuItem>
                <MenuItem className="ds-dropdown-menu-item">API Logs</MenuItem>
              </Menu>
            </MenuProvider>
            <MenuItem className="ds-dropdown-menu-item">Log out</MenuItem>
          </Menu>
        </MenuProvider>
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
              {item.progress && (
                <DSText
                  size="tiny-demi"
                  color="text-secondary"
                  style={{
                    marginLeft: 'auto',
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  {item.progress}
                </DSText>
              )}
            </button>
          </Link>
        ))}

        {/* Payments - expandable with navigable parent */}
        <div>
          <div
            className={`ds-sidebar-btn ds-sidebar-btn-split ${isActive('/payments') ? 'active' : ''}`}
          >
            <Link
              to="/payments"
              onClick={() => {
                handleNavClick()
                setExpandedSection('payments')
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
                setExpandedSection(
                  expandedSection === 'payments' ? null : 'payments',
                )
              }}
            >
              <Icon
                icon={expandedSection === 'payments' ? faChevronUp : faChevronDown}
                size="small"
              />
            </button>
          </div>
          {expandedSection === 'payments' && (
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
          <div
            className={`ds-sidebar-btn ds-sidebar-btn-split ${isActive('/accounts') ? 'active' : ''}`}
          >
            <Link
              to="/accounts"
              onClick={() => {
                handleNavClick()
                setExpandedSection('accounts')
              }}
              className="ds-sidebar-btn-link-area"
            >
              <div className="ds-sidebar-btn-content">
                <Icon icon={faBuildingColumnsRegular} size="small" />
                <span className="ds-sidebar-btn-label">Accounts</span>
              </div>
            </Link>
            <button
              className="ds-sidebar-chevron-toggle"
              onClick={e => {
                e.stopPropagation()
                setExpandedSection(
                  expandedSection === 'accounts' ? null : 'accounts',
                )
              }}
            >
              <Icon
                icon={expandedSection === 'accounts' ? faChevronUp : faChevronDown}
                size="small"
              />
            </button>
          </div>
          {expandedSection === 'accounts' && (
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
                  <Icon icon={faEnvelopeOpenText} size="small" />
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
                    setExpandedSection('invoicing')
                  }}
                  className="ds-sidebar-btn-link-area"
                >
                  <div className="ds-sidebar-btn-content">
                    <Icon icon={faFileInvoiceDollar} size="small" />
                    <span className="ds-sidebar-btn-label">Invoicing</span>
                  </div>
                </Link>
                <button
                  className="ds-sidebar-chevron-toggle"
                  onClick={e => {
                    e.stopPropagation()
                    setExpandedSection(
                      expandedSection === 'invoicing' ? null : 'invoicing',
                    )
                  }}
                >
                  <Icon
                    icon={
                      expandedSection === 'invoicing' ? faChevronUp : faChevronDown
                    }
                    size="small"
                  />
                </button>
              </div>
              {expandedSection === 'invoicing' && (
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
                  <Icon icon={faMoneyBillTransfer} size="small" />
                  <span className="ds-sidebar-btn-label">Reimbursements</span>
                </div>
              </button>
            </Link>

            <Link to="/workflows/books" onClick={handleNavClick}>
              <button
                className={`ds-sidebar-btn ${isActive('/workflows/books') ? 'active' : ''}`}
              >
                <div className="ds-sidebar-btn-content">
                  <Icon icon={faBookOpenCover} size="small" />
                  <span className="ds-sidebar-btn-label">Books</span>
                </div>
              </button>
            </Link>

            <Link to="/workflows/accounting" onClick={handleNavClick}>
              <button
                className={`ds-sidebar-btn ${isActive('/workflows/accounting') ? 'active' : ''}`}
              >
                <div className="ds-sidebar-btn-content">
                  <Icon icon={faBookOpenCover} size="small" />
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
