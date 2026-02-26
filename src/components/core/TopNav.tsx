import ThemeMenuItem from '@/components/core/ThemeMenuItem'
import {Icon} from '@/components/ui/icon'
import DSAvatar from '@/design-system/DSAvatar/DSAvatar'
import DSBadge from '@/design-system/DSBadge/DSBadge'
import DSButton from '@/design-system/DSButton/DSButton'
import DSDropdown from '@/design-system/DSDropdown/DSDropdown'
import DSText from '@/design-system/DSText/DSText'
import {useFlow} from '@/features/flows'
import {useUser} from '@/hooks'
import {getComponentId} from '@/lib/component-registry/helpers'
import {componentRegistry} from '@/lib/component-registry/registry'
import {
  Menu,
  MenuButton,
  MenuItem,
  MenuSeparator,
  useMenuStore,
} from '@ariakit/react'
import type {IconDefinition} from '@fortawesome/fontawesome-svg-core'
import {
  faArrowUpRightFromSquare,
  faBell,
  faCreditCard,
  faFile,
  faPaperPlane,
  faUser,
} from '@fortawesome/pro-regular-svg-icons'
import {
  faArrowLeftToLine,
  faArrowsLeftRight,
  faGlobe,
  faList,
  faMagnifyingGlass,
  faPalette,
  faPlus,
  faUniversity,
  faUserCircle,
  faXmark,
} from '@fortawesome/pro-solid-svg-icons'
import {useDeferredValue, useEffect, useMemo, useRef, useState} from 'react'
import {useLocation, useNavigate} from 'react-router-dom'

interface KeyboardKeyProps {
  children: React.ReactNode
}

function KeyboardKey({children}: KeyboardKeyProps) {
  return (
    <span
      className="flex items-center justify-center rounded-sm px-1"
      style={{
        height: 20,
        minWidth: 20,
        backgroundColor: 'rgba(112,115,147,0.06)',
        fontFamily: 'var(--ds-font-family-text)',
        fontSize: 11,
        fontWeight: 500,
        color: 'var(--ds-neutral-base-500)',
      }}
    >
      {children}
    </span>
  )
}

interface UpdatesButtonProps {
  hasUpdates?: boolean
}

function UpdatesButton({hasUpdates = true}: UpdatesButtonProps) {
  return (
    <button
      className="relative flex items-center justify-center rounded-full transition-colors"
      style={{
        height: 40,
        width: 40,
        backgroundColor: 'rgba(112,115,147,0.06)',
      }}
      onMouseEnter={e =>
        (e.currentTarget.style.backgroundColor = 'rgba(112,115,147,0.1)')
      }
      onMouseLeave={e =>
        (e.currentTarget.style.backgroundColor = 'rgba(112,115,147,0.06)')
      }
      aria-label="Notifications"
    >
      <Icon
        icon={faBell}
        size="default"
        style={{color: 'var(--ds-neutral-base-500)'}}
      />
      {hasUpdates && (
        <span
          className="absolute rounded-full"
          style={{
            top: 2,
            right: 6,
            height: 8,
            width: 8,
            backgroundColor: 'var(--ds-red-magic-600)',
          }}
        />
      )}
    </button>
  )
}

interface FilterChipProps {
  icon: IconDefinition
  label: string
  active?: boolean
}

function FilterChip({icon, label, active = false}: FilterChipProps) {
  return (
    <button
      className="flex items-center gap-1 rounded-sm transition-colors"
      style={{
        height: 24,
        padding: '2px 6px',
        backgroundColor: active ? 'rgba(77,104,235,0.12)' : 'rgba(112,115,147,0.1)',
      }}
      onMouseEnter={e =>
        (e.currentTarget.style.backgroundColor = active
          ? 'rgba(77,104,235,0.18)'
          : 'rgba(112,115,147,0.16)')
      }
      onMouseLeave={e =>
        (e.currentTarget.style.backgroundColor = active
          ? 'rgba(77,104,235,0.12)'
          : 'rgba(112,115,147,0.1)')
      }
    >
      <Icon
        icon={icon}
        size="small"
        style={{
          color: active ? 'var(--ds-blue-magic-600)' : 'var(--ds-neutral-base-500)',
        }}
      />
      <span
        style={{
          fontFamily: 'var(--ds-font-family-text)',
          fontSize: 12,
          lineHeight: '20px',
          letterSpacing: '0.2px',
          color: active ? 'var(--ds-blue-magic-600)' : 'var(--ds-neutral-base-700)',
        }}
      >
        {label}
      </span>
    </button>
  )
}

