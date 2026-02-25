/**
 * Design System — DSCalendarMonthPicker
 * Migrated from mercury-web. Uses inline month/year helpers
 * instead of Day/Month classes.
 *
 * Stripped: analyticsEvent on DSUnstyledButton.
 */

import {DSUnstyledButton} from '@/design-system/DSButton/Subcomponents/DSUnstyledButton'
import DSText from '@/design-system/DSText/DSText'
import {faArrowLeft, faArrowRight} from '@fortawesome/pro-regular-svg-icons'
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import classnames from 'classnames'
import React, {
  forwardRef,
  useCallback,
  useEffect,
  useId,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react'
import type {TMonth} from '../../types'
import {
  currentMonth,
  monthEquals,
  monthInRange,
  monthIsAfter,
  monthIsBefore,
  monthsForYear,
  monthShortName,
} from '../../utils'
import styles from './DSCalendarMonthPicker.module.css'

const NUM_MONTH_COLS = 3
const YEAR_CONTAINER_WIDTH = 156
const YEAR_INNER_GAP = 16
const SLIDE_WIDTH = YEAR_CONTAINER_WIDTH + YEAR_INNER_GAP

export type TDSCalendarMonthPickerRef = {
  scrollCalendarToYearOnLeftSide: (year: number) => void
  scrollCalendarToYearOnRightSide: (year: number) => void
}

export type TDSCalendarMonthPickerProps = {
  minimumYear: number
  minimumMonth?: number
  maximumYear?: number
  maximumMonth?: number
  selectedStartMonth?: TMonth
  selectedEndMonth?: TMonth
  setStartAndEndMonths: (monthRange: {start: TMonth; end?: TMonth}) => void
  allowFutureMonths?: boolean
}

const DSCalendarMonthPicker = forwardRef<
  TDSCalendarMonthPickerRef,
  TDSCalendarMonthPickerProps
>(
  (
    {
      allowFutureMonths = false,
      minimumYear,
      minimumMonth = 1,
      maximumYear,
      maximumMonth,
      selectedStartMonth,
      selectedEndMonth,
      setStartAndEndMonths,
    },
    ref,
  ) => {
    const todayMonthRef = useRef(currentMonth())
    const todayMonth = todayMonthRef.current

    const maxYearOrDefault =
      maximumYear ?? (allowFutureMonths ? todayMonth.year + 1 : todayMonth.year)
    const maxMonthOrDefault =
      maximumMonth ?? (allowFutureMonths ? 12 : todayMonth.month)

    const clampedMaximumYear =
      !allowFutureMonths && maxYearOrDefault > todayMonth.year
        ? todayMonth.year
        : maxYearOrDefault
    const clampedMaximumMonth =
      !allowFutureMonths &&
      clampedMaximumYear >= todayMonth.year &&
      maxMonthOrDefault > todayMonth.month
        ? todayMonth.month
        : maxMonthOrDefault

    const baseYearHeaderId = useId()
    const monthButtonRefs = useRef<Record<string, HTMLButtonElement | null>>({})

    const [hoveredMonth, setHoveredMonth] = useState<TMonth | undefined>()
    const [firstVisibleYear, setFirstVisibleYear] = useState(
      allowFutureMonths && clampedMaximumYear > todayMonth.year
        ? todayMonth.year
        : todayMonth.year - 1,
    )
    const [focusableMonth, setFocusableMonth] = useState<TMonth | undefined>()
    const [deferredMonthFocusTarget, setDeferredMonthFocusTarget] =
      useState<TMonth | null>(null)

    const secondVisibleYear = firstVisibleYear + 1

    const yearRange = useMemo(
      () =>
        Array.from(
          {length: clampedMaximumYear - minimumYear + 1},
          (_, i) => minimumYear + i,
        ),
      [minimumYear, clampedMaximumYear],
    )
    const firstVisibleYearIndex = yearRange.indexOf(firstVisibleYear)
    const trackOffset = firstVisibleYearIndex * SLIDE_WIDTH

    const showLeftArrow =
      firstVisibleYear !== minimumYear && secondVisibleYear !== minimumYear
    const showRightArrow =
      firstVisibleYear !== clampedMaximumYear &&
      secondVisibleYear !== clampedMaximumYear

    const getIsYearVisible = useCallback(
      (year: number): boolean =>
        year === firstVisibleYear || year === secondVisibleYear,
      [firstVisibleYear, secondVisibleYear],
    )

    const getIsMonthDisabled = useCallback(
      (month: TMonth) => {
        const isBeforeMin =
          month.year < minimumYear ||
          (month.year === minimumYear && month.month < minimumMonth)
        const isAfterMax =
          month.year > clampedMaximumYear ||
          (month.year === clampedMaximumYear && month.month > clampedMaximumMonth)
        const isInFuture = monthIsAfter(month, todayMonth)
        return (!allowFutureMonths && isInFuture) || isBeforeMin || isAfterMax
      },
      [
        minimumYear,
        minimumMonth,
        allowFutureMonths,
        clampedMaximumYear,
        clampedMaximumMonth,
        todayMonth,
      ],
    )

    const focusMonth = useCallback(
      (targetMonth: TMonth) => {
        if (getIsYearVisible(targetMonth.year) && !getIsMonthDisabled(targetMonth)) {
          const key = `${targetMonth.year}-${targetMonth.month}`
          const btn = monthButtonRefs.current[key]
          if (btn && !btn.disabled) {
            btn.focus({preventScroll: true})
            setFocusableMonth(targetMonth)
          }
        }
      },
      [getIsYearVisible, getIsMonthDisabled],
    )

    const handleClickPrevious = (e: React.MouseEvent) => {
      e.preventDefault()
      if (firstVisibleYear > minimumYear) {
        setFirstVisibleYear(y => y - 1)
      }
    }

    const handleClickNext = (e: React.MouseEvent) => {
      e.preventDefault()
      if (secondVisibleYear < clampedMaximumYear) {
        setFirstVisibleYear(y => y + 1)
      }
    }

    const scrollCalendarToYearOnLeftSide = (year: number) => {
      if (getIsYearVisible(year)) {
        return
      }
      const newFirst = year === clampedMaximumYear ? year - 1 : year
      setFirstVisibleYear(newFirst)
    }

    const scrollCalendarToYearOnRightSide = (year: number) => {
      if (getIsYearVisible(year)) {
        return
      }
      const clamped = year > clampedMaximumYear ? clampedMaximumYear : year
      const newFirst = clamped === minimumYear ? clamped : clamped - 1
      setFirstVisibleYear(newFirst)
    }

    useImperativeHandle(ref, () => ({
      scrollCalendarToYearOnLeftSide,
      scrollCalendarToYearOnRightSide,
    }))

    useEffect(() => {
      if (!focusableMonth) {
        setFocusableMonth(selectedStartMonth ?? todayMonth)
      }
    }, [focusableMonth, selectedStartMonth, todayMonth])

    useEffect(() => {
      if (deferredMonthFocusTarget) {
        focusMonth(deferredMonthFocusTarget)
        setDeferredMonthFocusTarget(null)
      }
    }, [deferredMonthFocusTarget, focusMonth])

    const handleKeyDown = useCallback(
      (e: React.KeyboardEvent<HTMLButtonElement>, m: TMonth) => {
        const {year, month: mo} = m
        let target: TMonth | undefined

        switch (e.key) {
          case 'ArrowUp':
            e.preventDefault()
            target =
              mo - NUM_MONTH_COLS < 1
                ? {
                    year: year - 1,
                    month: mo - NUM_MONTH_COLS + 12,
                  }
                : {year, month: mo - NUM_MONTH_COLS}
            break
          case 'ArrowDown':
            e.preventDefault()
            target =
              mo + NUM_MONTH_COLS > 12
                ? {
                    year: year + 1,
                    month: mo + NUM_MONTH_COLS - 12,
                  }
                : {year, month: mo + NUM_MONTH_COLS}
            break
          case 'ArrowLeft':
            e.preventDefault()
            target = mo === 1 ? {year: year - 1, month: 12} : {year, month: mo - 1}
            break
          case 'ArrowRight':
            e.preventDefault()
            target = mo === 12 ? {year: year + 1, month: 1} : {year, month: mo + 1}
            break
          default:
            return
        }

        if (target) {
          if (getIsYearVisible(target.year)) {
            focusMonth(target)
          } else {
            // Need to scroll
            if (target.year < firstVisibleYear && target.year >= minimumYear) {
              setFirstVisibleYear(y => y - 1)
            } else if (
              target.year > secondVisibleYear &&
              target.year <= clampedMaximumYear
            ) {
              setFirstVisibleYear(y => y + 1)
            }
            setDeferredMonthFocusTarget(target)
          }
        }
      },
      [
        getIsYearVisible,
        focusMonth,
        firstVisibleYear,
        secondVisibleYear,
        minimumYear,
        clampedMaximumYear,
      ],
    )

    const renderMonthsGrid = (year: number) => {
      const isYearVisible = getIsYearVisible(year)
      const months = monthsForYear(year)
      const rows: TMonth[][] = []
      for (let i = 0; i < months.length; i += NUM_MONTH_COLS) {
        rows.push(months.slice(i, i + NUM_MONTH_COLS))
      }

      return (
        <div
          aria-labelledby={`${baseYearHeaderId}-${year}`}
          className={styles.monthsGridContainer}
          role="grid"
        >
          {rows.map(row => (
            <div
              className={styles.monthsGridRow}
              key={`row-${year}-${row[0]?.month ?? 0}`}
              role="row"
            >
              {row.map(month => {
                const isDisabled = getIsMonthDisabled(month) || !isYearVisible
                const isStart =
                  selectedStartMonth && monthEquals(month, selectedStartMonth)
                const isEnd =
                  selectedEndMonth && monthEquals(month, selectedEndMonth)
                const isHovered = hoveredMonth && monthEquals(month, hoveredMonth)

                const betweenSelected =
                  selectedStartMonth &&
                  selectedEndMonth &&
                  monthInRange(selectedStartMonth, month, selectedEndMonth)
                const betweenHovered =
                  selectedStartMonth &&
                  !selectedEndMonth &&
                  hoveredMonth &&
                  monthInRange(selectedStartMonth, month, hoveredMonth)
                const startHover =
                  selectedStartMonth && selectedEndMonth && isHovered
                const newStartHover =
                  selectedStartMonth &&
                  !selectedEndMonth &&
                  isHovered &&
                  hoveredMonth &&
                  monthIsBefore(hoveredMonth, selectedStartMonth)
                const endHover =
                  selectedStartMonth &&
                  !selectedEndMonth &&
                  isHovered &&
                  hoveredMonth &&
                  monthIsAfter(hoveredMonth, selectedStartMonth)

                const key = `${year}-${month.month}`

                return (
                  <div
                    className={classnames(
                      styles.defaultMonthCellOuterWrapper,
                      isStart &&
                        !selectedEndMonth &&
                        hoveredMonth &&
                        monthIsAfter(hoveredMonth, selectedStartMonth!) &&
                        styles.rangeHoveredAfterStartCellOuterWrapper,
                      isStart &&
                        selectedEndMonth &&
                        !isEnd &&
                        styles.rangeSelectedAfterStartCellOuterWrapper,
                      isEnd && !isStart && styles.endCellSelectedOuterWrapper,
                      betweenSelected &&
                        startHover &&
                        styles.rangeCellSelectedAndHoveredOuterWrapper,
                      endHover && styles.endCellHoveredOuterWrapper,
                    )}
                    key={month.month}
                  >
                    <div className={styles.defaultMonthCellInnerWrapper}>
                      <DSUnstyledButton
                        aria-disabled={isDisabled}
                        aria-label={`Select ${monthShortName(month)}, ${year}`}
                        aria-selected={isStart || isEnd || false}
                        className={classnames(
                          styles.defaultMonthCell,
                          isStart && !isEnd && styles.startCellSelected,
                          isEnd && !isStart && styles.endCellSelected,
                          isStart && isEnd && styles.onlyCellSelected,
                          betweenSelected && styles.rangeCellSelected,
                          betweenHovered && styles.rangeCellHovered,
                          ((startHover && !isStart && !isEnd) ||
                            newStartHover ||
                            endHover) &&
                            styles.currentCellHovered,
                          isDisabled && styles.disabledMonthCell,
                        )}
                        disabled={isDisabled}
                        onClick={e => {
                          e.preventDefault()
                          if (isDisabled) {
                            return
                          }
                          if (selectedStartMonth && !selectedEndMonth) {
                            if (monthIsBefore(month, selectedStartMonth)) {
                              setStartAndEndMonths({
                                start: month,
                                end: undefined,
                              })
                            } else {
                              setStartAndEndMonths({
                                start: selectedStartMonth,
                                end: month,
                              })
                            }
                          } else {
                            setStartAndEndMonths({
                              start: month,
                              end: undefined,
                            })
                          }
                        }}
                        onMouseEnter={() => {
                          if (!isDisabled) {
                            setHoveredMonth(month)
                          }
                        }}
                        onMouseLeave={() => setHoveredMonth(undefined)}
                        role="gridcell"
                        ref={el => {
                          monthButtonRefs.current[key] = el
                        }}
                        tabIndex={
                          focusableMonth && monthEquals(month, focusableMonth)
                            ? 0
                            : -1
                        }
                        onKeyDown={e => handleKeyDown(e, month)}
                      >
                        <DSText size="body-secondary">
                          {monthShortName(month)}
                        </DSText>
                      </DSUnstyledButton>
                    </div>
                  </div>
                )
              })}
            </div>
          ))}
        </div>
      )
    }

    return (
      <div className={styles.container}>
        <div aria-live="polite" className={styles.hidden}>
          Currently showing years {firstVisibleYear} and {secondVisibleYear}
        </div>
        {showLeftArrow && (
          <DSUnstyledButton
            aria-label="Go to previous year"
            className={classnames(styles.arrowContainer, styles.leftArrowContainer)}
            onClick={handleClickPrevious}
          >
            <FontAwesomeIcon icon={faArrowLeft} />
          </DSUnstyledButton>
        )}
        {showRightArrow && (
          <DSUnstyledButton
            aria-label="Go to next year"
            className={classnames(styles.arrowContainer, styles.rightArrowContainer)}
            onClick={handleClickNext}
          >
            <FontAwesomeIcon icon={faArrowRight} />
          </DSUnstyledButton>
        )}
        <div className={styles.slideWrapper}>
          <div
            className={styles.yearsTrack}
            style={{
              transform: `translateX(-${trackOffset}px)`,
            }}
          >
            {yearRange.map(year => {
              const isVisible = getIsYearVisible(year)
              return (
                <div key={year} className={styles.yearWrapper}>
                  <div aria-hidden={!isVisible} className={styles.yearContainer}>
                    <DSText
                      aria-hidden={!isVisible}
                      className={styles.headerContainer}
                      color="text-secondary"
                      id={`${baseYearHeaderId}-${year}`}
                      size="title-eyebrow"
                    >
                      {year}
                    </DSText>
                    {renderMonthsGrid(year)}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    )
  },
)

DSCalendarMonthPicker.displayName = 'DSCalendarMonthPicker'

export default DSCalendarMonthPicker
