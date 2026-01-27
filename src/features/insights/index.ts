// Export store
export { useAppStore } from './store';

// Export types
export type {
  Transaction,
  DateRange,
  CashFlowRecord,
  AggregatedData,
  MonthlyData,
  Cadence,
  TimePeriod,
  ComparisonMode,
  TimeRange,
  Scale,
  FinancialCategory,
  ChartOptions,
  GradientSettings,
  GradientSettingsMoneyIn,
  Insight,
  BreakdownItem,
} from './types';

// Export utils
export {
  aggregateByCadence,
  transactionsToCashFlow,
  filterTransactionsByDateRange,
  calculateTransactionsSummary,
  formatCurrency,
} from './utils';

// Export mock data
export {
  generateInitialTransactions,
} from './mockData';

// Export components
export {
  CashFlowBarChart,
  TimelineRange,
  Scorecard,
  InsightsBreakdown,
  PeriodDropdown,
  ComparisonDropdown,
  FinancialSegmentedControl,
  SegmentedControl,
  CadenceDropdown,
  ChartOptionsDropdown,
  GradientCard,
  GradientCardMoneyIn,
} from './components';