interface ResultItemProps {
  icon: IconDefinition
  text: string
  rightText?: string
  isActive?: boolean
  onClick?: () => void
  onMouseEnter?: () => void
}

function ResultItem({
  icon,
  text,
  rightText,
  isActive = false,
  onClick,
  onMouseEnter,
}: ResultItemProps) {
  return (
    <div className="flex w-full items-center justify-center px-2">
      <button
        type="button"
        onMouseDown={e => e.preventDefault()}
        onMouseEnter={onMouseEnter}
        onClick={onClick}
        className="flex w-full items-center justify-between rounded-md transition-colors"
        style={{
          padding: '8px 8px 8px 4px',
          backgroundColor: isActive ? 'rgba(112,115,147,0.06)' : 'transparent',
        }}
        aria-selected={isActive}
      >
        <div className="flex items-start gap-1">
          <Icon
            icon={icon}
            size="default"
            style={{color: 'var(--ds-neutral-base-500)'}}
          />
          <span
            style={{
              fontFamily: 'var(--ds-font-family-text)',
              fontSize: 15,
              lineHeight: '24px',
              color: 'var(--ds-neutral-base-700)',
            }}
          >
            {text}
          </span>
        </div>
        {rightText ? (
          <span
            style={{
              fontFamily: 'var(--ds-font-family-text)',
              fontSize: 12,
              lineHeight: '20px',
              letterSpacing: '0.2px',
              color: 'var(--ds-neutral-base-500)',
            }}
          >
            {rightText}
          </span>
        ) : null}
      </button>
    </div>
  )
}

const DS_ROUTE_PREFIXES = [
  '/components',
  '/typography',
  '/colors',
  '/border-radius',
  '/icons',
  '/designer-guide',
]

function UserMenu({
  fullName,
  email,
  role,
}: {
  fullName: string
  email: string | undefined
  role: string | undefined
}) {
  const userMenuStore = useMenuStore({placement: 'bottom-end'})

  return (
    <>
      <MenuButton
        store={userMenuStore}
        className="flex items-start rounded-sm"
        style={{backgroundColor: 'transparent'}}
      >
        <DSAvatar name={fullName} size="large" />
      </MenuButton>
      <Menu
        store={userMenuStore}
        className="ds-dropdown-content user-menu-dropdown"
        portal
        gutter={4}
        style={{width: 224}}
      >
        <div className="user-menu-header">
          {role && <DSBadge badgeType="user-role" label={role} />}
          <DSText size="body-default-demi">{fullName}</DSText>
          <DSText size="tiny" color="text-secondary">
            {email}
          </DSText>
        </div>
        <MenuSeparator className="ds-dropdown-separator" />
        <MenuItem className="ds-dropdown-item">Profile</MenuItem>
        <MenuItem className="ds-dropdown-item">Notifications</MenuItem>
        <MenuItem className="ds-dropdown-item">Security</MenuItem>
        <MenuItem className="ds-dropdown-item user-menu-item-with-icon">
          Privacy
          <Icon
            icon={faArrowUpRightFromSquare}
            size="small"
            style={{
              color: 'var(--ds-icon-secondary)',
              marginLeft: 'auto',
            }}
          />
        </MenuItem>
        <MenuItem className="ds-dropdown-item user-menu-item-with-icon">
          Perks
          <Icon
            icon={faArrowUpRightFromSquare}
            size="small"
            style={{
              color: 'var(--ds-icon-secondary)',
              marginLeft: 'auto',
            }}
          />
        </MenuItem>
        <MenuSeparator className="ds-dropdown-separator" />
        <ThemeMenuItem onSelect={userMenuStore.hide} />
        <MenuSeparator className="ds-dropdown-separator" />
        <MenuItem className="ds-dropdown-item">Log out</MenuItem>
      </Menu>
    </>
  )
}

