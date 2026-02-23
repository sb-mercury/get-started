/**
 * Design System — DSDateRangeSelector Utilities
 * Simplified from mercury-web. Uses date-fns + plain objects
 * instead of Day/Month classes and Comparable utils.
 */

import {
  addQuarters,
  endOfMonth,
  endOfQuarter,
  endOfWeek,
  endOfYear,
  format,
  getQuarter,
  getYear,
  isAfter,
  isBefore,
  isSameDay,
  parse,
  startOfMonth,
  startOfQuarter,
  startOfWeek,
  startOfYear,
  subDays,
  subMonths,
  subWeeks,
  subYears,
} from 'date-fns'
import type {TDay, TDayRange, TMonth} from './types'
import {NamedDateRange} from './types'

// ─── Day helpers ─────────────────────────────────────────────

export const today = (): TDay => {
  const d = new Date()
  return {
    year: d.getFullYear(),
    month: d.getMonth() + 1,
    day: d.getDate(),
  }
}

export const dayToDate = (d: TDay): Date => new Date(d.year, d.month - 1, d.day)

export const dateToDay = (d: Date): TDay => ({
  year: d.getFullYear(),
  month: d.getMonth() + 1,
  day: d.getDate(),
})

export const dayEquals = (a: TDay, b: TDay): boolean =>
  a.year === b.year && a.month === b.month && a.day === b.day

export const dayIsBefore = (a: TDay, b: TDay): boolean =>
  isBefore(dayToDate(a), dayToDate(b))

export const dayIsAfter = (a: TDay, b: TDay): boolean =>
  isAfter(dayToDate(a), dayToDate(b))

export const dayClamp = (min: TDay | undefined, d: TDay, max: TDay): TDay => {
  if (min && dayIsBefore(d, min)) {
    return min
  }
  if (dayIsAfter(d, max)) {
    return max
  }
  return d
}

export const formatDay = (d: TDay): string => format(dayToDate(d), 'MMM d, yyyy')

export const formatDayShort = (d: TDay): string => format(dayToDate(d), 'MM/dd/yyyy')

export const parseDate = (s: string): TDay | undefined => {
  // Try common formats
  for (const fmt of [
    'MM/dd/yyyy',
    'M/d/yyyy',
    'MMM d, yyyy',
    'MMMM d, yyyy',
    'yyyy-MM-dd',
  ]) {
    try {
      const result = parse(s, fmt, new Date())
      if (!isNaN(result.getTime())) {
        return dateToDay(result)
      }
    } catch {
      // continue
    }
  }

  // Handle symbolic days
  const lower = s.trim().toLowerCase()
  if (lower === 'today') {
    return today()
  }
  if (lower === 'yesterday') {
    return dateToDay(subDays(new Date(), 1))
  }
  return undefined
}

// ─── Month helpers ───────────────────────────────────────────

export const monthEquals = (a: TMonth, b: TMonth): boolean =>
  a.year === b.year && a.month === b.month

export const monthIsBefore = (a: TMonth, b: TMonth): boolean =>
  a.year < b.year || (a.year === b.year && a.month < b.month)

export const monthIsAfter = (a: TMonth, b: TMonth): boolean =>
  a.year > b.year || (a.year === b.year && a.month > b.month)

export const monthInRange = (start: TMonth, m: TMonth, end: TMonth): boolean =>
  monthIsAfter(m, start) && monthIsBefore(m, end)

export const dayToMonth = (d: TDay): TMonth => ({
  year: d.year,
  month: d.month,
})

export const monthFirstDay = (m: TMonth): TDay => ({
  year: m.year,
  month: m.month,
  day: 1,
})

export const monthLastDay = (m: TMonth): TDay => {
  const d = endOfMonth(new Date(m.year, m.month - 1, 1))
  return dateToDay(d)
}

const MONTH_NAMES_SHORT = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
]

export const monthShortName = (m: TMonth): string =>
  MONTH_NAMES_SHORT[m.month - 1] ?? ''

export const currentMonth = (): TMonth => {
  const d = new Date()
  return {year: d.getFullYear(), month: d.getMonth() + 1}
}

export const monthsForYear = (year: number): TMonth[] =>
  Array.from({length: 12}, (_, i) => ({year, month: i + 1}))

// ─── Named date ranges ──────────────────────────────────────

