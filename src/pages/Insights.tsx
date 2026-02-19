import React, { useCallback, useEffect, useMemo, useState, useRef } from 'react';
import { Icon } from '@/components/ui/icon';
import { faEllipsisVertical, faChevronLeft, faChevronRight, faXmark } from '@/icons';
import {
  Dialog,
  DialogContent,
} from '@/components/ui/dialog';
import { ToggleSwitch } from '@/components/ui/toggle-switch';
import { DSTextInput } from '@/components/ui/ds-text-input';
import { useUI } from '@/context/UIContext';
import {
  useAppStore,
  CashFlowBarChart,
  TimelineRange,
  Scorecard,
  InsightsBreakdown,
  PeriodDropdown,
  ComparisonDropdown,
  FinancialSegmentedControl,
  SegmentedControl,
  transactionsToCashFlow,
  aggregateByCadence,
  filterTransactionsByDateRange,
  calculateTransactionsSummary,
  formatCurrency,
  generateInitialTransactions,
} from '@/features/insights';
import { ShimmerIconButton } from '@/components/ui/ShimmerIconButton';

// Simulated loading duration for insights analysis
const INSIGHTS_LOADING_DURATION = 1500;
import type {
  TimePeriod,
  Cadence,
  ComparisonMode,
  Scale,
  TimeRange,
  GradientSettings,
  GradientSettingsMoneyIn,
  CashFlowRecord,
  Insight,
} from '@/features/insights';

function startOfMonth(d: Date): Date {
  const n = new Date(d);
  n.setDate(1);
  n.setHours(0, 0, 0, 0);
  return n;
}

function startOfQuarter(d: Date): Date {
  const n = startOfMonth(d);
  const qStartMonth = Math.floor(n.getMonth() / 3) * 3;
  n.setMonth(qStartMonth, 1);
  return n;
}

function startOfYear(d: Date): Date {
  const n = new Date(d);
  n.setMonth(0, 1);
  n.setHours(0, 0, 0, 0);
  return n;
}

function getDateRangeForPeriod(period: TimePeriod, referenceDate: Date = new Date()): [Date, Date] {
  const today = new Date(referenceDate);
  today.setHours(23, 59, 59, 999);
  
  switch (period) {
    case 'mtd':
      return [startOfMonth(today), today];
    case 'qtd':
      return [startOfQuarter(today), today];
    case 'ytd':
      return [startOfYear(today), today];
    case 'lastMonth': {
      const end = new Date(today.getFullYear(), today.getMonth(), 0, 23, 59, 59, 999);
      const start = new Date(end.getFullYear(), end.getMonth(), 1, 0, 0, 0, 0);
      return [start, end];
    }
    case 'lastQuarter': {
      const currentQuarter = Math.floor(today.getMonth() / 3);
      const lastQuarter = currentQuarter === 0 ? 3 : currentQuarter - 1;
      const lastQuarterYear = currentQuarter === 0 ? today.getFullYear() - 1 : today.getFullYear();
      const start = new Date(lastQuarterYear, lastQuarter * 3, 1, 0, 0, 0, 0);
      const end = new Date(lastQuarterYear, lastQuarter * 3 + 3, 0, 23, 59, 59, 999);
      return [start, end];
    }
    case 'last30d': {
      const start30d = new Date(today);
      start30d.setDate(start30d.getDate() - 30);
      start30d.setHours(0, 0, 0, 0);
      return [start30d, today];
    }
    case 'last3m': {
      const start3m = new Date(today);
      start3m.setMonth(start3m.getMonth() - 3);
      start3m.setHours(0, 0, 0, 0);
      return [start3m, today];
    }
    case 'last6m': {
      const start6m = new Date(today);
      start6m.setMonth(start6m.getMonth() - 6);
      start6m.setHours(0, 0, 0, 0);
      return [start6m, today];
    }
    case 'last12m': {
      const start12m = new Date(today);
      start12m.setMonth(start12m.getMonth() - 12);
      start12m.setHours(0, 0, 0, 0);
      return [start12m, today];
    }
    default:
      return [startOfMonth(today), today];
  }
}

