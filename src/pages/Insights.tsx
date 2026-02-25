import {Icon} from '@/components/ui/icon'
import DSPageHeader from '@/design-system/DSPageHeader/DSPageHeader'
import {
  aggregateByCadence,
  calculateTransactionsSummary,
  CashFlowBarChart,
  ComparisonDropdown,
  filterTransactionsByDateRange,
  FinancialSegmentedControl,
  formatCurrency,
  generateInitialTransactions,
  InsightsBreakdown,
  PeriodDropdown,
  Scorecard,
  TimelineRange,
  transactionsToCashFlow,
  useAppStore,
} from '@/features/insights'
import type {
  Cadence,
  ComparisonMode,
  GradientSettings,
  GradientSettingsMoneyIn,
  Insight,
  Scale,
  TimePeriod,
  TimeRange,
} from '@/features/insights'
import {faChartBar} from '@fortawesome/pro-regular-svg-icons'
import {
  faChevronLeft,
  faChevronRight,
  faEllipsisVertical,
} from '@fortawesome/pro-solid-svg-icons'
import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react'

function startOfMonth(d: Date): Date {
  const n = new Date(d)
  n.setDate(1)
  n.setHours(0, 0, 0, 0)
  return n
}

function startOfQuarter(d: Date): Date {
  const n = startOfMonth(d)
  const qStartMonth = Math.floor(n.getMonth() / 3) * 3
  n.setMonth(qStartMonth, 1)
  return n
}

function startOfYear(d: Date): Date {
  const n = new Date(d)
  n.setMonth(0, 1)
  n.setHours(0, 0, 0, 0)
  return n
}

function getDateRangeForPeriod(
  period: TimePeriod,
  referenceDate: Date = new Date(),
): [Date, Date] {
  const today = new Date(referenceDate)
  today.setHours(23, 59, 59, 999)

  switch (period) {
    case 'mtd':
      return [startOfMonth(today), today]
    case 'qtd':
      return [startOfQuarter(today), today]
    case 'ytd':
      return [startOfYear(today), today]
    case 'lastMonth': {
      const end = new Date(today.getFullYear(), today.getMonth(), 0, 23, 59, 59, 999)
      const start = new Date(end.getFullYear(), end.getMonth(), 1, 0, 0, 0, 0)
      return [start, end]
    }
    case 'lastQuarter': {
      const currentQuarter = Math.floor(today.getMonth() / 3)
      const lastQuarter = currentQuarter === 0 ? 3 : currentQuarter - 1
      const lastQuarterYear =
        currentQuarter === 0 ? today.getFullYear() - 1 : today.getFullYear()
      const start = new Date(lastQuarterYear, lastQuarter * 3, 1, 0, 0, 0, 0)
      const end = new Date(lastQuarterYear, lastQuarter * 3 + 3, 0, 23, 59, 59, 999)
      return [start, end]
    }
    case 'last30d': {
      const start30d = new Date(today)
      start30d.setDate(start30d.getDate() - 30)
      start30d.setHours(0, 0, 0, 0)
      return [start30d, today]
    }
    case 'last3m': {
      const start3m = new Date(today)
      start3m.setMonth(start3m.getMonth() - 3)
      start3m.setHours(0, 0, 0, 0)
      return [start3m, today]
    }
    case 'last6m': {
      const start6m = new Date(today)
      start6m.setMonth(start6m.getMonth() - 6)
      start6m.setHours(0, 0, 0, 0)
      return [start6m, today]
    }
    case 'last12m': {
      const start12m = new Date(today)
      start12m.setMonth(start12m.getMonth() - 12)
      start12m.setHours(0, 0, 0, 0)
      return [start12m, today]
    }
    default:
      return [startOfMonth(today), today]
  }
}

