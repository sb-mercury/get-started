import type { DateRange, Transaction, CashFlowRecord, AggregatedData, MonthlyData } from "./types";

/**
 * Parse an ISO date string (YYYY-MM-DD) as local time, not UTC.
 * This fixes timezone issues when comparing dates.
 */
function parseLocalDate(dateStr: string): Date {
  const [year, month, day] = dateStr.split('-').map(Number);
  return new Date(year, month - 1, day || 1);
}

function aggregateMonthly(
  data: CashFlowRecord[],
  range: DateRange | null
): MonthlyData[] {
  const filtered = range
    ? data.filter((r) => {
        const t = parseLocalDate(r.date).getTime();
        return t >= range.start.getTime() && t <= range.end.getTime();
      })
    : data;

  const map = new Map<string, { moneyIn: number; moneyOut: number }>();
  
  for (const record of filtered) {
    const d = parseLocalDate(record.date);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    
    if (!map.has(key)) {
      map.set(key, { moneyIn: 0, moneyOut: 0 });
    }
    
    const bucket = map.get(key)!;
    bucket.moneyIn += record.moneyIn;
    bucket.moneyOut += record.moneyOut;
  }

  const result = Array.from(map.entries())
    .map(([month, values]) => ({
      month,
      ...values,
    }))
    .sort((a, b) => (a.month < b.month ? -1 : 1));

  const years = new Set(result.map(item => item.month.substring(0, 4)));
  const showYear = years.size > 1;

  return result.map(item => {
    const date = parseLocalDate(item.month + '-01');
    const label = showYear 
      ? date.toLocaleDateString('en-US', { month: 'short' }) + " '" + date.getFullYear().toString().slice(-2)
      : date.toLocaleDateString('en-US', { month: 'short' });
    
    return {
      ...item,
      period: item.month,
      label
    };
  });
}

function aggregateDaily(
  data: CashFlowRecord[],
  range: DateRange | null
): AggregatedData[] {
  const filtered = range
    ? data.filter((r) => {
        const t = parseLocalDate(r.date).getTime();
        return t >= range.start.getTime() && t <= range.end.getTime();
      })
    : data;

  const map = new Map<string, { moneyIn: number; moneyOut: number }>();
  
  for (const record of filtered) {
    const d = parseLocalDate(record.date);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    
    if (!map.has(key)) {
      map.set(key, { moneyIn: 0, moneyOut: 0 });
    }
    
    const bucket = map.get(key)!;
    bucket.moneyIn += record.moneyIn;
    bucket.moneyOut += record.moneyOut;
  }

  // Sort first to determine which days need month labels
  const sorted = Array.from(map.entries())
    .sort((a, b) => (a[0] < b[0] ? -1 : 1));

  let lastMonth: number | null = null;
  
  const result = sorted.map(([period, values], index) => {
    const date = parseLocalDate(period);
    const currentMonth = date.getMonth();
    
    // Show month for first bar or when month changes
    const showMonth = index === 0 || currentMonth !== lastMonth;
    lastMonth = currentMonth;
    
    const label = showMonth
      ? date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
      : String(date.getDate());
    
    return {
      period,
      label,
      ...values,
    };
  });

  return result;
}

function aggregateQuarterly(
  data: CashFlowRecord[],
  range: DateRange | null
): AggregatedData[] {
  const filtered = range
    ? data.filter((r) => {
        const t = parseLocalDate(r.date).getTime();
        return t >= range.start.getTime() && t <= range.end.getTime();
      })
    : data;

  const map = new Map<string, { moneyIn: number; moneyOut: number }>();
  
  for (const record of filtered) {
    const d = parseLocalDate(record.date);
    const quarter = Math.floor(d.getMonth() / 3) + 1;
    const key = `${d.getFullYear()}-Q${quarter}`;
    
    if (!map.has(key)) {
      map.set(key, { moneyIn: 0, moneyOut: 0 });
    }
    
    const bucket = map.get(key)!;
    bucket.moneyIn += record.moneyIn;
    bucket.moneyOut += record.moneyOut;
  }

  const result = Array.from(map.entries())
    .map(([period, values]) => ({
      period,
      label: period,
      ...values,
    }))
    .sort((a, b) => (a.period < b.period ? -1 : 1));

  return result;
}

