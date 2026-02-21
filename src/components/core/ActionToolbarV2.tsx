import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {DSAvatar} from '@/components/ui/ds-avatar'
import {DSButton} from '@/components/ui/ds-button'
import {DSCombobox, type ComboboxOption} from '@/components/ui/ds-combobox'
import {Icon} from '@/components/ui/icon'
import {useUI} from '@/context/UIContext'
import {useRecipients, useTransactions} from '@/hooks'
import {
  faArrowRightArrowLeft,
  faArrowUp,
  faArrowUpFromLine,
  faChartLine,
  faChevronDown,
  faChevronLeft,
  faChevronRight,
  faClock,
  faCreditCard,
  faDownLeftAndUpRightToCenter,
  faEllipsis,
  faEllipsisVertical,
  faFile,
  faList,
  faMagnifyingGlass,
  faMessage,
  faPlus,
  faSpinner,
  faUpRightAndDownLeftFromCenter,
  faUser,
  faXmark,
} from '@/icons'
import classnames from 'classnames'
import {useEffect, useMemo, useRef, useState} from 'react'
import {useLocation, useNavigate} from 'react-router-dom'

// Bulk action props interface
export interface BulkActionPropsV2 {
  /** Number of selected items */
  selectedCount: number
  /** Callback when dismiss button is clicked */
  onDismiss: () => void
  /** Category options for the combobox */
  categoryOptions?: ComboboxOption[]
  /** Current category value */
  categoryValue?: string
  /** Callback when category changes */
  onCategoryChange?: (value: string) => void
  /** Custom actions for overflow menu */
  overflowActions?: {
    label: string
    icon?: React.ReactNode
    onClick: () => void
  }[]
}

// Suggestion types
type SuggestionType = 'action' | 'page' | 'recipient' | 'card' | 'transaction'

interface Suggestion {
  icon: typeof faFile
  label: string
  type: SuggestionType
  path: string
  description?: string
  recipientId?: string
  cardId?: string
  transactionId?: string
  transactionDate?: string
}

// Card data for search (matches Cards.tsx)
interface CardData {
  id: string
  cardholder: string
  card: string
  nickname?: string
}

const CARDS_DATA: CardData[] = [
  {
    id: '1',
    cardholder: 'Sarah Chen',
    card: '•••• 4521',
    nickname: 'Office Supplies',
  },
  {id: '2', cardholder: 'Marcus Johnson', card: '•••• 8934', nickname: 'Ad Spend'},
  {
    id: '3',
    cardholder: 'Emily Rodriguez',
    card: '•••• 2156',
    nickname: 'Cloud Services',
  },
  {id: '4', cardholder: 'David Kim', card: '•••• 7743'},
  {
    id: '5',
    cardholder: 'Amanda Foster',
    card: '•••• 3367',
    nickname: 'Team Expenses',
  },
  {
    id: '6',
    cardholder: 'James Wilson',
    card: '•••• 9012',
    nickname: 'Travel & Entertainment',
  },
  {id: '7', cardholder: 'Lisa Park', card: '•••• 5589'},
  {
    id: '8',
    cardholder: 'Michael Torres',
    card: '•••• 1234',
    nickname: 'Software Licenses',
  },
]

// All available suggestions for the command palette search
const SUGGESTIONS: Suggestion[] = [
  // Quick actions (shown at top)
  {
    icon: faChartLine,
    label: 'How is my cashflow this quarter',
    type: 'action',
    path: '/home',
    description: 'Side Panel',
  },
  {
    icon: faCreditCard,
    label: 'Create a recurring payment',
    type: 'action',
    path: '/cards',
    description: 'Full Page',
  },
  {
    icon: faMessage,
    label: 'How does my current burn rate compare to last quarter?',
    type: 'action',
    path: '/home',
    description: 'Side Panel',
  },
  // Main navigation
  {icon: faFile, label: 'Home', type: 'page', path: '/home'},
  {icon: faFile, label: 'Transactions', type: 'page', path: '/transactions'},
  {
    icon: faFile,
    label: 'Insights',
    type: 'page',
    path: '/transactions/insights',
    description: 'Transactions',
  },
  {
    icon: faFile,
    label: 'GL Tagging',
    type: 'page',
    path: '/transactions/gl-tagging',
    description: 'Transactions',
  },
  {icon: faFile, label: 'Cards', type: 'page', path: '/cards'},
  {icon: faFile, label: 'Tasks', type: 'page', path: '/tasks'},
  // Payments section
  {icon: faFile, label: 'Recipients', type: 'page', path: '/payments/recipients'},
  {icon: faFile, label: 'Bill Pay', type: 'page', path: '/workflows/bill-pay'},
  // Accounts section
  {icon: faFile, label: 'Accounts', type: 'page', path: '/accounts'},
  {icon: faFile, label: 'Accounting', type: 'page', path: '/accounting'},
  // Individual accounts
  {
    icon: faFile,
    label: 'Treasury',
    type: 'page',
    path: '/accounts/treasury',
    description: 'Account',
  },
  {
    icon: faFile,
    label: 'Ops / Payroll',
    type: 'page',
    path: '/accounts/ops-payroll',
    description: 'Account',
  },
  {
    icon: faFile,
    label: 'AP',
    type: 'page',
    path: '/accounts/ap',
    description: 'Account',
  },
  {
    icon: faFile,
    label: 'AR',
    type: 'page',
    path: '/accounts/ar',
    description: 'Account',
  },
  {
    icon: faFile,
    label: 'Checking ••0297',
    type: 'page',
    path: '/accounts/checking-0297',
    description: 'Account',
  },
  {
    icon: faFile,
    label: 'Savings ••7658',
    type: 'page',
    path: '/accounts/savings-7658',
    description: 'Account',
  },
]

// Helper to format date for display
function formatRecipientDate(dateString?: string | null): string {
  if (!dateString) return ''
  const date = new Date(dateString)
  if (Number.isNaN(date.getTime())) return ''
  return date.toLocaleDateString('en-US', {month: 'short', day: 'numeric'})
}

// Helper to format amount for display
function formatTransactionAmount(amount: number): string {
  const isPositive = amount >= 0
  const absAmount = Math.abs(amount)
  const formatted = absAmount.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
  })
  return isPositive ? `+${formatted}` : `−${formatted.slice(1)}`
}

// Helper to check if search term matches amount
function matchesAmount(searchTerm: string, amount: number): boolean {
  // Clean up the search term - remove common currency symbols and formatting
  const cleanedSearch = searchTerm.replace(/[$,\s+−-]/g, '').toLowerCase()
  if (!cleanedSearch) return false

  // Convert amount to string for matching
  const absAmount = Math.abs(amount)
  const amountStr = absAmount.toFixed(2)
  const amountNoDecimals = Math.floor(absAmount).toString()

  // Match if the search term appears in the amount
  return (
    amountStr.includes(cleanedSearch) || amountNoDecimals.includes(cleanedSearch)
  )
}

