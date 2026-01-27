// Types for the Insights feature

export interface Transaction {
  id: string;
  date: string; // ISO format: YYYY-MM-DD (e.g., "2025-01-15")
  toFrom: {
    name: string;
    initials: string;
    icon?: string;
  };
  amount: number;
  account: string;
  method: {
    type: 'loan' | 'invoice' | 'transfer' | 'card';
    direction?: 'in' | 'out';
    cardLast4?: string;
    cardHolder?: string;
  };
  glCode?: string;
  glCodeAutoApplied?: boolean;
  hasAttachment?: boolean;
  status?: 'completed' | 'failed' | 'pending';
}

export type DateRange = { start: Date; end: Date };

export type CashFlowRecord = {
  date: string; // ISO format YYYY-MM-DD
  moneyIn: number;
  moneyOut: number;
};

export type AggregatedData = {
  period: string;
  label: string;
  moneyIn: number;
  moneyOut: number;
};

export type MonthlyData = AggregatedData;

export type Cadence = 'days' | 'monthly' | 'quarterly' | 'yearly';

export type TimePeriod = 'mtd' | 'qtd' | 'ytd' | 'lastMonth' | 'lastQuarter' | 'last30d' | 'last3m' | 'last6m' | 'last12m' | 'custom';

export type ComparisonMode = 'Off' | 'PreviousPeriod' | 'PreviousYear';

export type TimeRange = { start: number; end: number }; // ms since epoch

export type Scale = 'month' | 'quarter' | 'year';

export type FinancialCategory = 'cashflow' | 'money-in' | 'money-out';

export type ChartOptions = {
  showCashflowLine: boolean;
  showBars: boolean;
};

export interface GradientSettings {
  width: number;
  height: number;
  baseColor: string;
  topGlowColor: string;
  bottomGlowColor: string;
  topGlowOpacity: number;
  bottomGlowOpacity: number;
  topBlurIntensity: number;
  bottomBlurIntensity: number;
  topGlowSize: number;
  bottomGlowSize: number;
  topGlowOffset: number;
  bottomGlowOffset: number;
}

export interface GradientSettingsMoneyIn {
  width: number;
  height: number;
  topGradientColor: string;
  bottomGradientColor: string;
  topGlowColor: string;
  bottomGlowColor: string;
  topGlowOpacity: number;
  bottomGlowOpacity: number;
  topBlurIntensity: number;
  bottomBlurIntensity: number;
  topGlowSize: number;
  bottomGlowSize: number;
  topGlowOffset: number;
  bottomGlowOffset: number;
}

export interface Insight {
  id: string;
  type: 'positive' | 'negative';
  title: string;
  description: string;
}

export interface BreakdownItem {
  label: string;
  percentage: number;
  amount: number;
}
