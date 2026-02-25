/**
 * Design System - DSTableToolbar
 *
 * A composable toolbar container for table filtering, sorting, and
 * actions. Page-level code provides filter content via children and
 * sub-components.
 *
 * Sub-components attached via dot-notation:
 *   DSTableToolbar.FilterMenu
 *   DSTableToolbar.QuickFilter
 *   DSTableToolbar.ChipDropdown
 */
import DSButton from '@/design-system/DSButton/DSButton'
import {DSChip} from '@/design-system/DSChip/DSChip'
import {DSDropdownChip} from '@/design-system/DSChip/Variants/DSDropdownChip/DSDropdownChip'
import {faLock} from '@fortawesome/pro-regular-svg-icons'
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import classnames from 'classnames'
import React, {useCallback, useEffect, useRef, useState} from 'react'
import DSTableToolbarChipDropdown from './DSTableToolbarChipDropdown'
import DSTableToolbarFilterMenu from './DSTableToolbarFilterMenu'
import DSTableToolbarQuickFilter from './DSTableToolbarQuickFilter'
import styles from './DSTableToolbar.module.css'

// ----------------------------------------------------------------
// Types
// ----------------------------------------------------------------

export interface DSTableToolbarFilter {
  /** Unique filter identifier. */
  id: string
  /** Display label for the filter chip. */
  label: string
  /** Callback when the filter chip is removed. */
  onRemove: () => void
  /**
   * When true the filter cannot be removed and shows a lock icon.
   * @default false
   */
  isLocked?: boolean
}

export interface DSTableToolbarProps {
  /** When true, shows skeleton loading chips instead of content. */
  loading?: boolean
  /**
   * Additional applied filter chips to display.
   * These are rendered as DSChip/DSDropdownChip elements
   * with remove capability.
   */
  otherSelectedFilters?: DSTableToolbarFilter[]
  /** Callback when the "Reset" button is clicked. */
  onResetFilters?: () => void
  /**
   * Explicitly control whether the reset button is visible.
   * Defaults to showing when `onResetFilters` is provided and
   * there are active filters.
   */
  showResetButton?: boolean
  /**
   * Content rendered on the right side of the toolbar.
   * Typically contains action buttons like export, sort,
   * group-by, display settings, etc.
   */
  children?: React.ReactNode
  /** Additional CSS class for the root container. */
  className?: string
}

// ----------------------------------------------------------------
// Helpers
// ----------------------------------------------------------------

function SkeletonChips() {
  return (
    <div className={styles.loadingSkeleton}>
      <div className={styles.skeletonChip} style={{width: 80}} />
      <div className={styles.skeletonChip} style={{width: 100}} />
      <div className={styles.skeletonChip} style={{width: 70}} />
    </div>
  )
}

// ----------------------------------------------------------------
// Component
// ----------------------------------------------------------------