function formatISODate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function createEmptyCashFlowRecords(range: { start: Date; end: Date }, cadence: Cadence): CashFlowRecord[] {
  const records: CashFlowRecord[] = [];
  const start = new Date(range.start);
  const end = new Date(range.end);

  start.setHours(0, 0, 0, 0);
  end.setHours(0, 0, 0, 0);

  if (start > end) {
    return records;
  }

  let current: Date;

  switch (cadence) {
    case 'days':
      current = new Date(start);
      while (current <= end) {
        records.push({ date: formatISODate(current), moneyIn: 0, moneyOut: 0 });
        current.setDate(current.getDate() + 1);
      }
      break;
    case 'monthly':
      current = new Date(start.getFullYear(), start.getMonth(), 1);
      while (current <= end) {
        records.push({ date: formatISODate(current), moneyIn: 0, moneyOut: 0 });
        current.setMonth(current.getMonth() + 1);
      }
      break;
    case 'quarterly': {
      const startQuarterMonth = Math.floor(start.getMonth() / 3) * 3;
      current = new Date(start.getFullYear(), startQuarterMonth, 1);
      while (current <= end) {
        records.push({ date: formatISODate(current), moneyIn: 0, moneyOut: 0 });
        current.setMonth(current.getMonth() + 3);
      }
      break;
    }
    case 'yearly':
      current = new Date(start.getFullYear(), 0, 1);
      while (current <= end) {
        records.push({ date: formatISODate(current), moneyIn: 0, moneyOut: 0 });
        current.setFullYear(current.getFullYear() + 1);
      }
      break;
    default:
      break;
  }

  return records;
}