function aggregateYearly(
  data: CashFlowRecord[],
  range: DateRange | null
): AggregatedData[] {
  const filtered = range
    ? data.filter((r) => {
        const t = parseLocalDate(r.date).getTime();
        return t >= range.start.getTime() && t <= range.end.getTime();
      })
    : data;

  const map = new Map<string, { moneyIn: number; moneyOut: number }>();
  
  for (const record of filtered) {
    const d = parseLocalDate(record.date);
    const key = `${d.getFullYear()}`;
    
    if (!map.has(key)) {
      map.set(key, { moneyIn: 0, moneyOut: 0 });
    }
    
    const bucket = map.get(key)!;
    bucket.moneyIn += record.moneyIn;
    bucket.moneyOut += record.moneyOut;
  }

  const result = Array.from(map.entries())
    .map(([period, values]) => ({
      period,
      label: period,
      ...values,
    }))
    .sort((a, b) => (a.period < b.period ? -1 : 1));

  return result;
}

export function aggregateByCadence(
  data: CashFlowRecord[],
  range: DateRange | null,
  cadence: 'days' | 'monthly' | 'quarterly' | 'yearly'
): AggregatedData[] {
  switch (cadence) {
    case 'days':
      return aggregateDaily(data, range);
    case 'monthly':
      return aggregateMonthly(data, range);
    case 'quarterly':
      return aggregateQuarterly(data, range);
    case 'yearly':
      return aggregateYearly(data, range);
    default:
      return aggregateMonthly(data, range);
  }
}

/**
 * Convert Transaction[] to CashFlowRecord[] format for use with aggregation functions.
 */
export function transactionsToCashFlow(transactions: Transaction[]): CashFlowRecord[] {
  const byDate = new Map<string, { moneyIn: number; moneyOut: number }>();
  
  for (const t of transactions) {
    if (t.status === 'failed') continue;
    
    const dateKey = t.date;
    
    if (!byDate.has(dateKey)) {
      byDate.set(dateKey, { moneyIn: 0, moneyOut: 0 });
    }
    
    const bucket = byDate.get(dateKey)!;
    if (t.amount >= 0) {
      bucket.moneyIn += t.amount;
    } else {
      bucket.moneyOut += Math.abs(t.amount);
    }
  }
  
  const records: CashFlowRecord[] = Array.from(byDate.entries()).map(([date, values]) => ({
    date,
    moneyIn: values.moneyIn,
    moneyOut: values.moneyOut,
  }));
  
  records.sort((a, b) => a.date.localeCompare(b.date));
  
  return records;
}

/**
 * Filter transactions by date range.
 */
export function filterTransactionsByDateRange(
  transactions: Transaction[],
  range: DateRange | null
): Transaction[] {
  if (!range) return transactions;
  
  const startTime = range.start.getTime();
  const endTime = range.end.getTime();
  
  return transactions.filter((t) => {
    const transactionDate = parseLocalDate(t.date);
    const transactionTime = transactionDate.getTime();
    
    return transactionTime >= startTime && transactionTime <= endTime;
  });
}

/**
 * Calculate summary values from transactions (moneyIn, moneyOut, netChange).
 */
export function calculateTransactionsSummary(transactions: Transaction[]): {
  moneyIn: number;
  moneyOut: number;
  netChange: number;
} {
  let moneyIn = 0;
  let moneyOut = 0;
  
  for (const t of transactions) {
    if (t.status === 'failed') continue;
    
    if (t.amount >= 0) {
      moneyIn += t.amount;
    } else {
      moneyOut += Math.abs(t.amount);
    }
  }
  
  return {
    moneyIn,
    moneyOut,
    netChange: moneyIn - moneyOut,
  };
}

/**
 * Format currency for display
 */
export function formatCurrency(value: number, showSign = false): string {
  const formatted = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Math.abs(value));
  
  if (showSign && value < 0) {
    return `–${formatted}`;
  }
  return formatted;
}