const DSTableToolbar = ({
  loading = false,
  otherSelectedFilters = [],
  onResetFilters,
  showResetButton,
  children,
  className,
}: DSTableToolbarProps) => {
  const filterChipsRef = useRef<HTMLDivElement>(null)
  const hiddenChipsRef = useRef<HTMLDivElement>(null)
  const [visibleFilterCount, setVisibleFilterCount] = useState<number>(
    otherSelectedFilters.length,
  )
  const [overflowCount, setOverflowCount] = useState(0)

  const updateVisibleCount = useCallback(() => {
    const container = filterChipsRef.current
    const hiddenContainer = hiddenChipsRef.current
    if (!container || !hiddenContainer) {
      return
    }

    const containerRect = container.getBoundingClientRect()
    const availableWidth = containerRect.width

    if (availableWidth <= 0) {
      setVisibleFilterCount(0)
      setOverflowCount(otherSelectedFilters.length)
      return
    }

    const chipElements = Array.from(hiddenContainer.children) as HTMLElement[]
    if (chipElements.length === 0) {
      setVisibleFilterCount(otherSelectedFilters.length)
      setOverflowCount(0)
      return
    }

    let totalWidth = 0
    let count = 0
    const chipGap = 6
    const moreChipWidth = 90

    for (let i = 0; i < chipElements.length; i++) {
      const chipWidth = chipElements[i].getBoundingClientRect().width
      const wouldFit = totalWidth + chipWidth <= availableWidth

      if (wouldFit) {
        totalWidth += chipWidth + chipGap
        count++
      } else {
        const remaining = chipElements.length - count
        if (
          remaining > 0 &&
          totalWidth + moreChipWidth > availableWidth &&
          count > 0
        ) {
          count--
        }
        break
      }
    }

    setVisibleFilterCount(count)
    setOverflowCount(Math.max(0, otherSelectedFilters.length - count))
  }, [otherSelectedFilters.length])

  useEffect(() => {
    if (otherSelectedFilters.length === 0) {
      setVisibleFilterCount(0)
      setOverflowCount(0)
      return
    }

    const resizeObserver = new ResizeObserver(() => {
      requestAnimationFrame(updateVisibleCount)
    })

    if (filterChipsRef.current) {
      resizeObserver.observe(filterChipsRef.current)
    }

    requestAnimationFrame(updateVisibleCount)

    return () => {
      resizeObserver.disconnect()
    }
  }, [otherSelectedFilters.length, updateVisibleCount])

  const hasFilters = otherSelectedFilters.length > 0
  const shouldShowReset =
    showResetButton !== undefined
      ? showResetButton
      : hasFilters && onResetFilters !== undefined

  return (
    <div
      data-slot="ds-table-toolbar"
      className={classnames(styles.toolbarContainer, className)}
    >
      {/* Left: Filter area */}
      <div className={styles.filtersArea}>
        {loading ? (
          <SkeletonChips />
        ) : (
          <>
            {/* Hidden container for measuring chip widths */}
            {otherSelectedFilters.length > 0 && (
              <div
                ref={hiddenChipsRef}
                className={styles.hiddenMeasure}
                aria-hidden="true"
              >
                {otherSelectedFilters.map(filter => (
                  <DSDropdownChip
                    key={`measure-${filter.id}`}
                    label={filter.label}
                    active
                    onRemove={() => {}}
                  />
                ))}
              </div>
            )}

            {/* Visible filter chips */}
            <div ref={filterChipsRef} className={styles.filtersArea}>
              {otherSelectedFilters.slice(0, visibleFilterCount).map(filter =>
                filter.isLocked ? (
                  <span key={filter.id} className={styles.lockedFilterChip}>
                    <DSChip
                      label={filter.label}
                      active
                      controlIcon={
                        <span className={styles.lockedIcon}>
                          <FontAwesomeIcon icon={faLock} />
                        </span>
                      }
                    />
                  </span>
                ) : (
                  <span key={filter.id} className={styles.filterChip}>
                    <DSDropdownChip
                      label={filter.label}
                      active
                      onRemove={filter.onRemove}
                    />
                  </span>
                ),
              )}

              {overflowCount > 0 && (
                <span className={styles.plusMore}>
                  <DSChip label={`+${overflowCount} more`} active />
                </span>
              )}
            </div>
          </>
        )}
      </div>

      {/* Reset button */}
      {shouldShowReset && (
        <>
          <span className={styles.barSeparator} aria-hidden="true" />
          <DSButton
            variant={{style: 'tertiary', size: 'small'}}
            onClick={onResetFilters}
          >
            Reset
          </DSButton>
        </>
      )}

      {/* Right: Actions (page-provided via children) */}
      {children && (
        <>
          {shouldShowReset && (
            <span className={styles.barSeparator} aria-hidden="true" />
          )}
          <div className={styles.actions}>{children}</div>
        </>
      )}
    </div>
  )
}

DSTableToolbar.displayName = 'DSTableToolbar'

// Attach sub-components via dot-notation
DSTableToolbar.FilterMenu = DSTableToolbarFilterMenu
DSTableToolbar.QuickFilter = DSTableToolbarQuickFilter
DSTableToolbar.ChipDropdown = DSTableToolbarChipDropdown

export default DSTableToolbar