const Insights: React.FC = () => {
  const [timePeriod, setTimePeriod] = useState<TimePeriod>('last12m');
  const [cadence, setCadence] = useState<Cadence>('monthly');
  const [comparisonMode, setComparisonMode] = useState<ComparisonMode>('Off');
  const [customDateRange, setCustomDateRange] = useState<string>('');
  const [viewportWidth, setViewportWidth] = useState<number>(window.innerWidth);
  const [forceOpenComparison, setForceOpenComparison] = useState<boolean>(false);
  const [isInsightsLoading, setIsInsightsLoading] = useState<boolean>(true);
  const loadingTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  
  // UI context for hiding ActionToolbar when modal is open
  const { setIsModalOpen } = useUI();
  
  // Settings modal state
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);
  const [monthlyReportEnabled, setMonthlyReportEnabled] = useState<boolean>(true);
  const [runwayEnabled, setRunwayEnabled] = useState<boolean>(true);
  const [runwayTimeframe, setRunwayTimeframe] = useState<'3M' | '6M' | '12M'>('3M');
  const [transactionSearch, setTransactionSearch] = useState<string>('');
  
  // Handle settings modal open/close
  const handleSettingsOpenChange = useCallback((open: boolean) => {
    setIsSettingsOpen(open);
    setIsModalOpen(open);
  }, [setIsModalOpen]);

  // Function to trigger loading state
  const triggerInsightsLoading = useCallback(() => {
    // Clear any existing timeout
    if (loadingTimeoutRef.current) {
      clearTimeout(loadingTimeoutRef.current);
    }
    
    setIsInsightsLoading(true);
    
    loadingTimeoutRef.current = setTimeout(() => {
      setIsInsightsLoading(false);
    }, INSIGHTS_LOADING_DURATION);
  }, []);
  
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
  });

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
  });

  const referenceDate = useMemo(() => new Date(), []);
  
  // Store access
  const setCommittedTimeRange = useAppStore((s) => s.setTimeRange);
  const committedTimeRange = useAppStore((s) => s.timeRange);
  const transactions = useAppStore((s) => s.transactions);
  const setTransactions = useAppStore((s) => s.setTransactions);
  
  // Initialize transactions on first mount
  useEffect(() => {
    if (transactions.length === 0) {
      const initialTransactions = generateInitialTransactions();
      setTransactions(initialTransactions);
    }
  }, [transactions.length, setTransactions]);

  // Trigger initial loading on mount
  useEffect(() => {
    triggerInsightsLoading();
    
    return () => {
      if (loadingTimeoutRef.current) {
        clearTimeout(loadingTimeoutRef.current);
      }
    };
  }, [triggerInsightsLoading]);
  
  // Convert transactions to cash flow records for charts
  const cashFlowData = useMemo(() => {
    return transactionsToCashFlow(transactions);
  }, [transactions]);
  
  // Filter transactions by committed time range
  const filteredTransactions = useMemo(() => {
    return filterTransactionsByDateRange(transactions, committedTimeRange);
  }, [transactions, committedTimeRange]);
  
  // Calculate summary values from filtered transactions
  const transactionsSummary = useMemo(() => {
    return calculateTransactionsSummary(filteredTransactions);
  }, [filteredTransactions]);
  
  // Filter and aggregate data based on committed time range and cadence
  const chartData = useMemo(() => {
    const aggregated = aggregateByCadence(cashFlowData, committedTimeRange, cadence);
    
    return aggregated.map(item => ({
      month: item.label,
      moneyIn: item.moneyIn,
      moneyOut: -item.moneyOut
    }));
  }, [cashFlowData, committedTimeRange, cadence]);

  // Rail dates for timeline
  const [railStart, setRailStart] = useState<Date>(() => {
    const now = new Date();
    return new Date(now.getFullYear() - 1, 0, 1);
  });
  const [railEnd, setRailEnd] = useState<Date>(() => {
    const threeMonthsAhead = new Date(referenceDate);
    threeMonthsAhead.setMonth(threeMonthsAhead.getMonth() + 3);
    return threeMonthsAhead;
  });
  
  const [valueStart, setValueStart] = useState<Date>(() => {
    // Initialize to last 12 months to match default timePeriod
    const now = new Date();
    const start12m = new Date(now);
    start12m.setMonth(start12m.getMonth() - 12);
    start12m.setHours(0, 0, 0, 0);
    return start12m;
  });
  const [valueEnd, setValueEnd] = useState<Date>(() => new Date());
  const markerDate = useMemo(() => referenceDate, [referenceDate]);

  // Empty chart data for empty state visualization
  const emptyChartData = useMemo(() => {
    const range = committedTimeRange ?? { start: valueStart, end: valueEnd };
    if (!range) return [];
    const placeholders = createEmptyCashFlowRecords(range, cadence);
    if (placeholders.length === 0) return [];

    const aggregated = aggregateByCadence(placeholders, range, cadence);
    return aggregated.map(item => ({
      month: item.label,
      moneyIn: item.moneyIn,
      moneyOut: -item.moneyOut
    }));
  }, [committedTimeRange, valueStart, valueEnd, cadence]);

  // Timeline hover state
  const [isTimelineHovered, setIsTimelineHovered] = useState(false);
  
  const headerRef = useRef<HTMLDivElement>(null);

  // Handle viewport width changes
  useEffect(() => {
    const handleResize = () => {
      setViewportWidth(window.innerWidth);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Calculate timeline range based on viewport width
  const calculateTimelineRange = useCallback(() => {
    let monthsToShow: number;
    if (viewportWidth >= 1400) {
      monthsToShow = 24;
    } else if (viewportWidth >= 1200) {
      monthsToShow = 18;
    } else if (viewportWidth >= 1000) {
      monthsToShow = 12;
    } else if (viewportWidth >= 800) {
      monthsToShow = 9;
    } else {
      monthsToShow = 6;
    }

    const startDate = new Date(referenceDate);
    startDate.setMonth(startDate.getMonth() - Math.floor(monthsToShow * 0.7));
    
    const startYear = startDate.getFullYear();
    const januaryStart = new Date(startYear, 0, 1);
    if (startDate > januaryStart) {
      startDate.setMonth(0, 1);
    }

    const endDate = new Date(referenceDate);
    endDate.setMonth(endDate.getMonth() + Math.floor(monthsToShow * 0.3));
    
    const endYear = endDate.getFullYear();
    const decemberEnd = new Date(endYear, 11, 31);
    if (endDate < decemberEnd) {
      endDate.setMonth(11, 31);
    }

    const maxEndDate = new Date(referenceDate);
    maxEndDate.setMonth(maxEndDate.getMonth() + 3);
    if (endDate > maxEndDate) {
      endDate.setTime(maxEndDate.getTime());
    }

    return { startDate, endDate };
  }, [referenceDate, viewportWidth]);

  // Update rail dates based on viewport width
  useEffect(() => {
    const { startDate, endDate } = calculateTimelineRange();
    setRailStart(startDate);
    setRailEnd(endDate);
  }, [calculateTimelineRange]);

  // Update date range when time period changes
  useEffect(() => {
    if (timePeriod !== 'custom') {
      const [start, end] = getDateRangeForPeriod(timePeriod, referenceDate);
      setValueStart(start);
      setValueEnd(end);
      setCommittedTimeRange({ start, end });
      
      // Calculate selection duration
      const selectionDays = Math.ceil((end.getTime() - start.getTime()) / (24 * 60 * 60 * 1000));
      
      // Position today towards the right (~80% of timeline), showing selection and past
      // This ensures the selection is always visible with today marker on the right
      
      let totalMonthsToShow: number;
      let monthsAfterToday: number;
      
      if (selectionDays <= 31) {
        // For MTD or short periods - show ~2.5 months total
        totalMonthsToShow = 3;
        monthsAfterToday = 0; // Don't show future for short periods
      } else if (selectionDays <= 90) {
        // For QTD or ~3 month periods - show ~5 months total
        totalMonthsToShow = 5;
        monthsAfterToday = 1;
      } else if (selectionDays <= 180) {
        // For ~6 month periods - show ~8 months total
        totalMonthsToShow = 8;
        monthsAfterToday = 1;
      } else {
        // For longer periods, use default calculation
        const { startDate, endDate } = calculateTimelineRange();
        setRailStart(startDate);
        setRailEnd(endDate);
        return;
      }
      
      // Calculate rail end: today + small buffer
      const newRailEnd = new Date(referenceDate);
      newRailEnd.setMonth(newRailEnd.getMonth() + monthsAfterToday);
      // Snap to end of month
      newRailEnd.setMonth(newRailEnd.getMonth() + 1);
      newRailEnd.setDate(0);
      
      // Calculate rail start based on total months to show
      const newRailStart = new Date(newRailEnd);
      newRailStart.setMonth(newRailStart.getMonth() - totalMonthsToShow);
      newRailStart.setDate(1);
      
      // Ensure selection start is visible - extend rail start if needed
      if (start < newRailStart) {
        newRailStart.setTime(start.getTime());
        newRailStart.setDate(1); // Snap to start of month
      }
      
      setRailStart(newRailStart);
      setRailEnd(newRailEnd);
    }
  }, [timePeriod, referenceDate, setCommittedTimeRange, calculateTimelineRange]);
  
  // Initialize the store with the initial date range
  useEffect(() => {
    setCommittedTimeRange({ start: valueStart, end: valueEnd });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleTimePeriodChange = useCallback((period: TimePeriod) => {
    setTimePeriod(period);
    if (period !== 'custom') {
      setCustomDateRange('');
    }
    setForceOpenComparison(true);
    triggerInsightsLoading();
  }, [triggerInsightsLoading]);

  const handleCadenceChange = useCallback((newCadence: Cadence) => {
    setCadence(newCadence);
    
    if (newCadence === 'days') {
      const startOfCurrentMonth = new Date(valueStart);
      startOfCurrentMonth.setDate(1);
      
      const endOfCurrentMonth = new Date(valueStart);
      endOfCurrentMonth.setMonth(endOfCurrentMonth.getMonth() + 1);
      endOfCurrentMonth.setDate(0);
      
      const maxEndDate = new Date(referenceDate);
      maxEndDate.setMonth(maxEndDate.getMonth() + 3);
      
      setRailStart(startOfCurrentMonth);
      setRailEnd(new Date(Math.min(endOfCurrentMonth.getTime(), maxEndDate.getTime())));
    } else {
      const { startDate, endDate } = calculateTimelineRange();
      setRailStart(startDate);
      setRailEnd(endDate);
    }
  }, [referenceDate, valueStart, calculateTimelineRange]);

  const timelineScale = useMemo((): Scale => {
    switch (cadence) {
      case 'days':
        return 'month';
      case 'monthly':
        return 'year';
      case 'yearly':
        return 'year';
      default:
        return 'year';
    }
  }, [cadence]);

  const formatDateRange = useCallback((start: Date, end: Date): string => {
    return `${start.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} – ${end.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`;
  }, []);

  const handleChange = useCallback((s: Date, e: Date) => {
    setValueStart(s);
    setValueEnd(e);
    
    if (timePeriod === 'custom') {
      setCustomDateRange(formatDateRange(s, e));
    }
  }, [timePeriod, formatDateRange]);

  const matchDateRangeToPeriod = useCallback((start: Date, end: Date): TimePeriod | null => {
    const periods: TimePeriod[] = ['mtd', 'qtd', 'ytd', 'lastMonth', 'lastQuarter', 'last30d', 'last3m', 'last6m', 'last12m'];

    for (const period of periods) {
      const [expectedStart, expectedEnd] = getDateRangeForPeriod(period, referenceDate);
      const startDiff = Math.abs(start.getTime() - expectedStart.getTime());
      const endDiff = Math.abs(end.getTime() - expectedEnd.getTime());
      const dayMs = 24 * 60 * 60 * 1000;

      if (startDiff <= dayMs && endDiff <= dayMs) {
        return period;
      }
    }

    return null;
  }, [referenceDate]);

  const handleCommit = useCallback((s: Date, e: Date) => {
    setCommittedTimeRange({ start: s, end: e });
    
    const matchedPeriod = matchDateRangeToPeriod(s, e);
    
    if (matchedPeriod) {
      setTimePeriod(matchedPeriod);
      setCustomDateRange('');
    } else {
      setTimePeriod('custom');
      setCustomDateRange(formatDateRange(s, e));
    }
    
    triggerInsightsLoading();
  }, [matchDateRangeToPeriod, formatDateRange, setCommittedTimeRange, triggerInsightsLoading]);

  const handleComparisonOpenChange = useCallback((isOpen: boolean) => {
    if (!isOpen) {
      setForceOpenComparison(false);
    }
  }, []);

  const handleSelectionChange = useCallback((_selection: TimeRange | null) => {
    // Handle selection change if needed
    void _selection;
  }, []);

  const handleComparisonChange = useCallback((_comparison: TimeRange | null, mode: ComparisonMode) => {
    void _comparison;
    setComparisonMode(mode);
  }, []);

  // Sample insights data
  const sampleInsights: Insight[] = useMemo(() => [
    {
      id: '1',
      type: 'negative',
      title: 'Spike in spend on software',
      description: 'Cursor spend in September totaled –$5,987, which is an increase by +15% MoM from –$5,009 in August. This represents a significant jump in software subscription costs that may require budget review and optimization strategies to manage future expenses effectively.'
    },
    {
      id: '2',
      type: 'negative',
      title: 'Increased Credit spend',
      description: 'Credit card spend saw an increase of 8% from $3,490 in August to $3,798 in September. This upward trend suggests higher operational expenses across multiple categories, potentially driven by increased business activity or rising costs in key spending areas.'
    },
    {
      id: '3',
      type: 'positive',
      title: '12% revenue growth',
      description: 'From August to September revenue increased from $12,459 to $12,950, representing strong month-over-month growth. This positive trend indicates healthy business performance and suggests continued momentum heading into the next quarter.'
    }
  ], []);

  return (
    <div className="insights-page">
      {/* Insights Header */}
      <div 
        ref={headerRef}
        className="insights-header"
      >
        {/* Header content */}
        <div className="insights-header-content">
          {/* Title + shimmer button */}
          <div className="insights-title-row">
            <h1 className="text-title-main" style={{ margin: 0 }}>
              Insights
            </h1>
            <ShimmerIconButton />
          </div>
          
          {/* Controls row */}
          <div className="insights-controls-row">
            {/* Left: Segmented Control + Settings */}
            <div className="insights-controls-left">
              <FinancialSegmentedControl />
              
              {/* Settings button */}
              <button
                type="button"
                className="rounded-full flex items-center justify-center"
                style={{
                  width: '32px',
                  height: '32px',
                  backgroundColor: 'rgba(112, 115, 147, 0.1)',
                  color: 'var(--neutral-base-500)',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'background-color 0.15s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(112, 115, 147, 0.15)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(112, 115, 147, 0.1)';
                }}
                onClick={() => handleSettingsOpenChange(true)}
                aria-label="More options"
              >
                <Icon icon={faEllipsisVertical} />
              </button>
            </div>
            
            {/* Right: Period and Comparison dropdowns */}
            <div className="insights-controls-right">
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
        <div className="insights-timeline-section">
          <div 
            className="insights-timeline-container"
            onMouseEnter={() => setIsTimelineHovered(true)}
            onMouseLeave={() => setIsTimelineHovered(false)}
          >
            {/* Left Arrow */}
            <div className="insights-timeline-arrow" style={{ paddingRight: 0 }}>
              <button
                onClick={() => {
                  const shiftAmount = cadence === 'yearly' ? 12 : 6;
                  const newRailStart = new Date(railStart);
                  const newRailEnd = new Date(railEnd);
                  newRailStart.setMonth(newRailStart.getMonth() - shiftAmount);
                  newRailEnd.setMonth(newRailEnd.getMonth() - shiftAmount);
                  
                  setRailStart(newRailStart);
                  setRailEnd(newRailEnd);
                }}
                className="rounded-full flex items-center justify-center"
                style={{
                  width: '24px',
                  height: '24px',
                  transition: 'opacity 0.2s',
                  backgroundColor: 'white',
                  border: '1px solid var(--neutral-base-200)',
                  color: 'var(--neutral-base-600)',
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
            <div className="insights-timeline-wrapper">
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
            <div className="insights-timeline-arrow" style={{ paddingLeft: 0 }}>
              {(() => {
                const shiftAmount = cadence === 'yearly' ? 12 : 6;
                const newRailEnd = new Date(railEnd);
                newRailEnd.setMonth(newRailEnd.getMonth() + shiftAmount);
                const maxDate = new Date(referenceDate);
                maxDate.setMonth(maxDate.getMonth() + 3); // Allow navigating up to 3 months into the future
                const canMoveForward = newRailEnd <= maxDate;
                
                return canMoveForward ? (
                  <button
                    onClick={() => {
                      const newRailStart = new Date(railStart);
                      const newRailEnd = new Date(railEnd);
                      newRailStart.setMonth(newRailStart.getMonth() + shiftAmount);
                      newRailEnd.setMonth(newRailEnd.getMonth() + shiftAmount);

                      if (newRailEnd <= maxDate) {
                        setRailStart(newRailStart);
                        setRailEnd(newRailEnd);
                      }
                    }}
                    className="rounded-full flex items-center justify-center"
                    style={{
                      width: '24px',
                      height: '24px',
                      transition: 'opacity 0.2s',
                      backgroundColor: 'white',
                      border: '1px solid var(--neutral-base-200)',
                      color: 'var(--neutral-base-600)',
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
                  <div style={{ width: '24px', height: '24px' }} /> // Placeholder to maintain layout
                );
              })()}
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="insights-content">
        <div className="insights-main-grid">
          {/* Left Column - Scorecard */}
          <div className="insights-scorecard-column">
            <Scorecard
              netCashflow={formatCurrency(transactionsSummary.netChange, true)}
              moneyIn={formatCurrency(transactionsSummary.moneyIn)}
              moneyOut={`–${formatCurrency(transactionsSummary.moneyOut)}`}
              insights={chartData.length === 0 ? [] : sampleInsights}
              isLoading={chartData.length === 0 ? false : isInsightsLoading}
            />
          </div>

          {/* Right Column - Chart */}
          <div className="insights-chart-column">
            {chartData.length === 0 ? (
              <CashFlowBarChart 
                data={emptyChartData}
                cadence={cadence}
                selectionStart={valueStart}
                selectionEnd={valueEnd}
                gradientSettingsMoneyOut={gradientSettingsMoneyOut}
                gradientSettingsMoneyIn={gradientSettingsMoneyIn}
                categoryLabel={cadence === 'days' ? 'Day' : cadence === 'monthly' ? 'Month' : cadence === 'quarterly' ? 'Quarter' : 'Year'}
                showMiniTimeline={false}
                showLegend={false}
                showYAxisLabels={false}
                showBars={false}
                showCashflowLine={false}
                enableHover={false}
              />
            ) : (
              <CashFlowBarChart 
                data={chartData} 
                cadence={cadence}
                onCadenceChange={handleCadenceChange}
                selectionStart={valueStart}
                selectionEnd={valueEnd}
                gradientSettingsMoneyOut={gradientSettingsMoneyOut}
                gradientSettingsMoneyIn={gradientSettingsMoneyIn}
                categoryLabel={cadence === 'days' ? 'Day' : cadence === 'monthly' ? 'Month' : cadence === 'quarterly' ? 'Quarter' : 'Year'}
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

      {/* Settings Modal */}
      <Dialog open={isSettingsOpen} onOpenChange={handleSettingsOpenChange}>
        <DialogContent 
          showCloseButton={false}
          style={{ 
            maxWidth: '807px',
            width: '807px',
            padding: 0,
            borderRadius: '12px',
            boxShadow: '0px 0px 2px 0px rgba(175, 178, 206, 0.65), 0px 0px 3px 0px rgba(0, 0, 0, 0.09), 0px 12px 16px 0px rgba(0, 0, 0, 0.01), 0px 22px 28px 0px rgba(0, 0, 0, 0.04)',
          }}
        >
          <div className="flex flex-col gap-6" style={{ padding: '24px' }}>
            {/* Header */}
            <div className="flex items-center justify-between">
              <h2 className="text-title-secondary" style={{ color: 'var(--ds-text-emphasized)' }}>
                Insights Settings
              </h2>
              <button
                type="button"
                onClick={() => handleSettingsOpenChange(false)}
                className="flex items-center justify-center rounded-full"
                style={{
                  width: '32px',
                  height: '32px',
                  color: 'var(--ds-icon-tertiary)',
                  cursor: 'pointer',
                  border: 'none',
                  background: 'transparent',
                }}
                aria-label="Close"
              >
                <Icon icon={faXmark} />
              </button>
            </div>

            {/* Monthly Financial Report Card */}
            <div
              className="flex flex-col gap-2 rounded-md"
              style={{
                padding: '16px',
                border: '1px solid rgba(112, 115, 147, 0.1)',
                backgroundColor: 'var(--ds-bg-default)',
              }}
            >
              <div className="flex items-center gap-3">
                <div className="flex flex-col flex-1">
                  <span className="text-body" style={{ color: 'var(--ds-text-default)' }}>
                    Monthly financial report
                  </span>
                  <span className="text-body-sm" style={{ color: 'var(--ds-text-secondary)' }}>
                    Financial report sent to your inbox at the end of the month
                  </span>
                </div>
                <div className="flex items-center gap-3" style={{ flexShrink: 0 }}>
                  <ToggleSwitch
                    checked={monthlyReportEnabled}
                    onChange={setMonthlyReportEnabled}
                    aria-label="Toggle monthly financial report"
                  />
                  <span className="text-body" style={{ color: 'var(--ds-text-emphasized)' }}>
                    {monthlyReportEnabled ? 'Enabled' : 'Disabled'}
                  </span>
                </div>
              </div>
              <p className="text-label" style={{ color: 'var(--ds-text-secondary)', letterSpacing: '0.1px' }}>
                Emails will be sent to amanda@acme.com. Update email in{' '}
                <a
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  style={{ color: 'var(--ds-text-secondary)', textDecoration: 'underline' }}
                >
                  Notifications
                </a>
                .
              </p>
            </div>

            {/* Runway Card */}
            <div className="flex flex-col" style={{ paddingBottom: '24px' }}>
              <div
                className="flex flex-col rounded-md overflow-hidden"
                style={{
                  border: '1px solid rgba(112, 115, 147, 0.1)',
                  backgroundColor: 'var(--ds-bg-default)',
                }}
              >
                {/* Runway Header */}
                <div className="flex items-center justify-between" style={{ padding: '16px' }}>
                  <div className="flex flex-col flex-1">
                    <span className="text-body-lg" style={{ color: 'var(--ds-text-emphasized)' }}>
                      Runway
                    </span>
                    <span className="text-label" style={{ color: 'var(--ds-text-secondary)', letterSpacing: '0.1px' }}>
                      Months of cash flow remaining based on your Mercury balance and net burn rate
                    </span>
                  </div>
                  <div className="flex items-center gap-3" style={{ flexShrink: 0 }}>
                    <ToggleSwitch
                      checked={runwayEnabled}
                      onChange={setRunwayEnabled}
                      aria-label="Toggle runway"
                    />
                    <span className="text-body" style={{ color: 'var(--ds-text-emphasized)' }}>
                      {runwayEnabled ? 'Enabled' : 'Disabled'}
                    </span>
                  </div>
                </div>

                {/* Cashflow Timeframe Section */}
                <div
                  className="flex items-center justify-between"
                  style={{
                    padding: '16px',
                    borderTop: '1px solid rgba(112, 115, 147, 0.1)',
                  }}
                >
                  <div className="flex flex-col">
                    <span 
                      className="text-body" 
                      style={{ 
                        color: runwayEnabled ? 'var(--ds-text-default)' : 'var(--ds-text-disabled)',
                        transition: 'color 0.15s',
                      }}
                    >
                      Cashflow timeframe
                    </span>
                    <span 
                      className="text-body-sm" 
                      style={{ 
                        color: runwayEnabled ? 'var(--ds-text-secondary)' : 'var(--ds-text-disabled)',
                        transition: 'color 0.15s',
                      }}
                    >
                      Timeframe used to calculate Runway
                    </span>
                  </div>
                  <SegmentedControl
                    options={['3M', '6M', '12M']}
                    value={runwayTimeframe}
                    onChange={(value) => setRunwayTimeframe(value as '3M' | '6M' | '12M')}
                    disabled={!runwayEnabled}
                    aria-label="Cashflow timeframe"
                  />
                </div>
              </div>

              {/* Transaction Exclusions Card */}
              <div
                className="flex flex-col rounded-md overflow-hidden"
                style={{
                  border: '1px solid rgba(112, 115, 147, 0.1)',
                  backgroundColor: 'var(--ds-bg-default)',
                  marginTop: '16px',
                }}
              >
                {/* Header Section */}
                <div
                  className="flex flex-col"
                  style={{
                    padding: '16px',
                    borderBottom: '1px solid rgba(112, 115, 147, 0.1)',
                  }}
                >
                  <span className="text-body-lg" style={{ color: 'var(--ds-text-emphasized)' }}>
                    Transaction exclusions
                  </span>
                  <span className="text-body-sm" style={{ color: 'var(--ds-text-secondary)' }}>
                    Select transactions to be excluded from Insights. Internal transfers excluded by default
                  </span>
                </div>

                {/* Search Section */}
                <div
                  style={{
                    padding: '16px',
                    borderBottom: '1px solid rgba(112, 115, 147, 0.1)',
                  }}
                >
                  <div style={{ width: '322px' }}>
                    <DSTextInput
                      label="Search transactions to exclude"
                      placeholder="Acme Investments"
                      value={transactionSearch}
                      onChange={(e) => setTransactionSearch(e.target.value)}
                    />
                  </div>
                </div>

                {/* Empty State */}
                <div
                  className="flex flex-col items-center justify-center gap-1"
                  style={{ padding: '40px 48px', textAlign: 'center' }}
                >
                  <span className="text-body" style={{ color: 'var(--ds-text-default)' }}>
                    No excluded transactions yet
                  </span>
                  <span className="text-body-sm" style={{ color: 'var(--ds-text-tertiary)' }}>
                    Search and select transactions to exclude them from calculations
                  </span>
                </div>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Insights;