// Get CTA config based on current page
function getMainCtaConfig(pathname: string): {
  label: string
  variant: 'primary' | 'secondary'
  showHoverMenu: boolean
  showPlusIcon: boolean
} {
  // Homepage keeps primary "Send" with hover menu
  if (pathname === '/' || pathname === '/home') {
    return {
      label: 'Send',
      variant: 'primary',
      showHoverMenu: true,
      showPlusIcon: false,
    }
  }

  // Other pages get secondary variant with page-specific labels
  if (pathname === '/transactions') {
    return {
      label: 'Send',
      variant: 'secondary',
      showHoverMenu: true,
      showPlusIcon: false,
    }
  }
  if (
    pathname === '/payments/recipients' ||
    pathname.startsWith('/payments/recipients/')
  ) {
    return {
      label: 'New recipient',
      variant: 'secondary',
      showHoverMenu: false,
      showPlusIcon: true,
    }
  }
  if (pathname.startsWith('/payments')) {
    return {
      label: 'Send',
      variant: 'secondary',
      showHoverMenu: true,
      showPlusIcon: false,
    }
  }
  if (pathname === '/cards' || pathname.startsWith('/cards/')) {
    return {
      label: 'Add card',
      variant: 'secondary',
      showHoverMenu: false,
      showPlusIcon: true,
    }
  }
  if (pathname === '/accounts' || pathname.startsWith('/accounts/')) {
    return {
      label: 'Deposit',
      variant: 'secondary',
      showHoverMenu: false,
      showPlusIcon: false,
    }
  }
  if (pathname === '/workflows/bill-pay') {
    return {
      label: 'New bill',
      variant: 'secondary',
      showHoverMenu: false,
      showPlusIcon: true,
    }
  }
  if (
    pathname === '/workflows/invoicing' ||
    pathname.startsWith('/workflows/invoicing/')
  ) {
    return {
      label: 'New invoice',
      variant: 'secondary',
      showHoverMenu: false,
      showPlusIcon: true,
    }
  }
  if (
    pathname === '/workflows/reimbursements' ||
    pathname.startsWith('/workflows/reimbursements/')
  ) {
    return {
      label: 'New reimbursement',
      variant: 'secondary',
      showHoverMenu: false,
      showPlusIcon: true,
    }
  }

  // Default fallback - secondary "Send" with hover menu (primary only on home)
  return {
    label: 'Send',
    variant: 'secondary',
    showHoverMenu: true,
    showPlusIcon: false,
  }
}

// Floating action toolbar component (V2 - with insight chat integration)
export interface ActionToolbarV2Props {
  /** Bulk action configuration - when provided, toolbar shows bulk actions */
  bulkActions?: BulkActionPropsV2
}