const Insights: React.FC = () => {
  const [timePeriod, setTimePeriod] = useState<TimePeriod>('last12m')
  const [cadence, setCadence] = useState<Cadence>('monthly')
  const [comparisonMode, setComparisonMode] = useState<ComparisonMode>('Off')
  const [customDateRange, setCustomDateRange] = useState<string>('')
  const [viewportWidth, setViewportWidth] = useState<number>(window.innerWidth)
  const [forceOpenComparison, setForceOpenComparison] = useState<boolean>(false)

  // Gradient settings for Money Out bars
  const [gradientSettingsMoneyOut] = useState<GradientSettings>({
    width: 87,
    height: 179,
    baseColor: '#383255',
    topGlowColor: '#FC92B4',
    bottomGlowColor: '#335C6B',
    topGlowOpacity: 0.35,
    bottomGlowOpacity: 1.0,
    topBlurIntensity: 1.0,
    bottomBlurIntensity: 1.0,
    topGlowSize: 0.6,
    bottomGlowSize: 0.8,
    topGlowOffset: 0,
    bottomGlowOffset: 0,
  })

  // Gradient settings for Money In bars
  const [gradientSettingsMoneyIn] = useState<GradientSettingsMoneyIn>({
    width: 88,
    height: 250,
    topGradientColor: '#D1E1E8',
    bottomGradientColor: '#C3C0DF',
    topGlowColor: '#9CB4E8',
    bottomGlowColor: '#77C599',
    topGlowOpacity: 1.0,
    bottomGlowOpacity: 0.8,
    topBlurIntensity: 1.0,
    bottomBlurIntensity: 0.8,
    topGlowSize: 1.0,
    bottomGlowSize: 0.9,
    topGlowOffset: 0,
    bottomGlowOffset: 0,
  })

  const referenceDate = useMemo(() => new Date(), [])

  // Store access
  const setCommittedTimeRange = useAppStore(s => s.setTimeRange)
  const committedTimeRange = useAppStore(s => s.timeRange)
  const transactions = useAppStore(s => s.transactions)
  const setTransactions = useAppStore(s => s.setTransactions)

  // Initialize transactions on first mount
  useEffect(() => {
    if (transactions.length === 0) {
      const initialTransactions = generateInitialTransactions()
      setTransactions(initialTransactions)
    }
  }, [transactions.length, setTransactions])

  // Convert transactions to cash flow records for charts
  const cashFlowData = useMemo(() => {
    return transactionsToCashFlow(transactions)
  }, [transactions])

  // Filter transactions by committed time range
  const filteredTransactions = useMemo(() => {
    return filterTransactionsByDateRange(transactions, committedTimeRange)
  }, [transactions, committedTimeRange])

  // Calculate summary values from filtered transactions
  const transactionsSummary = useMemo(() => {
    return calculateTransactionsSummary(filteredTransactions)
  }, [filteredTransactions])

  // Filter and aggregate data based on committed time range and cadence
  const chartData = useMemo(() => {
    const aggregated = aggregateByCadence(cashFlowData, committedTimeRange, cadence)

    return aggregated.map(item => ({
      month: item.label,
      moneyIn: item.moneyIn,
      moneyOut: -item.moneyOut,
    }))
  }, [cashFlowData, committedTimeRange, cadence])

  // Rail dates for timeline
  const [railStart, setRailStart] = useState<Date>(() => {
    const now = new Date()
    return new Date(now.getFullYear() - 1, 0, 1)
  })
  const [railEnd, setRailEnd] = useState<Date>(() => {
    const threeMonthsAhead = new Date(referenceDate)
    threeMonthsAhead.setMonth(threeMonthsAhead.getMonth() + 3)
    return threeMonthsAhead
  })

  const [valueStart, setValueStart] = useState<Date>(() => {
    // Initialize to last 12 months to match default timePeriod
    const now = new Date()
    const start12m = new Date(now)
    start12m.setMonth(start12m.getMonth() - 12)
    start12m.setHours(0, 0, 0, 0)
    return start12m
  })
  const [valueEnd, setValueEnd] = useState<Date>(() => new Date())
  const markerDate = useMemo(() => referenceDate, [referenceDate])

  // Timeline hover state
  const [isTimelineHovered, setIsTimelineHovered] = useState(false)

  const headerRef = useRef<HTMLDivElement>(null)

  // Handle viewport width changes
  useEffect(() => {
    const handleResize = () => {
      setViewportWidth(window.innerWidth)
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Calculate timeline range based on viewport width
  const calculateTimelineRange = useCallback(() => {
    let monthsToShow: number
    if (viewportWidth >= 1400) {
      monthsToShow = 24
    } else if (viewportWidth >= 1200) {
      monthsToShow = 18
    } else if (viewportWidth >= 1000) {
      monthsToShow = 12
    } else if (viewportWidth >= 800) {
      monthsToShow = 9
    } else {
      monthsToShow = 6
    }

    const startDate = new Date(referenceDate)
    startDate.setMonth(startDate.getMonth() - Math.floor(monthsToShow * 0.7))

    const startYear = startDate.getFullYear()
    const januaryStart = new Date(startYear, 0, 1)
    if (startDate > januaryStart) {
      startDate.setMonth(0, 1)
    }

    const endDate = new Date(referenceDate)
    endDate.setMonth(endDate.getMonth() + Math.floor(monthsToShow * 0.3))

    const endYear = endDate.getFullYear()
    const decemberEnd = new Date(endYear, 11, 31)
    if (endDate < decemberEnd) {
      endDate.setMonth(11, 31)
    }

    const maxEndDate = new Date(referenceDate)
    maxEndDate.setMonth(maxEndDate.getMonth() + 3)
    if (endDate > maxEndDate) {
      endDate.setTime(maxEndDate.getTime())
    }

    return {startDate, endDate}
  }, [referenceDate, viewportWidth])

  // Update rail dates based on viewport width
  useEffect(() => {
    const {startDate, endDate} = calculateTimelineRange()
    setRailStart(startDate)
    setRailEnd(endDate)
  }, [calculateTimelineRange])

  // Update date range when time period changes
  useEffect(() => {
    if (timePeriod !== 'custom') {
      const [start, end] = getDateRangeForPeriod(timePeriod, referenceDate)
      setValueStart(start)
      setValueEnd(end)
      setCommittedTimeRange({start, end})

      // Calculate selection duration
      const selectionDays = Math.ceil(
        (end.getTime() - start.getTime()) / (24 * 60 * 60 * 1000),
      )

      // Position today towards the right (~80% of timeline), showing selection and past
      // This ensures the selection is always visible with today marker on the right

      let totalMonthsToShow: number
      let monthsAfterToday: number

      if (selectionDays <= 31) {
        // For MTD or short periods - show ~2.5 months total
        totalMonthsToShow = 3
        monthsAfterToday = 0 // Don't show future for short periods
      } else if (selectionDays <= 90) {
        // For QTD or ~3 month periods - show ~5 months total
        totalMonthsToShow = 5
        monthsAfterToday = 1
      } else if (selectionDays <= 180) {
        // For ~6 month periods - show ~8 months total
        totalMonthsToShow = 8
        monthsAfterToday = 1
      } else {
        // For longer periods, use default calculation
        const {startDate, endDate} = calculateTimelineRange()
        setRailStart(startDate)
        setRailEnd(endDate)
        return
      }

      // Calculate rail end: today + small buffer
      const newRailEnd = new Date(referenceDate)
      newRailEnd.setMonth(newRailEnd.getMonth() + monthsAfterToday)
      // Snap to end of month
      newRailEnd.setMonth(newRailEnd.getMonth() + 1)
      newRailEnd.setDate(0)

      // Calculate rail start based on total months to show
      const newRailStart = new Date(newRailEnd)
      newRailStart.setMonth(newRailStart.getMonth() - totalMonthsToShow)
      newRailStart.setDate(1)

      // Ensure selection start is visible - extend rail start if needed
      if (start < newRailStart) {
        newRailStart.setTime(start.getTime())
        newRailStart.setDate(1) // Snap to start of month
      }

      setRailStart(newRailStart)
      setRailEnd(newRailEnd)
    }
  }, [timePeriod, referenceDate, setCommittedTimeRange, calculateTimelineRange])

  // Initialize the store with the initial date range
  useEffect(() => {
    setCommittedTimeRange({start: valueStart, end: valueEnd})
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleTimePeriodChange = useCallback((period: TimePeriod) => {
    setTimePeriod(period)
    if (period !== 'custom') {
      setCustomDateRange('')
    }
    setForceOpenComparison(true)
  }, [])

  const handleCadenceChange = useCallback(
    (newCadence: Cadence) => {
      setCadence(newCadence)

      if (newCadence === 'days') {
        const startOfCurrentMonth = new Date(valueStart)
        startOfCurrentMonth.setDate(1)

        const endOfCurrentMonth = new Date(valueStart)
        endOfCurrentMonth.setMonth(endOfCurrentMonth.getMonth() + 1)
        endOfCurrentMonth.setDate(0)

        const maxEndDate = new Date(referenceDate)
        maxEndDate.setMonth(maxEndDate.getMonth() + 3)

        setRailStart(startOfCurrentMonth)
        setRailEnd(
          new Date(Math.min(endOfCurrentMonth.getTime(), maxEndDate.getTime())),
        )
      } else {
        const {startDate, endDate} = calculateTimelineRange()
        setRailStart(startDate)
        setRailEnd(endDate)
      }
    },
    [referenceDate, valueStart, calculateTimelineRange],
  )

  const timelineScale = useMemo((): Scale => {
    switch (cadence) {
      case 'days':
        return 'month'
      case 'monthly':
        return 'year'
      case 'yearly':
        return 'year'
      default:
        return 'year'
    }
  }, [cadence])

  const formatDateRange = useCallback((start: Date, end: Date): string => {
    return `${start.toLocaleDateString('en-US', {month: 'short', day: 'numeric'})} – ${end.toLocaleDateString('en-US', {month: 'short', day: 'numeric'})}`
  }, [])

  const handleChange = useCallback(
    (s: Date, e: Date) => {
      setValueStart(s)
      setValueEnd(e)

      if (timePeriod === 'custom') {
        setCustomDateRange(formatDateRange(s, e))
      }
    },
    [timePeriod, formatDateRange],
  )

  const matchDateRangeToPeriod = useCallback(
    (start: Date, end: Date): TimePeriod | null => {
      const periods: TimePeriod[] = [
        'mtd',
        'qtd',
        'ytd',
        'lastMonth',
        'lastQuarter',
        'last30d',
        'last3m',
        'last6m',
        'last12m',
      ]

      for (const period of periods) {
        const [expectedStart, expectedEnd] = getDateRangeForPeriod(
          period,
          referenceDate,
        )
        const startDiff = Math.abs(start.getTime() - expectedStart.getTime())
        const endDiff = Math.abs(end.getTime() - expectedEnd.getTime())
        const dayMs = 24 * 60 * 60 * 1000

        if (startDiff <= dayMs && endDiff <= dayMs) {
          return period
        }
      }

      return null
    },
    [referenceDate],
  )

  const handleCommit = useCallback(
    (s: Date, e: Date) => {
      setCommittedTimeRange({start: s, end: e})

      const matchedPeriod = matchDateRangeToPeriod(s, e)

      if (matchedPeriod) {
        setTimePeriod(matchedPeriod)
        setCustomDateRange('')
      } else {
        setTimePeriod('custom')
        setCustomDateRange(formatDateRange(s, e))
      }
    },
    [matchDateRangeToPeriod, formatDateRange, setCommittedTimeRange],
  )

  const handleComparisonOpenChange = useCallback((isOpen: boolean) => {
    if (!isOpen) {
      setForceOpenComparison(false)
    }
  }, [])

  const handleSelectionChange = useCallback((_selection: TimeRange | null) => {
    // Handle selection change if needed
    void _selection
  }, [])

  const handleComparisonChange = useCallback(
    (_comparison: TimeRange | null, mode: ComparisonMode) => {
      void _comparison
      setComparisonMode(mode)
    },
    [],
  )

  // Sample insights data
  const sampleInsights: Insight[] = useMemo(
    () => [
      {
        id: '1',
        type: 'negative',
        title: 'Spike in spend on software',
        description:
          'Cursor spend in September totaled –$5,987, which is an increase by +15% MoM from –$5,009 in August.',
      },
      {
        id: '2',
        type: 'negative',
        title: 'Increased Credit spend',
        description:
          'Credit card spend saw an increase of 8% from $3,490 in August to $3,798 in September.',
      },
      {
        id: '3',
        type: 'positive',
        title: '12% revenue growth',
        description:
          'From August to September revenue increased from $12,459 to $12,950.',
      },
    ],
    [],
  )

  return (
    <div style={{backgroundColor: 'white', minHeight: '100vh'}}>
      {/* Insights Header */}
      <div
        ref={headerRef}
        style={{
          backgroundColor: 'white',
          position: 'relative',
          zIndex: 40,
        }}
      >
        {/* Header content */}
        <div
          style={{
            padding: '24px 24px 16px 24px',
          }}
        >
          {/* Title */}
          <DSPageHeader title="Insights" />

          {/* Controls row */}
          <div
            className="flex items-center justify-between"
            style={{
              zIndex: 20,
            }}
          >
            {/* Left: Segmented Control + Settings */}
            <div className="flex items-center gap-2">
              <FinancialSegmentedControl />

              {/* Settings button */}
              <button
                type="button"
                className="rounded-full flex items-center justify-center"
                style={{
                  width: '32px',
                  height: '32px',
                  backgroundColor: 'rgba(112, 115, 147, 0.1)',
                  color: 'var(--ds-neutral-base-500)',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'background-color 0.15s',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.backgroundColor = 'rgba(112, 115, 147, 0.15)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.backgroundColor = 'rgba(112, 115, 147, 0.1)'
                }}
                aria-label="More options"
              >
                <Icon icon={faEllipsisVertical} />
              </button>
            </div>

            {/* Right: Period and Comparison dropdowns */}
            <div className="flex items-center gap-2">
              <PeriodDropdown
                value={timePeriod}
                onChange={handleTimePeriodChange}
                referenceDate={referenceDate}
                customDateRange={customDateRange}
              />
              <ComparisonDropdown
                value={comparisonMode}
                onChange={setComparisonMode}
                forceOpen={forceOpenComparison}
                onOpenChange={handleComparisonOpenChange}
              />
            </div>
          </div>
        </div>

        {/* Timeline section */}
        <div
          style={{
            backgroundColor: 'white',
            borderBottom: '1px solid rgba(112, 115, 147, 0.1)',
            position: 'relative',
            zIndex: 10,
          }}
        >
          <div
            className="flex items-center"
            onMouseEnter={() => setIsTimelineHovered(true)}
            onMouseLeave={() => setIsTimelineHovered(false)}
          >
            {/* Left Arrow */}
            <div style={{paddingLeft: '24px', position: 'relative', zIndex: 10}}>
              <button
                onClick={() => {
                  const shiftAmount = cadence === 'yearly' ? 12 : 6
                  const newRailStart = new Date(railStart)
                  const newRailEnd = new Date(railEnd)
                  newRailStart.setMonth(newRailStart.getMonth() - shiftAmount)
                  newRailEnd.setMonth(newRailEnd.getMonth() - shiftAmount)

                  setRailStart(newRailStart)
                  setRailEnd(newRailEnd)
                }}
                className="rounded-full flex items-center justify-center"
                style={{
                  width: '24px',
                  height: '24px',
                  transition: 'opacity 0.2s',
                  backgroundColor: 'white',
                  border: '1px solid var(--ds-neutral-base-200)',
                  color: 'var(--ds-neutral-base-600)',
                  position: 'relative',
                  zIndex: 50,
                  opacity: isTimelineHovered ? 1 : 0.3,
                  cursor: 'pointer',
                }}
                aria-label="Show earlier months"
              >
                <Icon icon={faChevronLeft} size="small" />
              </button>
            </div>

            {/* Timeline */}
            <div
              className="flex-1 relative"
              style={{minWidth: 0, overflowX: 'clip'}}
            >
              <TimelineRange
                scale={timelineScale}
                startDate={railStart}
                endDate={railEnd}
                valueStart={valueStart}
                valueEnd={valueEnd}
                onChange={handleChange}
                onCommit={handleCommit}
                height={48}
                showMarker
                markerDate={markerDate}
                maxDate={referenceDate}
                comparisonMode={comparisonMode}
                onSelectionChange={handleSelectionChange}
                onComparisonChange={handleComparisonChange}
              />
              {/* Left fade gradient */}
              <div
                className="absolute left-0 top-0 bottom-0 pointer-events-none"
                style={{
                  width: '40px',
                  background: 'linear-gradient(to right, white, transparent)',
                  zIndex: 10,
                }}
              />
              {/* Right fade gradient */}
              <div
                className="absolute right-0 top-0 bottom-0 pointer-events-none"
                style={{
                  width: '40px',
                  background: 'linear-gradient(to left, white, transparent)',
                  zIndex: 10,
                }}
              />
            </div>

            {/* Right Arrow */}
            <div style={{paddingRight: '24px', position: 'relative', zIndex: 10}}>
              {(() => {
                const shiftAmount = cadence === 'yearly' ? 12 : 6
                const newRailEnd = new Date(railEnd)
                newRailEnd.setMonth(newRailEnd.getMonth() + shiftAmount)
                const maxDate = new Date(referenceDate)
                maxDate.setMonth(maxDate.getMonth() + 3) // Allow navigating up to 3 months into the future
                const canMoveForward = newRailEnd <= maxDate

                return canMoveForward ? (
                  <button
                    onClick={() => {
                      const newRailStart = new Date(railStart)
                      const newRailEnd = new Date(railEnd)
                      newRailStart.setMonth(newRailStart.getMonth() + shiftAmount)
                      newRailEnd.setMonth(newRailEnd.getMonth() + shiftAmount)

                      if (newRailEnd <= maxDate) {
                        setRailStart(newRailStart)
                        setRailEnd(newRailEnd)
                      }
                    }}
                    className="rounded-full flex items-center justify-center"
                    style={{
                      width: '24px',
                      height: '24px',
                      transition: 'opacity 0.2s',
                      backgroundColor: 'white',
                      border: '1px solid var(--ds-neutral-base-200)',
                      color: 'var(--ds-neutral-base-600)',
                      position: 'relative',
                      zIndex: 50,
                      opacity: isTimelineHovered ? 1 : 0.3,
                      cursor: 'pointer',
                    }}
                    aria-label="Show later months"
                  >
                    <Icon icon={faChevronRight} size="small" />
                  </button>
                ) : (
                  <div style={{width: '24px', height: '24px'}} /> // Placeholder to maintain layout
                )
              })()}
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div style={{padding: '32px 24px'}}>
        <div className="flex gap-8" style={{minHeight: '480px'}}>
          {/* Left Column - Scorecard */}
          <div style={{width: '340px', flexShrink: 0}}>
            <Scorecard
              netCashflow={formatCurrency(transactionsSummary.netChange, true)}
              moneyIn={formatCurrency(transactionsSummary.moneyIn)}
              moneyOut={`–${formatCurrency(transactionsSummary.moneyOut)}`}
              insights={sampleInsights}
            />
          </div>

          {/* Right Column - Chart */}
          <div style={{flex: 1, minWidth: 0}}>
            {chartData.length === 0 ? (
              <div
                className="flex items-center justify-center rounded-md"
                style={{
                  height: '384px',
                  color: 'var(--ds-text-tertiary)',
                  border: '1px solid var(--ds-border-default)',
                  backgroundColor: 'white',
                }}
              >
                <div style={{textAlign: 'center'}}>
                  <div style={{margin: '0 auto', marginBottom: '12px'}}>
                    <Icon
                      icon={faChartBar}
                      style={{
                        width: '48px',
                        height: '48px',
                        color: 'var(--ds-neutral-base-400)',
                      }}
                    />
                  </div>
                  <p
                    className="text-body-lg-demi"
                    style={{letterSpacing: '-0.01em'}}
                  >
                    No data in the selected range
                  </p>
                  <p
                    className="text-body-sm"
                    style={{color: 'var(--ds-neutral-base-400)', marginTop: '4px'}}
                  >
                    Try selecting a different time period on the timeline above
                  </p>
                </div>
              </div>
            ) : (
              <CashFlowBarChart
                data={chartData}
                height={480}
                cadence={cadence}
                onCadenceChange={handleCadenceChange}
                selectionStart={valueStart}
                selectionEnd={valueEnd}
                gradientSettingsMoneyOut={gradientSettingsMoneyOut}
                gradientSettingsMoneyIn={gradientSettingsMoneyIn}
                categoryLabel={
                  cadence === 'days'
                    ? 'Day'
                    : cadence === 'monthly'
                      ? 'Month'
                      : cadence === 'quarterly'
                        ? 'Quarter'
                        : 'Year'
                }
                showMiniTimeline={false}
              />
            )}
          </div>
        </div>

        {/* Insights Breakdown Section */}
        <InsightsBreakdown
          moneyInTotal={formatCurrency(transactionsSummary.moneyIn)}
          moneyOutTotal={`–${formatCurrency(transactionsSummary.moneyOut)}`}
        />
      </div>
    </div>
  )
}

export default Insights
