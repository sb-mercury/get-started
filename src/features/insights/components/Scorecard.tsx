import {Icon} from '@/components/ui/icon'
import {useUI} from '@/context/UIContext'
import DSButton from '@/design-system/DSButton/DSButton'
import {faCopy, faMessage} from '@fortawesome/pro-regular-svg-icons'
import {
  faArrowDownRight,
  faArrowUpRight,
  faChevronDown,
  faEllipsisVertical,
  faSpinner,
  faThumbsDown,
  faThumbsUp,
} from '@fortawesome/pro-solid-svg-icons'
import React, {useCallback, useEffect, useRef, useState} from 'react'
import type {Insight} from '../types'

// Insight Feedback Menu Component
interface InsightFeedbackMenuProps {
  isOpen: boolean
  onClose: () => void
  anchorRef: React.RefObject<HTMLButtonElement>
  insightId: string
}

const InsightFeedbackMenu: React.FC<InsightFeedbackMenuProps> = ({
  isOpen,
  onClose,
  anchorRef,
  insightId,
}) => {
  const menuRef = useRef<HTMLDivElement>(null)
  const [hoveredButton, setHoveredButton] = useState<string | null>(null)

  // Close on click outside
  useEffect(() => {
    if (!isOpen) return

    const handleClickOutside = (event: MouseEvent) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target as Node) &&
        anchorRef.current &&
        !anchorRef.current.contains(event.target as Node)
      ) {
        onClose()
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [isOpen, onClose, anchorRef])

  // Close on escape
  useEffect(() => {
    if (!isOpen) return

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [isOpen, onClose])

  if (!isOpen) return null

  const handleThumbsUp = () => {
    console.log('Thumbs up for insight:', insightId)
    onClose()
  }

  const handleThumbsDown = () => {
    console.log('Thumbs down for insight:', insightId)
    onClose()
  }

  const handleCopy = () => {
    console.log('Copy insight:', insightId)
    onClose()
  }

  return (
    <div
      ref={menuRef}
      className="insight-feedback-menu"
      style={{
        position: 'absolute',
        top: 'calc(100% + 4px)',
        right: 0,
        display: 'flex',
        alignItems: 'flex-start',
        gap: '4px',
        padding: '8px',
        backgroundColor: 'white',
        borderRadius: '8px',
        boxShadow:
          '0px 14px 20px 0px rgba(4, 4, 52, 0.02), 0px 8px 12px 0px rgba(14, 14, 45, 0.08), 0px 0px 1px 0px rgba(175, 178, 206, 0.9), 0px 1px 4px 0px rgba(183, 187, 219, 0.14)',
        zIndex: 100,
      }}
    >
      <button
        type="button"
        onClick={handleThumbsUp}
        onMouseEnter={() => setHoveredButton('thumbsUp')}
        onMouseLeave={() => setHoveredButton(null)}
        style={{
          width: '24px',
          height: '24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          border: 'none',
          background:
            hoveredButton === 'thumbsUp'
              ? 'var(--ds-background-default-hovered)'
              : 'transparent',
          borderRadius: '4px',
          cursor: 'pointer',
          padding: 0,
        }}
        aria-label="Helpful"
      >
        <Icon
          icon={faThumbsUp}
          size="small"
          style={{color: 'var(--ds-icon-secondary)'}}
        />
      </button>
      <button
        type="button"
        onClick={handleThumbsDown}
        onMouseEnter={() => setHoveredButton('thumbsDown')}
        onMouseLeave={() => setHoveredButton(null)}
        style={{
          width: '24px',
          height: '24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          border: 'none',
          background:
            hoveredButton === 'thumbsDown'
              ? 'var(--ds-background-default-hovered)'
              : 'transparent',
          borderRadius: '4px',
          cursor: 'pointer',
          padding: 0,
        }}
        aria-label="Not helpful"
      >
        <Icon
          icon={faThumbsDown}
          size="small"
          style={{
            color:
              hoveredButton === 'thumbsDown'
                ? 'var(--ds-icon-error)'
                : 'var(--ds-icon-secondary)',
          }}
        />
      </button>
      <button
        type="button"
        onClick={handleCopy}
        onMouseEnter={() => setHoveredButton('copy')}
        onMouseLeave={() => setHoveredButton(null)}
        style={{
          width: '24px',
          height: '24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          border: 'none',
          background:
            hoveredButton === 'copy'
              ? 'var(--ds-background-default-hovered)'
              : 'transparent',
          borderRadius: '4px',
          cursor: 'pointer',
          padding: 0,
        }}
        aria-label="Copy"
      >
        <Icon
          icon={faCopy}
          size="small"
          style={{color: 'var(--ds-icon-secondary)'}}
        />
      </button>
    </div>
  )
}

export interface ScorecardProps {
  netCashflow: string
  moneyIn: string
  moneyOut: string
  insights: Insight[]
  isLoading?: boolean
}

const Scorecard: React.FC<ScorecardProps> = ({
  netCashflow,
  moneyIn,
  moneyOut,
  insights,
  isLoading = false,
}) => {
  const {openInsightChat} = useUI()

  // Track which insights have been revealed (for staggered animation)
  const [revealedInsights, setRevealedInsights] = useState<Set<string>>(new Set())
  const [showContent, setShowContent] = useState(!isLoading)
  const [showLoadingState, setShowLoadingState] = useState(isLoading)
  const [isExiting, setIsExiting] = useState(false)
  const [canScrollDown, setCanScrollDown] = useState(false)
  const [openMenuId, setOpenMenuId] = useState<string | null>(null)
  const animationTimeoutsRef = useRef<ReturnType<typeof setTimeout>[]>([])
  const insightsContainerRef = useRef<HTMLDivElement>(null)
  const menuButtonRefs = useRef<
    Map<string, React.RefObject<HTMLButtonElement | null>>
  >(new Map())

  // Get or create ref for menu button
  const getMenuButtonRef = (insightId: string) => {
    if (!menuButtonRefs.current.has(insightId)) {
      menuButtonRefs.current.set(insightId, React.createRef<HTMLButtonElement>())
    }
    return menuButtonRefs.current.get(insightId)!
  }

  // Clear all pending timeouts helper
  const clearAllTimeouts = () => {
    animationTimeoutsRef.current.forEach(clearTimeout)
    animationTimeoutsRef.current = []
  }

  // Reset revealed insights when loading starts
  useEffect(() => {
    if (isLoading) {
      clearAllTimeouts()
      setRevealedInsights(new Set())
      setShowContent(false)
      setShowLoadingState(true)
      setIsExiting(false)
    }
  }, [isLoading])

  // Handle exit animation when loading completes
  useEffect(() => {
    if (!isLoading && showLoadingState && !isExiting) {
      // Start exit animation immediately
      setIsExiting(true)

      // Show content immediately as loading starts exiting (prevents layout jump)
      setShowContent(true)

      // After exit animation completes, hide the loading state
      const exitTimeout = setTimeout(() => {
        setShowLoadingState(false)
        setIsExiting(false)
      }, 200) // Match CSS animation duration

      animationTimeoutsRef.current.push(exitTimeout)
    }
  }, [isLoading, showLoadingState, isExiting])

  // Stagger reveal individual insights after content is shown
  useEffect(() => {
    if (
      showContent &&
      !isLoading &&
      revealedInsights.size === 0 &&
      insights.length > 0
    ) {
      insights.forEach((insight, index) => {
        const timeout = setTimeout(
          () => {
            setRevealedInsights(prev => new Set([...prev, insight.id]))
          },
          100 + index * 200,
        ) // 100ms base delay, then 200ms between each
        animationTimeoutsRef.current.push(timeout)
      })
    }
  }, [showContent, isLoading, insights, revealedInsights.size])

  // Check if content can scroll
  const checkScrollability = useCallback(() => {
    if (insightsContainerRef.current) {
      const container = insightsContainerRef.current
      const canScroll = container.scrollHeight > container.clientHeight
      const isScrolledToBottom =
        container.scrollHeight - container.scrollTop <= container.clientHeight + 1
      setCanScrollDown(canScroll && !isScrolledToBottom)
    }
  }, [])

  // Handle scroll events
  useEffect(() => {
    const container = insightsContainerRef.current
    if (!container) return

    checkScrollability()
    container.addEventListener('scroll', checkScrollability)
    window.addEventListener('resize', checkScrollability)

    return () => {
      container.removeEventListener('scroll', checkScrollability)
      window.removeEventListener('resize', checkScrollability)
    }
  }, [checkScrollability, showContent, insights])

  // Scroll down handler
  const handleScrollDown = () => {
    if (insightsContainerRef.current) {
      insightsContainerRef.current.scrollBy({
        top: 200,
        behavior: 'smooth',
      })
    }
  }

  // Cleanup on unmount only
  useEffect(() => {
    return () => {
      clearAllTimeouts()
    }
  }, [])

  return (
    <div
      style={{
        backgroundColor: 'white',
        minWidth: '240px',
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        paddingTop: '24px',
      }}
    >
      {/* Net Cashflow */}
      <div style={{marginBottom: '0px', width: '100%', paddingTop: 0}}>
        <h2
          className="text-body"
          style={{
            marginTop: '0px',
            marginBottom: '4px',
            width: '100%',
            color: 'var(--ds-text-secondary)',
          }}
        >
          Net Cashflow
        </h2>
        <div className="text-title-hero" style={{whiteSpace: 'nowrap'}}>
          {netCashflow}
        </div>
      </div>

      {/* Money In and Money Out - Side by Side */}
      <div
        className="flex"
        style={{
          marginBottom: '20px',
          paddingBottom: '20px',
          borderBottom: '1px solid var(--ds-border-default)',
          gap: '40px',
        }}
      >
        <div style={{minWidth: 0}}>
          <h3
            className="text-body-sm"
            style={{
              marginBottom: '2px',
              color: 'var(--ds-text-secondary)',
            }}
          >
            Money in
          </h3>
          <div className="text-title-secondary" style={{whiteSpace: 'nowrap'}}>
            {moneyIn}
          </div>
        </div>
        <div style={{minWidth: 0}}>
          <h3
            className="text-body-sm"
            style={{
              marginBottom: '2px',
              color: 'var(--ds-text-secondary)',
            }}
          >
            Money out
          </h3>
          <div className="text-title-secondary" style={{whiteSpace: 'nowrap'}}>
            {moneyOut}
          </div>
        </div>
      </div>

      {/* Container for loading state and insights - maintains height during transition */}
      <div
        style={{
          position: 'relative',
          flex: 1,
          minHeight: 0,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Loading State - positioned at top, right below the border */}
        {showLoadingState && (
          <div
            className={`scorecard-loading-state flex items-center gap-2 ${isExiting ? 'exiting' : ''}`}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              backgroundColor: 'white',
              zIndex: 10,
            }}
          >
            <div
              className="flex items-center justify-center"
              style={{width: '24px', height: '24px', flexShrink: 0}}
            >
              <Icon
                icon={faSpinner}
                className={`scorecard-loading-spinner ${isExiting ? 'exiting' : ''}`}
                style={{color: 'var(--ds-icon-secondary)'}}
              />
            </div>
            <p className="text-body-sm" style={{color: 'var(--ds-text-secondary)'}}>
              Analyzing transactions
            </p>
          </div>
        )}

        {/* Insights - rendered immediately to preserve space, shown after loading exits */}
        <div
          ref={insightsContainerRef}
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '0px',
            opacity: showContent && !showLoadingState ? 1 : 0,
            transition: 'opacity 200ms cubic-bezier(0.215, 0.61, 0.355, 1)',
            overflowY: 'auto',
            overflowX: 'hidden',
            flex: 1,
            minHeight: 0,
            position: 'relative',
            paddingBottom: '48px',
            pointerEvents: showLoadingState ? 'none' : 'auto',
          }}
        >
          {/* Empty state when no insights */}
          {insights.length === 0 && !isLoading && (
            <div
              className="flex flex-col items-center justify-center"
              style={{
                padding: '24px 16px',
                textAlign: 'center',
              }}
            >
              <p className="text-body" style={{color: 'var(--ds-text-secondary)'}}>
                No insights available for this period
              </p>
              <p
                className="text-body-sm"
                style={{
                  color: 'var(--ds-text-tertiary)',
                  marginTop: '4px',
                }}
              >
                Select a date range with transaction data
              </p>
            </div>
          )}
          {insights.map(insight => (
            <div
              key={insight.id}
              className={`scorecard-insight-item ${revealedInsights.has(insight.id) ? 'revealed' : ''}`}
            >
              {/* Hover action toolbar wrapper - for positioning */}
              <div
                className={`scorecard-insight-toolbar-wrapper ${openMenuId === insight.id ? 'menu-open' : ''}`}
              >
                <div className="scorecard-insight-toolbar">
                  <DSButton
                    variant={{
                      style: 'tertiary',
                      size: 'small',
                      icon: {icon: faMessage, side: 'center'},
                    }}
                    aria-label="Open chat"
                    onClick={e => {
                      e.stopPropagation()
                      openInsightChat({
                        id: insight.id,
                        title: insight.title,
                        description: insight.description,
                        type: insight.type,
                      })
                    }}
                  >
                    Open chat
                  </DSButton>
                  <DSButton
                    ref={getMenuButtonRef(insight.id)}
                    variant={{
                      style: 'tertiary',
                      size: 'small',
                      icon: {icon: faEllipsisVertical, side: 'center'},
                    }}
                    aria-label="More options"
                    onClick={e => {
                      e.stopPropagation()
                      setOpenMenuId(openMenuId === insight.id ? null : insight.id)
                    }}
                  >
                    More options
                  </DSButton>
                  <InsightFeedbackMenu
                    isOpen={openMenuId === insight.id}
                    onClose={() => setOpenMenuId(null)}
                    anchorRef={
                      getMenuButtonRef(
                        insight.id,
                      ) as React.RefObject<HTMLButtonElement>
                    }
                    insightId={insight.id}
                  />
                </div>
              </div>
              {/* Title row with icon */}
              <div className="flex items-center gap-2" style={{padding: 0}}>
                <div style={{flexShrink: 0}}>
                  <Icon
                    icon={
                      insight.type === 'positive' ? faArrowUpRight : faArrowDownRight
                    }
                    size="small"
                    style={{color: 'var(--ds-icon-default)'}}
                  />
                </div>
                <p
                  className="text-body-demi"
                  style={{
                    color: 'var(--ds-text-default)',
                    lineHeight: 1.4,
                    margin: 0,
                    padding: 0,
                    height: '24px',
                    verticalAlign: 'middle',
                  }}
                >
                  {insight.title}
                </p>
              </div>
              {/* Description */}
              <p
                className="text-body"
                style={{
                  marginTop: '2px',
                  marginLeft: '32px',
                  color: 'var(--ds-text-default)',
                  lineHeight: 1.5,
                }}
              >
                {insight.description}
              </p>
            </div>
          ))}
        </div>

        {/* Fade-out gradient overlay - positioned outside scrollable container */}
        {canScrollDown && (
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: '48px',
              background:
                'linear-gradient(to top, rgba(255, 255, 255, 1) 0%, rgba(255, 255, 255, 0) 100%)',
              pointerEvents: 'none',
              zIndex: 1,
            }}
          />
        )}

        {/* Scroll down button */}
        {canScrollDown && !isLoading && (
          <div
            style={{
              position: 'absolute',
              bottom: '8px',
              left: '50%',
              transform: 'translateX(-50%)',
              zIndex: 2,
            }}
          >
            <DSButton
              variant={{
                style: 'floating',
                size: 'small',
                icon: {icon: faChevronDown, side: 'center'},
              }}
              onClick={handleScrollDown}
            >
              Scroll down
            </DSButton>
          </div>
        )}
      </div>
    </div>
  )
}

export default Scorecard