export function ActionToolbarV2({bulkActions}: ActionToolbarV2Props = {}) {
  const navigate = useNavigate()
  const location = useLocation()
  const {recipients} = useRecipients()
  const {transactions} = useTransactions()
  const {insightChatOpen, closeInsightChat} = useUI()
  const isCommandPage = location.pathname === '/command'
  const ctaConfig = getMainCtaConfig(location.pathname)
  const [inputValue, setInputValue] = useState('')
  const [isFocused, setIsFocused] = useState(false)
  const [isExiting, setIsExiting] = useState(false)
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [isSendHovered, setIsSendHovered] = useState(false)
  const [hoveredRecipientIndex, setHoveredRecipientIndex] = useState<number | null>(
    null,
  )
  const [panelType, setPanelType] = useState<
    'cashflow' | 'recurring' | 'burnrate' | null
  >(null)
  const [isPanelFullScreen, setIsPanelFullScreen] = useState(false)
  const [isPanelExiting, setIsPanelExiting] = useState(false)
  const [isInitialPanelOpen, setIsInitialPanelOpen] = useState(false)
  const [chatInput, setChatInput] = useState('')
  const [isBurnrateThinkingExpanded, setIsBurnrateThinkingExpanded] = useState(false)
  const [isBurnrateThinkingInProgress, setIsBurnrateThinkingInProgress] =
    useState(true)
  const [burnrateResponseWordIndex, setBurnrateResponseWordIndex] = useState(0)
  const [showBurnrateChart, setShowBurnrateChart] = useState(false)
  const [bulkOverflowOpen, setBulkOverflowOpen] = useState(false)
  const toolbarRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  // Determine if bulk actions are active
  const hasBulkActions = bulkActions && bulkActions.selectedCount > 0

  // Panel resize state
  const [panelWidth, setPanelWidth] = useState(400)
  const [isResizing, setIsResizing] = useState(false)
  const [isToggleAnimating, setIsToggleAnimating] = useState(false)
  const [actualSidebarWidth, setActualSidebarWidth] = useState(231)
  const resizeStartX = useRef(0)
  const resizeStartWidth = useRef(400)

  // Track window width for responsive behavior
  const [windowWidth, setWindowWidth] = useState(window.innerWidth)
  const LARGE_SCREEN_BREAKPOINT = 1440 // 14in MacBook Pro
  const isLargeScreen = windowWidth >= LARGE_SCREEN_BREAKPOINT

  // Get actual sidebar width from DOM and track window width
  useEffect(() => {
    const updateSidebarWidth = () => {
      const sidebar = document.querySelector('.ds-sidebar')
      if (sidebar) {
        const width = sidebar.getBoundingClientRect().width
        setActualSidebarWidth(width)
      }
    }

    const updateWindowWidth = () => {
      setWindowWidth(window.innerWidth)
    }

    updateSidebarWidth()
    updateWindowWidth()

    window.addEventListener('resize', updateSidebarWidth)
    window.addEventListener('resize', updateWindowWidth)

    return () => {
      window.removeEventListener('resize', updateSidebarWidth)
      window.removeEventListener('resize', updateWindowWidth)
    }
  }, [])

  // Filter suggestions based on input (includes pages, actions, recipients, cards, and transactions)
  const filteredSuggestions = useMemo(() => {
    if (!inputValue) return SUGGESTIONS
    const searchTerm = inputValue.toLowerCase()

    // Filter page/action suggestions
    const filteredPages = SUGGESTIONS.filter(
      s =>
        s.label.toLowerCase().includes(searchTerm) ||
        s.path.toLowerCase().includes(searchTerm) ||
        (s.description && s.description.toLowerCase().includes(searchTerm)),
    )

    // Filter recipients and convert to suggestion format
    const filteredRecipientSuggestions: Suggestion[] = recipients
      .filter(r => r.name.toLowerCase().includes(searchTerm))
      .map(r => ({
        icon: faUser,
        label: r.name,
        type: 'recipient' as const,
        path: `/payments/recipients?id=${r.id}`,
        description: 'Recipient',
        recipientId: r.id,
      }))

    // Filter cards by cardholder name, card number, or nickname
    const filteredCardSuggestions: Suggestion[] = CARDS_DATA.filter(
      c =>
        c.cardholder.toLowerCase().includes(searchTerm) ||
        c.card.toLowerCase().includes(searchTerm) ||
        (c.nickname && c.nickname.toLowerCase().includes(searchTerm)),
    ).map(c => ({
      icon: faCreditCard,
      label: c.nickname ? `${c.cardholder} · ${c.nickname}` : c.cardholder,
      type: 'card' as const,
      path: `/cards?id=${c.id}`,
      description: `Card ${c.card}`,
      cardId: c.id,
    }))

    // Filter transactions by merchant name (To/From) or amount
    const filteredTransactionSuggestions: Suggestion[] = transactions
      .filter(
        t =>
          t.merchant.toLowerCase().includes(searchTerm) ||
          matchesAmount(inputValue, t.amount),
      )
      .slice(0, 10) // Limit to 10 transactions to keep the list manageable
      .map(t => ({
        icon: faList,
        label: t.merchant,
        type: 'transaction' as const,
        path: `/transactions?id=${t.id}`,
        description: formatTransactionAmount(t.amount),
        transactionId: t.id,
        transactionDate: formatRecipientDate(t.date),
      }))

    return [
      ...filteredPages,
      ...filteredRecipientSuggestions,
      ...filteredCardSuggestions,
      ...filteredTransactionSuggestions,
    ]
  }, [inputValue, recipients, transactions])

  // Get recent recipients for send menu (sorted by lastPaid date)
  const recentRecipients = useMemo(() => {
    return [...recipients]
      .filter(r => r.lastPaid)
      .sort((a, b) => {
        const dateA = a.lastPaid ? new Date(a.lastPaid).getTime() : 0
        const dateB = b.lastPaid ? new Date(b.lastPaid).getTime() : 0
        return dateB - dateA // Most recent first
      })
      .slice(0, 6) // Show top 6 recent recipients
  }, [recipients])

  // Reset selected index when filtered results change
  useEffect(() => {
    setSelectedIndex(0)
  }, [filteredSuggestions.length])

  const handleUnfocus = () => {
    setIsFocused(false)
    if (inputRef.current) {
      inputRef.current.blur()
    }
  }

  // Close panel and reset toolbar to default state
  const handleClosePanel = () => {
    setIsPanelExiting(true)
    setTimeout(() => {
      setPanelType(null)
      setIsFocused(false)
      setInputValue('')
      setIsPanelFullScreen(false)
      setPanelWidth(400)
      setChatInput('')
      setIsPanelExiting(false)
      setIsInitialPanelOpen(false)
      if (inputRef.current) {
        inputRef.current.blur()
      }
    }, 300)
  }

  // Handle clicking outside to blur
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (toolbarRef.current && !toolbarRef.current.contains(event.target as Node)) {
        handleUnfocus()
      }
    }

    if (isFocused) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isFocused])

  // Handle Cmd+K keyboard shortcut to focus the toolbar
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const isK = e.key.toLowerCase() === 'k'
      if (!isK) return
      if (!(e.metaKey || e.ctrlKey)) return

      e.preventDefault()
      e.stopPropagation()

      // Close any open panels first
      setPanelType(null)
      // Focus the toolbar
      setIsFocused(true)
      setInputValue('')
      setSelectedIndex(0)
      // Focus the input after a brief delay to ensure DOM is ready
      setTimeout(() => {
        if (inputRef.current) {
          inputRef.current.focus()
        }
      }, 50)
    }

    // Use capture phase to ensure we get the event before other handlers
    window.addEventListener('keydown', handleKeyDown, true)
    return () => {
      window.removeEventListener('keydown', handleKeyDown, true)
    }
  }, [])

  // Handle Escape key to close panel (including insight chat)
  useEffect(() => {
    if (!panelType && !insightChatOpen) return

    const handleEscapeKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        if (insightChatOpen) {
          closeInsightChat()
        } else {
          handleClosePanel()
        }
      }
    }

    window.addEventListener('keydown', handleEscapeKey)
    return () => {
      window.removeEventListener('keydown', handleEscapeKey)
    }
  }, [panelType, insightChatOpen, closeInsightChat])

  useEffect(() => {
    if (panelType && isPanelFullScreen) {
      document.body.classList.add('ds-panel-open')
    } else {
      document.body.classList.remove('ds-panel-open')
    }

    // Add class for large screen panel mode (panel pushes content)
    if (panelType && isLargeScreen && !isPanelFullScreen) {
      document.body.classList.add('ds-panel-open-side')
      document.body.style.setProperty('--chat-panel-width', `${panelWidth}px`)
    } else {
      document.body.classList.remove('ds-panel-open-side')
      document.body.style.removeProperty('--chat-panel-width')
    }

    return () => {
      document.body.classList.remove('ds-panel-open')
      document.body.classList.remove('ds-panel-open-side')
      document.body.style.removeProperty('--chat-panel-width')
    }
  }, [panelType, isPanelFullScreen, isLargeScreen, panelWidth])

  // Handle burnrate thinking animation - show "Thinking." for 2 seconds then change to "Thought for 21 seconds"
  useEffect(() => {
    if (panelType === 'burnrate') {
      setIsBurnrateThinkingInProgress(true)
      setBurnrateResponseWordIndex(0)
      const timer = setTimeout(() => {
        setIsBurnrateThinkingInProgress(false)
      }, 2000)
      return () => clearTimeout(timer)
    }
  }, [panelType])

  // Burnrate AI response content
  const burnrateResponseContent = useMemo(
    () => ({
      intro:
        "I compared your burn rate across the last two complete quarters. Here's what I found:",
      bullets: [
        'In Q4 2025, your average monthly burn was $73,421, which is about 12% lower than in Q3 2025.',
        'That reduction has extended your runway — based on your current cash position, you now have 7.3 months of runway, compared to 6.4 months at the end of Q3.',
      ],
    }),
    [],
  )

  // Get all words for animation
  const burnrateAllWords = useMemo(() => {
    const introWords = burnrateResponseContent.intro.split(' ')
    const bullet1Words = burnrateResponseContent.bullets[0].split(' ')
    const bullet2Words = burnrateResponseContent.bullets[1].split(' ')
    return [
      ...introWords,
      '•BULLET1•',
      ...bullet1Words,
      '•BULLET2•',
      ...bullet2Words,
    ]
  }, [burnrateResponseContent])

  // Animate words after thinking completes
  useEffect(() => {
    if (panelType === 'burnrate' && !isBurnrateThinkingInProgress) {
      if (burnrateResponseWordIndex < burnrateAllWords.length) {
        const timer = setTimeout(() => {
          setBurnrateResponseWordIndex(prev => prev + 1)
        }, 30) // 30ms per word for fast typing effect
        return () => clearTimeout(timer)
      }
    }
  }, [
    panelType,
    isBurnrateThinkingInProgress,
    burnrateResponseWordIndex,
    burnrateAllWords.length,
  ])

  // Show chart after text animation completes
  useEffect(() => {
    if (
      panelType === 'burnrate' &&
      burnrateResponseWordIndex >= burnrateAllWords.length &&
      burnrateAllWords.length > 0
    ) {
      setShowBurnrateChart(true)
    }
  }, [panelType, burnrateResponseWordIndex, burnrateAllWords.length])

  // Reset chart state when panel opens
  useEffect(() => {
    if (panelType === 'burnrate') {
      setShowBurnrateChart(false)
    }
  }, [panelType])

  // Handle panel resize
  const handleResizeStart = (e: React.MouseEvent) => {
    e.preventDefault()
    setIsResizing(true)
    resizeStartX.current = e.clientX
    resizeStartWidth.current = panelWidth
    document.body.classList.add('ds-panel-resizing')
  }

  // Update panel width CSS variable during resize
  useEffect(() => {
    if (isResizing && isLargeScreen && !isPanelFullScreen) {
      document.body.style.setProperty('--chat-panel-width', `${panelWidth}px`)
    }
  }, [panelWidth, isResizing, isLargeScreen, isPanelFullScreen])

  // Handle screen size changes when panel is open
  // On large screens, exit fullscreen mode if active
  useEffect(() => {
    if (panelType && isLargeScreen && isPanelFullScreen) {
      // Optional: auto-exit fullscreen when screen becomes large
      // Uncomment if you want this behavior:
      // setIsPanelFullScreen(false);
      // setPanelWidth(400);
    }
  }, [isLargeScreen, panelType, isPanelFullScreen])

  useEffect(() => {
    if (!isResizing) return

    const handleMouseMove = (e: MouseEvent) => {
      const viewportWidth = window.innerWidth

      // Calculate new width based on drag (dragging left increases width)
      const deltaX = resizeStartX.current - e.clientX
      let newWidth = resizeStartWidth.current + deltaX

      // Clamp minimum width to 300px
      newWidth = Math.max(300, newWidth)

      // Calculate maximum width (full screen width)
      const maxWidth = viewportWidth - actualSidebarWidth

      // Cap at max width but don't snap to full screen during drag
      newWidth = Math.min(newWidth, maxWidth)

      // Keep it in panel mode during drag
      setIsPanelFullScreen(false)
      setPanelWidth(newWidth)
    }

    const handleMouseUp = () => {
      setIsResizing(false)
      document.body.classList.remove('ds-panel-resizing')

      // Check if we should snap to full screen on release
      const viewportWidth = window.innerWidth
      const fullScreenThreshold = viewportWidth * 0.6

      // If dragged close to full screen (within 60% threshold or at max width), snap to full screen
      if (panelWidth >= fullScreenThreshold) {
        setIsToggleAnimating(true)
        setIsPanelFullScreen(true)
        setTimeout(() => setIsToggleAnimating(false), 400)
      }
    }

    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseup', handleMouseUp)

    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseup', handleMouseUp)
      document.body.classList.remove('ds-panel-resizing')
    }
  }, [isResizing, panelWidth, actualSidebarWidth])

  const handleFocus = () => {
    setIsFocused(true)
  }

  const handleClose = () => {
    setIsExiting(true)
    setTimeout(() => {
      setIsFocused(false)
      setIsExiting(false)
      setInputValue('')
      if (inputRef.current) {
        inputRef.current.blur()
      }
    }, 125)
  }

  // Navigate to selected page
  const handleNavigate = (path: string) => {
    navigate(path)
    handleClose()
  }

  // Handle cash flow action - open panel instead of navigating
  const handleCashFlowAction = () => {
    setIsExiting(true)
    setTimeout(() => {
      setPanelType('cashflow')
      setIsInitialPanelOpen(true)
      setIsFocused(false)
      setIsExiting(false)
      setInputValue('')
      setChatInput('')
      if (inputRef.current) {
        inputRef.current.blur()
      }
      // Clear initial open state after animation completes
      setTimeout(() => setIsInitialPanelOpen(false), 350)
    }, 125)
  }

  const handleOpenRecurringPayment = () => {
    setIsExiting(true)
    setTimeout(() => {
      setPanelType('recurring')
      setIsInitialPanelOpen(true)
      setIsFocused(false)
      setIsExiting(false)
      setInputValue('')
      setChatInput('')
      if (inputRef.current) {
        inputRef.current.blur()
      }
      // Clear initial open state after animation completes
      setTimeout(() => setIsInitialPanelOpen(false), 350)
    }, 125)
  }

  const handleOpenBurnRate = () => {
    setIsExiting(true)
    setTimeout(() => {
      setPanelType('burnrate')
      setIsInitialPanelOpen(true)
      setIsFocused(false)
      setIsExiting(false)
      setInputValue('')
      setChatInput('')
      if (inputRef.current) {
        inputRef.current.blur()
      }
      // Clear initial open state after animation completes
      setTimeout(() => setIsInitialPanelOpen(false), 350)
    }, 125)
  }

  // Handle keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!isFocused || filteredSuggestions.length === 0) return

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault()
        setSelectedIndex(prev =>
          prev < filteredSuggestions.length - 1 ? prev + 1 : 0,
        )
        break
      case 'ArrowUp':
        e.preventDefault()
        setSelectedIndex(prev =>
          prev > 0 ? prev - 1 : filteredSuggestions.length - 1,
        )
        break
      case 'Enter':
        e.preventDefault()
        if (filteredSuggestions[selectedIndex]) {
          const suggestion = filteredSuggestions[selectedIndex]
          if (suggestion.label === 'How is my cashflow this quarter') {
            handleCashFlowAction()
            break
          }
          if (suggestion.label === 'Create a recurring payment') {
            handleOpenRecurringPayment()
            break
          }
          if (
            suggestion.label ===
            'How does my current burn rate compare to last quarter?'
          ) {
            handleOpenBurnRate()
            break
          }
          handleNavigate(suggestion.path)
        }
        break
      case 'Escape':
        e.preventDefault()
        if (panelType) {
          handleClosePanel()
        } else {
          handleUnfocus()
        }
        break
    }
  }

  // Panel title based on type
  const getPanelTitle = () => {
    if (insightChatOpen) {
      return 'Insight'
    }
    switch (panelType) {
      case 'cashflow':
        return 'Card Spend Insights'
      case 'recurring':
        return 'Set up Recurring payment'
      case 'burnrate':
        return 'Burn rate and runway'
      default:
        return ''
    }
  }
  const panelTitle = getPanelTitle()

  // Handle closing insight chat panel
  const handleCloseInsightChat = () => {
    setIsPanelExiting(true)
    setTimeout(() => {
      closeInsightChat()
      setIsPanelExiting(false)
      setChatInput('')
    }, 300)
  }

  // Determine if any panel should be shown
  const showPanel = panelType || insightChatOpen || isPanelExiting

  // Unified close handler for all panel types
  const handleClosePanelUnified = () => {
    if (insightChatOpen) {
      handleCloseInsightChat()
    } else {
      handleClosePanel()
    }
  }

  return (
    <>
      {showPanel && (
        <div
          className={classnames(
            'ds-chat-panel-overlay',
            // Large screen modes - use same class for both panel and fullscreen
            isLargeScreen && 'ds-chat-panel-as-sidebar',
            // Small screen overlay mode (not full screen)
            !isLargeScreen && !isPanelFullScreen && 'ds-chat-panel-overlay-panel',
            // Add initial-open only on first open for slide-in animation
            isInitialPanelOpen && 'initial-open',
            // States
            isToggleAnimating && 'toggle-animating',
            isResizing && 'resizing',
            isPanelExiting && 'exiting',
          )}
          style={{
            width: isPanelFullScreen
              ? `calc(100vw - ${actualSidebarWidth}px)`
              : panelWidth,
            right: isPanelFullScreen || isLargeScreen ? 0 : 16,
            left: 'auto',
          }}
        >
          {/* Resize Handle - only visible when not full screen */}
          {!isPanelFullScreen && (
            <div
              className={classnames(
                'ds-chat-panel-resize-handle',
                isResizing && 'active',
              )}
              onMouseDown={handleResizeStart}
            />
          )}
          <div
            className={classnames(
              'ds-chat-panel',
              !isPanelFullScreen && 'ds-chat-panel-side',
            )}
          >
            <div className="ds-chat-panel-header">
              <button
                className="ds-chat-panel-back-btn"
                onClick={handleClosePanelUnified}
              >
                <Icon
                  icon={faChevronLeft}
                  size="small"
                  style={{color: 'var(--ds-icon-secondary)'}}
                />
                <span
                  className="text-body-demi"
                  style={{color: 'var(--ds-text-default)'}}
                >
                  {panelTitle}
                </span>
              </button>
              <div className="flex items-center gap-2">
                <DSButton
                  variant="tertiary"
                  size="small"
                  iconOnly
                  aria-label="New conversation"
                >
                  <Icon
                    icon={faPlus}
                    size="small"
                    style={{color: 'var(--ds-icon-secondary)'}}
                  />
                </DSButton>
                <DSButton
                  variant="tertiary"
                  size="small"
                  iconOnly
                  aria-label={
                    isPanelFullScreen ? 'Minimize to panel' : 'Expand to full screen'
                  }
                  onClick={() => {
                    setIsToggleAnimating(true)
                    setIsPanelFullScreen(!isPanelFullScreen)
                    // When collapsing from full screen, reset to default width
                    if (isPanelFullScreen) {
                      setPanelWidth(400)
                    }
                    setTimeout(() => setIsToggleAnimating(false), 300)
                  }}
                >
                  <Icon
                    icon={
                      isPanelFullScreen
                        ? faDownLeftAndUpRightToCenter
                        : faUpRightAndDownLeftFromCenter
                    }
                    size="small"
                    style={{color: 'var(--ds-icon-secondary)'}}
                  />
                </DSButton>
                <DSButton
                  variant="tertiary"
                  size="small"
                  iconOnly
                  aria-label="Close panel"
                  onClick={handleClosePanelUnified}
                >
                  <Icon
                    icon={faXmark}
                    size="small"
                    style={{color: 'var(--ds-icon-secondary)'}}
                  />
                </DSButton>
              </div>
            </div>

            <div className="ds-chat-panel-container">
              <div className="ds-chat-panel-body">
                {/* Insight Chat Panel */}
                {insightChatOpen && (
                  <>
                    <div className="ds-chat-panel-message-bubble">
                      <span
                        className="text-body"
                        style={{color: 'var(--ds-text-default)'}}
                      >
                        Tell me more about this insight: {insightChatOpen.title}
                      </span>
                    </div>
                    <div className="ds-chat-panel-ai-response">
                      <div className="ds-chat-panel-copy">
                        <p
                          className="text-body-demi"
                          style={{
                            color: 'var(--ds-text-default)',
                            marginBottom: '8px',
                          }}
                        >
                          {insightChatOpen.title}
                        </p>
                        <p
                          className="text-body"
                          style={{color: 'var(--ds-text-default)'}}
                        >
                          {insightChatOpen.description}
                        </p>
                      </div>
                      <div
                        className="ds-chat-panel-typing-indicator"
                        style={{marginTop: '16px'}}
                      >
                        <div className="ds-chat-panel-typing-dot" />
                        <div className="ds-chat-panel-typing-dot" />
                        <div className="ds-chat-panel-typing-dot" />
                      </div>
                    </div>
                  </>
                )}
                {panelType === 'cashflow' && (
                  <>
                    <div className="ds-chat-panel-message-bubble">
                      <span
                        className="text-body"
                        style={{color: 'var(--ds-text-default)'}}
                      >
                        How is my cashflow this quarter?
                      </span>
                    </div>
                    <div className="ds-chat-panel-ai-response">
                      <div className="ds-chat-panel-typing-indicator">
                        <div className="ds-chat-panel-typing-dot" />
                        <div className="ds-chat-panel-typing-dot" />
                        <div className="ds-chat-panel-typing-dot" />
                      </div>
                    </div>
                  </>
                )}
                {panelType === 'recurring' && (
                  <>
                    <div className="ds-chat-panel-message-bubble">
                      <span
                        className="text-body"
                        style={{color: 'var(--ds-text-default)'}}
                      >
                        set up a recurring payment for my rent, end of month
                      </span>
                    </div>
                    <div className="ds-chat-panel-ai-response">
                      <div className="ds-chat-panel-copy">
                        <p
                          className="text-body"
                          style={{color: 'var(--ds-text-default)'}}
                        >
                          Scheduled payments are perfect for handling any regular
                          payments you make! Setting them up is easy: just go to Move
                          Money → Send, then toggle on "Repeat this payment" to pick
                          your frequency and end date. Your payments will process at
                          9am EST each time.
                        </p>
                        <p
                          className="text-body"
                          style={{color: 'var(--ds-text-default)'}}
                        >
                          For non-USD wires, keep in mind that exchange rates are
                          applied when the payment processes (not when you schedule
                          it), plus there's a 1% fee. You can view and manage all
                          your scheduled payments anytime from the Scheduled tab.
                        </p>
                        <p
                          className="text-body"
                          style={{color: 'var(--ds-text-default)'}}
                        >
                          I can help you initiate a schedule payment. "Confirm agent
                          help" "Gather relevant details"
                        </p>
                      </div>
                      <div className="ds-chat-panel-note">
                        <span
                          className="text-tiny"
                          style={{color: 'var(--ds-text-secondary)'}}
                        >
                          * Agent initiated to "Set up recurring payment"
                        </span>
                      </div>
                      <p
                        className="text-body"
                        style={{color: 'var(--ds-text-default)'}}
                      >
                        I can help you set up the payment, just let me know the
                        amount, recipient, and how often you'd like it to repeat, and
                        I can walk you through it.
                      </p>
                    </div>
                  </>
                )}
                {panelType === 'burnrate' && (
                  <>
                    {/* User message */}
                    <div className="ds-chat-panel-message-bubble">
                      <span
                        className="text-body"
                        style={{color: 'var(--ds-text-default)'}}
                      >
                        How does my burn rate from the last complete quarter compare
                        to the quarter before? How does that impact my runway?
                      </span>
                    </div>

                    {/* AI response */}
                    <div className="ds-chat-panel-ai-response">
                      {/* Toggleable thinking expandable */}
                      <div className="ds-chat-thinking-expandable">
                        <button
                          className="ds-chat-thinking-header"
                          onClick={() =>
                            !isBurnrateThinkingInProgress &&
                            setIsBurnrateThinkingExpanded(
                              !isBurnrateThinkingExpanded,
                            )
                          }
                          disabled={isBurnrateThinkingInProgress}
                        >
                          {isBurnrateThinkingInProgress ? (
                            <Icon
                              icon={faSpinner}
                              size="small"
                              className="ds-chat-thinking-spinner"
                              style={{color: 'var(--ds-icon-tertiary)'}}
                            />
                          ) : (
                            <Icon
                              icon={
                                isBurnrateThinkingExpanded
                                  ? faChevronDown
                                  : faChevronRight
                              }
                              size="small"
                              style={{color: 'var(--ds-icon-tertiary)'}}
                            />
                          )}
                          {isBurnrateThinkingInProgress ? (
                            <span className="text-label ds-chat-thinking-shimmer">
                              Thinking.
                            </span>
                          ) : (
                            <span
                              className="text-label"
                              style={{color: 'var(--ds-text-secondary)'}}
                            >
                              Thought for 21 seconds
                            </span>
                          )}
                        </button>

                        {/* Expandable content - thinking timeline */}
                        {isBurnrateThinkingExpanded && (
                          <div className="ds-chat-thinking-content">
                            <div className="ds-chat-thinking-timeline">
                              {/* Step 1 */}
                              <div className="ds-chat-thinking-step">
                                <div className="ds-chat-thinking-step-indicator">
                                  <div className="ds-chat-thinking-dot" />
                                  <div className="ds-chat-thinking-line" />
                                </div>
                                <div className="ds-chat-thinking-step-content">
                                  <span
                                    className="text-body-sm-demi"
                                    style={{color: 'var(--ds-text-default)'}}
                                  >
                                    Reading 133 transactions
                                  </span>
                                  <span
                                    className="text-body-sm"
                                    style={{color: 'var(--ds-text-secondary)'}}
                                  >
                                    I'm currently processing your request to search
                                    for transactions. Looking for transactions
                                    between July to December of 2025.
                                  </span>
                                </div>
                              </div>

                              {/* Step 2 */}
                              <div className="ds-chat-thinking-step">
                                <div className="ds-chat-thinking-step-indicator">
                                  <div className="ds-chat-thinking-dot" />
                                  <div className="ds-chat-thinking-line" />
                                </div>
                                <div className="ds-chat-thinking-step-content">
                                  <span
                                    className="text-body-sm-demi"
                                    style={{color: 'var(--ds-text-default)'}}
                                  >
                                    Analyzing transactions
                                  </span>
                                  <span
                                    className="text-body-sm"
                                    style={{color: 'var(--ds-text-secondary)'}}
                                  >
                                    I'm analyzing this set of transactions.
                                    Calculating burn rate for last two quarters.
                                  </span>
                                </div>
                              </div>

                              {/* Step 3 */}
                              <div className="ds-chat-thinking-step">
                                <div className="ds-chat-thinking-step-indicator">
                                  <div className="ds-chat-thinking-dot" />
                                </div>
                                <div className="ds-chat-thinking-step-content">
                                  <span
                                    className="text-body-sm-demi"
                                    style={{color: 'var(--ds-text-default)'}}
                                  >
                                    Graphing data
                                  </span>
                                  <span
                                    className="text-body-sm"
                                    style={{color: 'var(--ds-text-secondary)'}}
                                  >
                                    I'm currently working on visualizing your data.
                                    Generating bar graph.
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Animated AI response - typewriter effect */}
                      {!isBurnrateThinkingInProgress &&
                        burnrateResponseWordIndex > 0 && (
                          <div className="ds-chat-response-content">
                            <p
                              className="text-body"
                              style={{color: 'var(--ds-text-default)'}}
                            >
                              {burnrateAllWords
                                .slice(0, burnrateResponseWordIndex)
                                .map((word, index) => {
                                  if (word === '•BULLET1•' || word === '•BULLET2•')
                                    return null

                                  // Check if we're past the intro
                                  const bullet1Index =
                                    burnrateAllWords.indexOf('•BULLET1•')

                                  if (index < bullet1Index) {
                                    // Intro text
                                    return <span key={index}>{word} </span>
                                  }
                                  return null
                                })}
                            </p>

                            {burnrateResponseWordIndex >
                              burnrateAllWords.indexOf('•BULLET1•') + 1 && (
                              <ul className="ds-chat-bullet-list">
                                <li
                                  className="text-body"
                                  style={{color: 'var(--ds-text-default)'}}
                                >
                                  {burnrateAllWords
                                    .slice(
                                      burnrateAllWords.indexOf('•BULLET1•') + 1,
                                      Math.min(
                                        burnrateResponseWordIndex,
                                        burnrateAllWords.indexOf('•BULLET2•'),
                                      ),
                                    )
                                    .join(' ')}
                                </li>

                                {burnrateResponseWordIndex >
                                  burnrateAllWords.indexOf('•BULLET2•') + 1 && (
                                  <li
                                    className="text-body"
                                    style={{color: 'var(--ds-text-default)'}}
                                  >
                                    {burnrateAllWords
                                      .slice(
                                        burnrateAllWords.indexOf('•BULLET2•') + 1,
                                        burnrateResponseWordIndex,
                                      )
                                      .join(' ')}
                                  </li>
                                )}
                              </ul>
                            )}
                          </div>
                        )}

                      {/* Chart - shows after text animation completes */}
                      {showBurnrateChart && (
                        <div className="ds-chat-burnrate-chart">
                          {/* Legend */}
                          <div className="ds-chat-chart-legend">
                            <div className="ds-chat-chart-legend-item">
                              <div
                                className="ds-chat-chart-legend-line"
                                style={{
                                  backgroundColor: 'var(--ds-neutral-base-300)',
                                }}
                              />
                              <span
                                className="text-label"
                                style={{color: 'var(--ds-text-default)'}}
                              >
                                Q3 2025
                              </span>
                            </div>
                            <div className="ds-chat-chart-legend-item">
                              <div
                                className="ds-chat-chart-legend-line"
                                style={{
                                  background:
                                    'linear-gradient(90deg, #5266eb 21.875%, #d03275 78.125%)',
                                }}
                              />
                              <span
                                className="text-label"
                                style={{color: 'var(--ds-text-default)'}}
                              >
                                Q4 2025
                              </span>
                            </div>
                          </div>

                          {/* Chart area */}
                          <div className="ds-chat-chart-svg-container">
                            <svg
                              viewBox="0 0 400 240"
                              preserveAspectRatio="xMidYMid meet"
                              className="ds-chat-chart-svg"
                            >
                              {/* Y-axis labels */}
                              <text x="8" y="28" className="ds-chart-axis-label">
                                $10K
                              </text>
                              <text x="12" y="68" className="ds-chart-axis-label">
                                $5K
                              </text>
                              <text x="28" y="108" className="ds-chart-axis-label">
                                0
                              </text>
                              <text x="8" y="148" className="ds-chart-axis-label">
                                –$5K
                              </text>
                              <text x="4" y="188" className="ds-chart-axis-label">
                                –$10K
                              </text>

                              {/* Grid lines (dotted) */}
                              <line
                                x1="45"
                                y1="24"
                                x2="390"
                                y2="24"
                                stroke="var(--ds-neutral-base-200)"
                                strokeWidth="1"
                                strokeDasharray="2 4"
                              />
                              <line
                                x1="45"
                                y1="64"
                                x2="390"
                                y2="64"
                                stroke="var(--ds-neutral-base-200)"
                                strokeWidth="1"
                                strokeDasharray="2 4"
                              />
                              <line
                                x1="45"
                                y1="104"
                                x2="390"
                                y2="104"
                                stroke="var(--ds-neutral-base-400)"
                                strokeWidth="1"
                              />
                              <line
                                x1="45"
                                y1="144"
                                x2="390"
                                y2="144"
                                stroke="var(--ds-neutral-base-200)"
                                strokeWidth="1"
                                strokeDasharray="2 4"
                              />
                              <line
                                x1="45"
                                y1="184"
                                x2="390"
                                y2="184"
                                stroke="var(--ds-neutral-base-200)"
                                strokeWidth="1"
                                strokeDasharray="2 4"
                              />

                              {/* Q3 2025 line (gray) */}
                              <path
                                d="M60 60 L117 130 L174 85 L231 150 L288 125 L345 55"
                                fill="none"
                                stroke="var(--ds-neutral-base-300)"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />

                              {/* Q4 2025 line (gradient - using purple for simplicity) */}
                              <defs>
                                <linearGradient
                                  id="burnrateGradient"
                                  x1="0%"
                                  y1="0%"
                                  x2="100%"
                                  y2="0%"
                                >
                                  <stop offset="21.875%" stopColor="#5266eb" />
                                  <stop offset="78.125%" stopColor="#d03275" />
                                </linearGradient>
                              </defs>
                              <path
                                d="M60 45 L117 25 L174 70 L231 170 L288 130 L345 20"
                                fill="none"
                                stroke="url(#burnrateGradient)"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />

                              {/* X-axis labels */}
                              <text
                                x="60"
                                y="220"
                                className="ds-chart-axis-label"
                                textAnchor="middle"
                              >
                                Jul
                              </text>
                              <text
                                x="117"
                                y="220"
                                className="ds-chart-axis-label"
                                textAnchor="middle"
                              >
                                Aug
                              </text>
                              <text
                                x="174"
                                y="220"
                                className="ds-chart-axis-label"
                                textAnchor="middle"
                              >
                                Sep
                              </text>
                              <text
                                x="231"
                                y="220"
                                className="ds-chart-axis-label"
                                textAnchor="middle"
                              >
                                Oct
                              </text>
                              <text
                                x="288"
                                y="220"
                                className="ds-chart-axis-label"
                                textAnchor="middle"
                              >
                                Nov
                              </text>
                              <text
                                x="345"
                                y="220"
                                className="ds-chart-axis-label"
                                textAnchor="middle"
                              >
                                Dec
                              </text>
                            </svg>
                          </div>
                        </div>
                      )}
                    </div>
                  </>
                )}
              </div>

              <div className="ds-chat-panel-footer">
                <div className="ds-chat-composer">
                  <div className="ds-chat-composer-input">
                    <input
                      type="text"
                      className="ds-chat-composer-field"
                      placeholder="Ask anything"
                      value={chatInput}
                      onChange={e => setChatInput(e.target.value)}
                    />
                  </div>
                  <div className="ds-chat-composer-actions">
                    <DSButton
                      variant="tertiary"
                      size="large"
                      iconOnly
                      aria-label="Upload"
                    >
                      <Icon
                        icon={faArrowUpFromLine}
                        style={{color: 'var(--ds-icon-secondary)'}}
                      />
                    </DSButton>
                    <DSButton
                      variant="primary"
                      size="small"
                      iconOnly
                      aria-label="Send"
                      disabled={!chatInput.trim()}
                    >
                      <Icon
                        icon={faArrowUp}
                        size="small"
                        style={{color: 'var(--ds-icon-on-primary)'}}
                      />
                    </DSButton>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      <div
        className={classnames(
          'ds-action-container',
          isCommandPage && 'hidden-on-command',
        )}
      >
        {!panelType && (
          <div
            ref={toolbarRef}
            className={classnames(
              'ds-action-toolbar',
              isFocused && 'focused',
              isExiting && 'exiting',
              hasBulkActions && 'bulk-mode',
            )}
            style={{
              width: isFocused || isExiting ? 672 : hasBulkActions ? 'auto' : 484,
              minWidth: hasBulkActions && !isFocused ? 484 : undefined,
            }}
          >
            {/* Bulk Actions Mode */}
            {hasBulkActions && !isFocused && (
              <>
                {/* Search/Ask Button on the left */}
                <DSButton
                  variant="secondary"
                  size="large"
                  iconOnly
                  onClick={handleFocus}
                  aria-label="Search or ask anything"
                >
                  <Icon
                    icon={faMagnifyingGlass}
                    size="small"
                    style={{color: 'var(--ds-icon-secondary)'}}
                  />
                </DSButton>

                {/* Divider */}
                <div className="bulk-action-bar-divider" />

                {/* Selection count */}
                <div className="bulk-action-bar-content">
                  <span className="bulk-action-bar-count text-body">
                    <span>{bulkActions.selectedCount}</span>
                    <span> selected</span>
                  </span>
                </div>

                {/* GL Code Combobox */}
                {bulkActions.categoryOptions &&
                  bulkActions.categoryOptions.length > 0 && (
                    <div className="bulk-action-bar-combobox">
                      <DSCombobox
                        variant="default"
                        value={bulkActions.categoryValue}
                        options={bulkActions.categoryOptions}
                        onChange={bulkActions.onCategoryChange}
                        placeholder="Choose category"
                        triggerClassName="bulk-action-bar-combobox-trigger"
                      />
                    </div>
                  )}

                {/* Overflow menu button */}
                {bulkActions.overflowActions &&
                  bulkActions.overflowActions.length > 0 && (
                    <DropdownMenu
                      open={bulkOverflowOpen}
                      onOpenChange={setBulkOverflowOpen}
                    >
                      <DropdownMenuTrigger asChild>
                        <button
                          className={classnames(
                            'bulk-action-bar-overflow-btn',
                            bulkOverflowOpen && 'open',
                          )}
                          aria-label="More actions"
                        >
                          <Icon
                            icon={faEllipsisVertical}
                            size="small"
                            style={{
                              color: bulkOverflowOpen
                                ? 'var(--ds-icon-primary)'
                                : 'var(--ds-text-default)',
                            }}
                          />
                        </button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent
                        align="start"
                        side="top"
                        sideOffset={8}
                        className="bulk-action-bar-dropdown"
                      >
                        {bulkActions.overflowActions.map((action, index) => (
                          <DropdownMenuItem
                            key={index}
                            onClick={action.onClick}
                            className="bulk-action-bar-dropdown-item"
                          >
                            {action.icon && (
                              <span className="bulk-action-bar-dropdown-icon">
                                {action.icon}
                              </span>
                            )}
                            <span>{action.label}</span>
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  )}

                {/* Divider */}
                <div className="bulk-action-bar-divider" />

                {/* Dismiss button */}
                <DSButton
                  variant="secondary"
                  size="large"
                  iconOnly
                  onClick={bulkActions.onDismiss}
                  aria-label="Dismiss selection"
                >
                  <Icon
                    icon={faXmark}
                    size="small"
                    style={{color: 'var(--ds-text-default)'}}
                  />
                </DSButton>
              </>
            )}

            {/* Expanded Results Area - Only visible when focused */}
            {isFocused && (
              <div className="ds-action-results">
                {filteredSuggestions.length > 0 ? (
                  filteredSuggestions.map((suggestion, index) => (
                    <div
                      key={`${suggestion.type}-${suggestion.label}-${suggestion.recipientId || suggestion.cardId || suggestion.transactionId || ''}`}
                      className={classnames(
                        'ds-action-result-item',
                        index === selectedIndex && 'selected',
                        suggestion.type === 'action' && 'action-item',
                      )}
                      onMouseEnter={() => setSelectedIndex(index)}
                      onClick={() => {
                        if (suggestion.label === 'How is my cashflow this quarter') {
                          handleCashFlowAction()
                          return
                        }
                        if (suggestion.label === 'Create a recurring payment') {
                          handleOpenRecurringPayment()
                          return
                        }
                        if (
                          suggestion.label ===
                          'How does my current burn rate compare to last quarter?'
                        ) {
                          handleOpenBurnRate()
                          return
                        }
                        handleNavigate(suggestion.path)
                      }}
                    >
                      <div className="flex items-center gap-2">
                        {suggestion.type === 'recipient' ? (
                          <DSAvatar
                            type="trx"
                            name={suggestion.label}
                            size="small"
                          />
                        ) : (
                          <div className="ds-action-result-icon">
                            <Icon
                              icon={suggestion.icon}
                              size="small"
                              style={{
                                color:
                                  suggestion.type === 'action'
                                    ? 'var(--ds-purple-magic-600)'
                                    : 'var(--ds-icon-secondary)',
                              }}
                            />
                          </div>
                        )}
                        <span
                          className="text-body"
                          style={{color: 'var(--ds-text-default)'}}
                        >
                          {suggestion.label}
                        </span>
                        {suggestion.type === 'transaction' &&
                          suggestion.transactionDate && (
                            <span
                              className="text-label"
                              style={{color: 'var(--ds-text-tertiary)'}}
                            >
                              {suggestion.transactionDate}
                            </span>
                          )}
                      </div>
                      <span
                        className="text-label"
                        style={{
                          color:
                            suggestion.type === 'transaction' &&
                            suggestion.description?.startsWith('+')
                              ? 'var(--ds-green-magic-600)'
                              : 'var(--ds-text-tertiary)',
                        }}
                      >
                        {suggestion.type === 'transaction'
                          ? suggestion.description
                          : suggestion.description || suggestion.path}
                      </span>
                    </div>
                  ))
                ) : (
                  <div
                    className="flex items-center justify-center py-4"
                    style={{color: 'var(--ds-text-tertiary)'}}
                  >
                    <span className="text-body">No pages found</span>
                  </div>
                )}
              </div>
            )}

            {/* Composer Input - Hidden in bulk mode unless focused */}
            {(!hasBulkActions || isFocused) && (
              <div
                className={classnames('ds-action-composer', isFocused && 'focused')}
              >
                {/* Search Icon - Fades in when focused */}
                <div className="ds-action-search-icon">
                  <Icon
                    icon={faMagnifyingGlass}
                    size="small"
                    style={{color: 'var(--ds-icon-primary)'}}
                  />
                </div>

                <input
                  ref={inputRef}
                  type="text"
                  className="ds-action-composer-input"
                  placeholder="Ask anything..."
                  value={inputValue}
                  onChange={e => setInputValue(e.target.value)}
                  onFocus={handleFocus}
                  onKeyDown={handleKeyDown}
                />

                {/* Right side buttons when focused - Fade in */}
                <div className="ds-action-focused-buttons">
                  <DSButton variant="tertiary" size="small" iconOnly>
                    <Icon
                      icon={faClock}
                      size="small"
                      style={{color: 'var(--ds-icon-secondary)'}}
                    />
                  </DSButton>
                  <button className="ds-action-close-btn" onClick={handleClose}>
                    <Icon
                      icon={faXmark}
                      style={{color: 'var(--ds-icon-secondary)'}}
                    />
                  </button>
                </div>
              </div>
            )}

            {/* Action Buttons - Only visible when NOT focused and NOT in bulk mode */}
            {!isFocused && !hasBulkActions && (
              <div className="ds-action-buttons">
                {/* Main CTA Button - dynamically changes based on current page */}
                {ctaConfig.showHoverMenu ? (
                  <div
                    className="send-button-container"
                    onMouseEnter={() => setIsSendHovered(true)}
                    onMouseLeave={() => {
                      setIsSendHovered(false)
                      setHoveredRecipientIndex(null)
                    }}
                  >
                    {/* Hover Menu */}
                    {isSendHovered && (
                      <div className="send-hover-menu">
                        <div className="send-hover-menu-header">
                          <span
                            className="text-label"
                            style={{color: 'var(--ds-text-secondary)'}}
                          >
                            Recently paid recipients
                          </span>
                        </div>
                        {recentRecipients.length > 0 ? (
                          recentRecipients.map((recipient, index) => (
                            <div
                              key={recipient.id}
                              className={classnames(
                                'send-hover-menu-item',
                                hoveredRecipientIndex === index && 'hovered',
                              )}
                              onMouseEnter={() => setHoveredRecipientIndex(index)}
                              onMouseLeave={() => setHoveredRecipientIndex(null)}
                            >
                              <div className="flex items-center gap-2">
                                <DSAvatar
                                  type="trx"
                                  name={recipient.name}
                                  size="small"
                                />
                                <span
                                  className="text-body"
                                  style={{
                                    color:
                                      hoveredRecipientIndex === index
                                        ? 'var(--ds-text-emphasized)'
                                        : 'var(--ds-text-default)',
                                  }}
                                >
                                  {recipient.name}
                                </span>
                              </div>
                              <span
                                className="text-body"
                                style={{
                                  color:
                                    hoveredRecipientIndex === index
                                      ? 'var(--ds-text-link)'
                                      : 'var(--ds-text-default)',
                                }}
                              >
                                {hoveredRecipientIndex === index
                                  ? 'Pay'
                                  : formatRecipientDate(recipient.lastPaid)}
                              </span>
                            </div>
                          ))
                        ) : (
                          <div
                            className="send-hover-menu-empty"
                            style={{color: 'var(--ds-text-tertiary)'}}
                          >
                            <span className="text-body">No recipients found</span>
                          </div>
                        )}
                      </div>
                    )}

                    <DSButton variant={ctaConfig.variant} size="large">
                      {ctaConfig.label}
                    </DSButton>
                  </div>
                ) : (
                  <DSButton
                    variant={ctaConfig.variant}
                    size="large"
                    leadingIcon={
                      ctaConfig.showPlusIcon ? (
                        <Icon
                          icon={faPlus}
                          size="small"
                          style={{color: 'var(--ds-icon-secondary)'}}
                        />
                      ) : undefined
                    }
                  >
                    {ctaConfig.label}
                  </DSButton>
                )}

                {/* Transfer Button */}
                <DSButton variant="secondary" size="large" iconOnly>
                  <Icon
                    icon={faArrowRightArrowLeft}
                    size="small"
                    style={{color: 'var(--ds-icon-secondary)'}}
                  />
                </DSButton>

                {/* More Options Button */}
                <DSButton variant="secondary" size="large" iconOnly>
                  <Icon
                    icon={faEllipsis}
                    style={{color: 'var(--ds-icon-secondary)'}}
                  />
                </DSButton>
              </div>
            )}
          </div>
        )}
      </div>
    </>
  )
}