export function TopNav() {
  const {user, fullName} = useUser()
  const {open} = useFlow()
  const navigate = useNavigate()
  const location = useLocation()
  const isOnDSPage = DS_ROUTE_PREFIXES.some(p => location.pathname.startsWith(p))
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeResultIndex, setActiveResultIndex] = useState(0)
  const searchContainerRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const deferredQuery = useDeferredValue(searchQuery)

  type SearchItem = {
    id: string
    group: 'Pages' | 'Actions' | 'Design System'
    icon: IconDefinition
    title: string
    keywords: string[]
    jumpLabel?: string
    category?: 'core' | 'ui'
    onSelect: () => void
  }

  const searchItems = useMemo<SearchItem[]>(() => {
    const closeAndNavigate = (path: string) => {
      navigate(path)
      closeSearch()
    }

    const pages: SearchItem[] = [
      {
        id: 'page:home',
        group: 'Pages',
        icon: faList,
        title: 'Home',
        jumpLabel: 'home',
        keywords: ['dashboard'],
        onSelect: () => closeAndNavigate('/home'),
      },
      {
        id: 'page:tasks',
        group: 'Pages',
        icon: faList,
        title: 'Tasks',
        jumpLabel: 'tasks',
        keywords: ['todo', 'to do', 'inbox'],
        onSelect: () => closeAndNavigate('/tasks'),
      },
      {
        id: 'page:transactions',
        group: 'Pages',
        icon: faList,
        title: 'Transactions',
        jumpLabel: 'transactions',
        keywords: ['activity', 'history'],
        onSelect: () => closeAndNavigate('/transactions'),
      },
      {
        id: 'page:insights',
        group: 'Pages',
        icon: faList,
        title: 'Insights',
        jumpLabel: 'insights',
        keywords: ['analytics', 'charts', 'cash flow', 'beta'],
        onSelect: () => closeAndNavigate('/transactions/insights'),
      },
      {
        id: 'page:payments',
        group: 'Pages',
        icon: faList,
        title: 'Payments',
        jumpLabel: 'payments',
        keywords: ['send', 'money', 'transfer'],
        onSelect: () => closeAndNavigate('/payments'),
      },
      {
        id: 'page:recipients',
        group: 'Pages',
        icon: faList,
        title: 'Recipients',
        jumpLabel: 'recipients',
        keywords: ['payee', 'contacts', 'vendors'],
        onSelect: () => closeAndNavigate('/payments/recipients'),
      },
      {
        id: 'page:taxes',
        group: 'Pages',
        icon: faList,
        title: 'Taxes',
        jumpLabel: 'taxes',
        keywords: ['tax', 'filing', '1099', 'irs'],
        onSelect: () => closeAndNavigate('/payments/taxes'),
      },
      {
        id: 'page:wire-drawdowns',
        group: 'Pages',
        icon: faList,
        title: 'Wire Drawdowns',
        jumpLabel: 'wiredrawdowns',
        keywords: ['wire', 'drawdown'],
        onSelect: () => closeAndNavigate('/payments/wire-drawdowns'),
      },
      {
        id: 'page:ach-authorizations',
        group: 'Pages',
        icon: faList,
        title: 'ACH Authorizations',
        jumpLabel: 'ach',
        keywords: ['ach', 'authorization', 'debit'],
        onSelect: () => closeAndNavigate('/payments/ach-authorizations'),
      },
      {
        id: 'page:cards',
        group: 'Pages',
        icon: faList,
        title: 'Cards',
        jumpLabel: 'cards',
        keywords: ['credit', 'debit', 'card'],
        onSelect: () => closeAndNavigate('/cards'),
      },
      {
        id: 'page:capital',
        group: 'Pages',
        icon: faList,
        title: 'Capital',
        jumpLabel: 'capital',
        keywords: ['funding', 'loan', 'credit line'],
        onSelect: () => closeAndNavigate('/capital'),
      },
      {
        id: 'page:bill-pay',
        group: 'Pages',
        icon: faList,
        title: 'Bill Pay',
        jumpLabel: 'billpay',
        keywords: ['bills', 'pay', 'invoices', 'workflow'],
        onSelect: () => closeAndNavigate('/workflows/bill-pay'),
      },
      {
        id: 'page:customers',
        group: 'Pages',
        icon: faList,
        title: 'Customers',
        jumpLabel: 'customers',
        keywords: ['invoicing', 'clients'],
        onSelect: () => closeAndNavigate('/workflows/invoicing/customers'),
      },
      {
        id: 'page:catalog',
        group: 'Pages',
        icon: faList,
        title: 'Catalog',
        jumpLabel: 'catalog',
        keywords: ['invoicing', 'products', 'items'],
        onSelect: () => closeAndNavigate('/workflows/invoicing/catalog'),
      },
      {
        id: 'page:reimbursements',
        group: 'Pages',
        icon: faList,
        title: 'Reimbursements',
        jumpLabel: 'reimbursements',
        keywords: ['reimburse', 'expense', 'refund'],
        onSelect: () => closeAndNavigate('/workflows/reimbursements'),
      },
      {
        id: 'page:books',
        group: 'Pages',
        icon: faList,
        title: 'Books',
        jumpLabel: 'books',
        keywords: ['bookkeeping', 'ledger', 'journal'],
        onSelect: () => closeAndNavigate('/workflows/books'),
      },
      {
        id: 'page:accounting',
        group: 'Pages',
        icon: faList,
        title: 'Accounting',
        jumpLabel: 'accounting',
        keywords: ['finance', 'gl', 'general ledger'],
        onSelect: () => closeAndNavigate('/workflows/accounting'),
      },
      {
        id: 'page:ds',
        group: 'Pages',
        icon: faList,
        title: 'Design System',
        jumpLabel: 'ds',
        keywords: ['design system', 'components', 'ui'],
        onSelect: () => closeAndNavigate('/components'),
      },
      {
        id: 'page:typography',
        group: 'Pages',
        icon: faList,
        title: 'Typography',
        jumpLabel: 'typography',
        keywords: ['fonts', 'type', 'text'],
        onSelect: () => closeAndNavigate('/typography'),
      },
      {
        id: 'page:colors',
        group: 'Pages',
        icon: faList,
        title: 'Colors',
        jumpLabel: 'colors',
        keywords: ['palette', 'theme'],
        onSelect: () => closeAndNavigate('/colors'),
      },
      {
        id: 'page:border-radius',
        group: 'Pages',
        icon: faList,
        title: 'Border Radius',
        jumpLabel: 'radius',
        keywords: ['rounding', 'border radius', 'corners'],
        onSelect: () => closeAndNavigate('/border-radius'),
      },
      {
        id: 'page:components-list',
        group: 'Pages',
        icon: faList,
        title: 'Components (List)',
        jumpLabel: 'componentslist',
        keywords: ['gallery', 'list', 'all components'],
        onSelect: () => closeAndNavigate('/components/list'),
      },
    ]

    const actions: SearchItem[] = [
      {
        id: 'action:send-money',
        group: 'Actions',
        icon: faList,
        title: 'Send money',
        keywords: ['send', 'payment', 'transfer'],
        onSelect: () => {
          closeSearch()
          open('send-money')
        },
      },
      {
        id: 'action:add-recipient',
        group: 'Actions',
        icon: faList,
        title: 'Add new recipient',
        keywords: ['recipient', 'payee', 'contact'],
        onSelect: () => closeSearch(),
      },
    ]

    const dsComponents: SearchItem[] = componentRegistry.map(comp => ({
      id: `ds:${getComponentId(comp.name)}`,
      group: 'Design System',
      icon: faPalette,
      title: comp.name,
      keywords: [
        comp.description,
        comp.category,
        ...comp.name.split(/(?=[A-Z])/).filter(Boolean),
      ].filter(Boolean) as string[],
      jumpLabel: `ds/${getComponentId(comp.name)}`,
      category: comp.category,
      onSelect: () => closeAndNavigate(`/components/${getComponentId(comp.name)}`),
    }))

    return [...pages, ...actions, ...dsComponents]
  }, [navigate, open])

  const visibleResults = useMemo(() => {
    const normalizeSearchToken = (s: string) =>
      s.toLowerCase().replace(/[^a-z0-9]/g, '')

    function fuzzyScore(needleRaw: string, haystackRaw: string) {
      const needle = normalizeSearchToken(needleRaw)
      const hay = normalizeSearchToken(haystackRaw)
      if (!needle) return 0
      if (!hay) return 0
      if (needle.length > hay.length) return 0

      if (hay === needle) return 10000
      if (hay.startsWith(needle)) return 9000 - Math.min(hay.length, 100)

      let score = 0
      let lastMatch = -1
      let consecutive = 0
      for (let i = 0, j = 0; i < needle.length; i++) {
        const ch = needle[i]!
        let found = -1
        while (j < hay.length) {
          if (hay[j] === ch) {
            found = j
            break
          }
          j++
        }
        if (found === -1) return 0

        if (found === lastMatch + 1) {
          consecutive++
          score += 40 + consecutive * 10
        } else {
          consecutive = 0
          score += 20
        }

        score += Math.max(0, 15 - found)

        lastMatch = found
        j = found + 1
      }

      return 1000 + score
    }

    const raw = deferredQuery.trim()
    const isDSMode = raw.startsWith('/ds')
    const needle = isDSMode
      ? raw.replace(/^\/ds\s*/, '').trim()
      : raw.replace(/^\/+/, '').trim()
    const isJump = !isDSMode && raw.startsWith('/')

    if (isDSMode) {
      const dsPool = searchItems.filter(i => i.group === 'Design System')
      if (!needle) {
        return {
          isJump: false,
          isDSMode: true,
          needle: '',
          results: dsPool.slice(0, 12),
        }
      }
      const scored = dsPool
        .map(item => {
          const fields = [
            item.title,
            ...(item.jumpLabel ? [item.jumpLabel] : []),
            ...item.keywords,
          ]
          let best = 0
          for (const f of fields) best = Math.max(best, fuzzyScore(needle, f))
          return {item, score: best}
        })
        .filter(x => x.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 12)
        .map(x => x.item)
      return {isJump: false, isDSMode: true, needle, results: scored}
    }

    if (!needle) {
      const suggested = searchItems.filter(i => i.group === 'Pages').slice(0, 6)
      return {isJump, isDSMode: false, needle, results: suggested}
    }

    const pool = isJump ? searchItems.filter(i => i.group === 'Pages') : searchItems

    const scored = pool
      .map(item => {
        const fields = [
          item.title,
          ...(item.jumpLabel ? [item.jumpLabel] : []),
          ...item.keywords,
        ]
        let best = 0
        for (const f of fields) best = Math.max(best, fuzzyScore(needle, f))
        return {item, score: best}
      })
      .filter(x => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 12)
      .map(x => x.item)

    return {isJump, isDSMode: false, needle, results: scored}
  }, [deferredQuery, searchItems])

  function closeSearch() {
    setIsSearchOpen(false)
    setSearchQuery('')
    setActiveResultIndex(0)
  }

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target as Node)
      ) {
        setIsSearchOpen(false)
        setSearchQuery('')
        setActiveResultIndex(0)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setIsSearchOpen(open => {
          if (open) {
            setSearchQuery('')
            setActiveResultIndex(0)
            return false
          }
          setSearchQuery(isOnDSPage ? '/ds ' : '')
          return true
        })
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOnDSPage])

  useEffect(() => {
    if (isSearchOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isSearchOpen])

  return (
    <header
      className="flex w-full items-center justify-between bg-white px-6"
      style={{
        height: 64,
        borderBottom: '1px solid rgba(112,115,147,0.1)',
        position: 'sticky',
        top: 0,
        zIndex: 40,
      }}
    >
      <div className="flex flex-1 items-center justify-between min-h-px min-w-0">
        {/* Omnisearch Bar */}
        <div
          className="relative flex-1 min-w-0"
          ref={searchContainerRef}
          style={{height: 40}}
        >
          {/* Search Trigger (shown when closed) */}
          {!isSearchOpen && (
            <button
              className="relative flex items-center justify-between rounded-md transition-colors"
              style={{
                height: 40,
                width: '100%',
                maxWidth: 620,
                border: '1px solid rgba(112,115,147,0.16)',
                backgroundColor: 'var(--ds-neutral-base-050)',
                padding: '0 16px',
              }}
              aria-label="Search or jump to"
              onClick={() => {
                setIsSearchOpen(true)
                setSearchQuery(isOnDSPage ? '/ds ' : '')
              }}
            >
              <div className="flex items-center gap-3" style={{height: 32}}>
                <Icon
                  icon={faMagnifyingGlass}
                  size="default"
                  style={{color: 'var(--ds-neutral-base-400)'}}
                />
                <span
                  style={{
                    fontFamily: 'var(--ds-font-family-text)',
                    fontSize: 15,
                    lineHeight: '24px',
                    color: 'var(--ds-neutral-base-400)',
                  }}
                >
                  Search or jump to
                </span>
              </div>
              <div className="flex items-center gap-1">
                <KeyboardKey>⌘</KeyboardKey>
                <KeyboardKey>K</KeyboardKey>
              </div>
            </button>
          )}

          {/* Search Dropdown (shown when open) */}
          {isSearchOpen && (
            <div
              className="absolute top-0 left-0 z-50 overflow-hidden rounded-md bg-white"
              style={{
                width: 700,
                boxShadow:
                  '0px 8px 12px 0px rgba(4,4,52,0.03), 0px 14px 20px 0px rgba(4,4,52,0.03)',
              }}
            >
              {/* Search Input */}
              <div
                className="relative flex items-center justify-between bg-white rounded-t-md"
                style={{
                  border: '1px solid rgba(112,115,147,0.1)',
                  padding: '4px 16px',
                }}
              >
                <div className="flex flex-1 items-center gap-3" style={{height: 32}}>
                  <Icon
                    icon={faMagnifyingGlass}
                    size="default"
                    style={{color: 'var(--ds-neutral-base-500)'}}
                  />
                  <input
                    ref={inputRef}
                    type="text"
                    value={searchQuery}
                    onChange={e => {
                      setSearchQuery(e.target.value)
                      setActiveResultIndex(0)
                    }}
                    placeholder="Search or jump to"
                    className="flex-1 bg-transparent outline-none"
                    style={{
                      fontFamily: 'var(--ds-font-family-text)',
                      fontSize: 15,
                      lineHeight: '24px',
                      color: 'var(--ds-neutral-base-700)',
                      border: 'none',
                    }}
                    onKeyDown={e => {
                      if (e.key === 'Escape') {
                        e.preventDefault()
                        closeSearch()
                        return
                      }

                      if (e.key === 'ArrowDown') {
                        if (visibleResults.results.length > 0) {
                          e.preventDefault()
                          setActiveResultIndex(
                            i => (i + 1) % visibleResults.results.length,
                          )
                        }
                        return
                      }

                      if (e.key === 'ArrowUp') {
                        if (visibleResults.results.length > 0) {
                          e.preventDefault()
                          setActiveResultIndex(
                            i =>
                              (i - 1 + visibleResults.results.length) %
                              visibleResults.results.length,
                          )
                        }
                        return
                      }

                      if (e.key === 'Enter') {
                        if (visibleResults.results.length > 0) {
                          e.preventDefault()
                          const selected =
                            visibleResults.results[
                              Math.min(
                                activeResultIndex,
                                visibleResults.results.length - 1,
                              )
                            ]
                          selected?.onSelect()
                        }
                      }
                    }}
                  />
                </div>
                <DSButton
                  variant={{
                    style: 'tertiary',
                    size: 'small',
                    icon: {icon: faXmark, side: 'center'},
                  }}
                  aria-label="Close search"
                  onClick={() => closeSearch()}
                >
                  Close search
                </DSButton>
                {/* Focus indicator line */}
                <div
                  className="absolute inset-x-0 bottom-0"
                  style={{height: 2, backgroundColor: '#4d68eb'}}
                />
              </div>

              {/* Filter Bar */}
              <div
                style={{
                  borderLeft: '1px solid rgba(112,115,147,0.1)',
                  borderRight: '1px solid rgba(112,115,147,0.1)',
                  borderBottom: '1px solid rgba(112,115,147,0.1)',
                  paddingBottom: 16,
                }}
              >
                <div className="px-4" style={{paddingBottom: 8, paddingTop: 12}}>
                  <span
                    style={{
                      fontFamily: 'var(--ds-font-family-text)',
                      fontSize: 13,
                      lineHeight: '20px',
                      letterSpacing: '0.1px',
                      color: 'var(--ds-neutral-base-500)',
                    }}
                  >
                    {visibleResults.isDSMode ? 'Design System' : 'Searching for'}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2 px-4">
                  {visibleResults.isDSMode ? (
                    <FilterChip icon={faPalette} label="Design System" active />
                  ) : (
                    <>
                      <FilterChip icon={faGlobe} label="Pages" />
                      <FilterChip icon={faList} label="Transactions" />
                      <FilterChip icon={faUniversity} label="Accounts" />
                      <FilterChip icon={faCreditCard} label="Cards" />
                      <FilterChip icon={faUser} label="Recipients" />
                      <FilterChip icon={faUserCircle} label="Team" />
                      <FilterChip icon={faFile} label="Statements" />
                    </>
                  )}
                </div>
              </div>

              {/* Results */}
              <div
                style={{
                  borderLeft: '1px solid rgba(112,115,147,0.1)',
                  borderRight: '1px solid rgba(112,115,147,0.1)',
                  paddingBottom: 8,
                }}
              >
                <div className="px-4" style={{paddingBottom: 8, paddingTop: 12}}>
                  <span
                    style={{
                      fontFamily: 'var(--ds-font-family-text)',
                      fontSize: 13,
                      lineHeight: '20px',
                      letterSpacing: '0.1px',
                      color: 'var(--ds-neutral-base-500)',
                    }}
                  >
                    {visibleResults.needle ? 'Results' : 'Suggested'}
                  </span>
                </div>

                {visibleResults.results.length > 0 ? (
                  visibleResults.results.map((item, idx) => (
                    <ResultItem
                      key={item.id}
                      icon={item.icon}
                      text={item.title}
                      rightText={
                        visibleResults.isDSMode && item.category
                          ? item.category
                          : visibleResults.isJump && item.jumpLabel
                            ? `/${item.jumpLabel}`
                            : undefined
                      }
                      isActive={idx === activeResultIndex}
                      onMouseEnter={() => setActiveResultIndex(idx)}
                      onClick={item.onSelect}
                    />
                  ))
                ) : (
                  <div
                    className="px-4"
                    style={{
                      paddingBottom: 12,
                      fontFamily: 'var(--ds-font-family-text)',
                      fontSize: 13,
                      lineHeight: '20px',
                      letterSpacing: '0.1px',
                      color: 'var(--ds-neutral-base-500)',
                    }}
                  >
                    No results found.
                  </div>
                )}
              </div>

              {/* Footer */}
              <div
                className="flex items-center justify-between rounded-b-md px-4"
                style={{
                  border: '1px solid rgba(112,115,147,0.1)',
                  padding: '8px 16px',
                }}
              >
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1">
                    <KeyboardKey>/ds</KeyboardKey>
                    <span
                      style={{
                        fontFamily: 'var(--ds-font-family-text)',
                        fontSize: 12,
                        lineHeight: '20px',
                        letterSpacing: '0.2px',
                        color: 'var(--ds-neutral-base-500)',
                      }}
                    >
                      DS Components
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <KeyboardKey>/</KeyboardKey>
                    <span
                      style={{
                        fontFamily: 'var(--ds-font-family-text)',
                        fontSize: 12,
                        lineHeight: '20px',
                        letterSpacing: '0.2px',
                        color: 'var(--ds-neutral-base-500)',
                      }}
                    >
                      Filter
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <KeyboardKey>↑</KeyboardKey>
                    <KeyboardKey>↓</KeyboardKey>
                    <span
                      style={{
                        fontFamily: 'var(--ds-font-family-text)',
                        fontSize: 12,
                        lineHeight: '20px',
                        letterSpacing: '0.2px',
                        color: 'var(--ds-neutral-base-500)',
                      }}
                    >
                      Navigate
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <KeyboardKey>↵</KeyboardKey>
                    <span
                      style={{
                        fontFamily: 'var(--ds-font-family-text)',
                        fontSize: 12,
                        lineHeight: '20px',
                        letterSpacing: '0.2px',
                        color: 'var(--ds-neutral-base-500)',
                      }}
                    >
                      Select
                    </span>
                  </div>
                </div>
                <div
                  className="flex items-center gap-1"
                  style={{
                    fontFamily: 'var(--ds-font-family-text)',
                    fontSize: 12,
                    lineHeight: '20px',
                    letterSpacing: '0.2px',
                  }}
                >
                  <span style={{color: 'var(--ds-neutral-base-500)'}}>
                    Not what you're looking for?
                  </span>
                  <span style={{color: 'var(--ds-neutral-base-500)'}}>Try the</span>
                  <a
                    href="#"
                    style={{
                      color: '#5266eb',
                      textDecoration: 'none',
                      background: 'none',
                    }}
                  >
                    Help Center
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Side Content */}
        <div className="flex items-center justify-end gap-6 self-stretch">
          {/* Move Money Button */}
          <DSDropdown
            placement="bottom-start"
            portal
            classNames={{
              wrapper: 'move-money-dropdown-wrapper',
              menuButton: 'move-money-trigger',
            }}
            menuButtonProps={{
              variant: {
                style: 'primary',
                size: 'large',
              },
              children: 'Move Money',
            }}
            dropdownMenuItems={[
              {
                uniqueId: 'send',
                label: 'Send',
                onClick: () => open('send-money'),
                icon: {icon: faPaperPlane, side: 'left'},
              },
              {
                uniqueId: 'request',
                label: 'Request',
                onClick: () => {},
                icon: {icon: faArrowLeftToLine, side: 'left'},
              },
              {
                uniqueId: 'transfer',
                label: 'Transfer',
                onClick: () => {},
                icon: {icon: faArrowsLeftRight, side: 'left'},
              },
              {
                uniqueId: 'deposit',
                label: 'Deposit',
                onClick: () => {},
                icon: {icon: faPlus, side: 'left'},
              },
            ]}
          />

          {/* Notifications and User Menu */}
          <div className="flex h-full items-center justify-center gap-4">
            {/* Notifications Button */}
            <UpdatesButton hasUpdates />

            {/* User Menu */}
            <UserMenu fullName={fullName} email={user?.email} role={user?.role} />
          </div>
        </div>
      </div>
    </header>
  )
}