const quarterLabel = (delta: number) => {
  const q = addQuarters(startOfQuarter(new Date()), delta)
  return `(Q${getQuarter(q)} ${getYear(q)})`
}

/** Computed fresh each call so quarter labels stay correct across boundaries. */
export const getDateRangeLabels = (): Record<NamedDateRange, string> => ({
  [NamedDateRange.CUSTOM_DATE_RANGE]: 'Custom',
  [NamedDateRange.THIS_WEEK]: 'This week',
  [NamedDateRange.THIS_MONTH]: 'This month',
  [NamedDateRange.THIS_YEAR]: 'This year',
  [NamedDateRange.LAST_WEEK]: 'Last week',
  [NamedDateRange.LAST_MONTH]: 'Last month',
  [NamedDateRange.LAST_YEAR]: 'Last year',
  [NamedDateRange.LAST_30_DAYS]: 'Last 30 days',
  [NamedDateRange.LAST_90_DAYS]: 'Last 90 days',
  [NamedDateRange.LAST_6_MONTHS]: 'Last 6 months',
  [NamedDateRange.CURRENT_QUARTER]: `This quarter ${quarterLabel(0)}`,
  [NamedDateRange.PREVIOUS_QUARTER]: `Last quarter ${quarterLabel(-1)}`,
  [NamedDateRange.ALL_TIME]: 'All time',
})

export const presetToDayRange = (
  range: NamedDateRange,
  firstDay: TDay,
  lastDay: TDay,
): TDayRange | undefined => {
  const t = new Date()
  const map: Partial<Record<NamedDateRange, {start: Date; end: Date}>> = {
    [NamedDateRange.THIS_WEEK]: {
      start: startOfWeek(t),
      end: endOfWeek(t),
    },
    [NamedDateRange.THIS_MONTH]: {
      start: startOfMonth(t),
      end: endOfMonth(t),
    },
    [NamedDateRange.THIS_YEAR]: {
      start: startOfYear(t),
      end: endOfYear(t),
    },
    [NamedDateRange.LAST_WEEK]: {
      start: startOfWeek(subWeeks(t, 1)),
      end: endOfWeek(subWeeks(t, 1)),
    },
    [NamedDateRange.LAST_MONTH]: {
      start: startOfMonth(subMonths(t, 1)),
      end: endOfMonth(subMonths(t, 1)),
    },
    [NamedDateRange.LAST_YEAR]: {
      start: startOfYear(subYears(t, 1)),
      end: endOfYear(subYears(t, 1)),
    },
    [NamedDateRange.LAST_30_DAYS]: {
      start: subDays(t, 30),
      end: t,
    },
    [NamedDateRange.LAST_90_DAYS]: {
      start: subDays(t, 90),
      end: t,
    },
    [NamedDateRange.LAST_6_MONTHS]: {
      start: subMonths(t, 6),
      end: t,
    },
    [NamedDateRange.CURRENT_QUARTER]: {
      start: startOfQuarter(t),
      end: endOfQuarter(startOfQuarter(t)),
    },
    [NamedDateRange.PREVIOUS_QUARTER]: {
      start: addQuarters(startOfQuarter(t), -1),
      end: endOfQuarter(addQuarters(startOfQuarter(t), -1)),
    },
    [NamedDateRange.ALL_TIME]: {
      start: dayToDate(firstDay),
      end: dayToDate(lastDay),
    },
  }

  const entry = map[range]
  if (!entry) {
    return undefined
  }

  return {
    startDay: dateToDay(entry.start),
    endDay: dateToDay(entry.end),
  }
}

export const inferNamedRange = (
  range: TDayRange,
  firstDay: TDay,
  lastDay: TDay,
): NamedDateRange => {
  const candidates = Object.values(NamedDateRange).filter(
    r => r !== NamedDateRange.CUSTOM_DATE_RANGE,
  )

  for (const candidate of candidates) {
    const preset = presetToDayRange(candidate, firstDay, lastDay)
    if (
      preset &&
      isSameDay(dayToDate(range.startDay), dayToDate(preset.startDay)) &&
      isSameDay(dayToDate(range.endDay), dayToDate(preset.endDay))
    ) {
      return candidate
    }
  }

  return NamedDateRange.CUSTOM_DATE_RANGE
}
