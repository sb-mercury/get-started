/**
 * Design System — DSDateRangeSelector Types
 * Simplified from mercury-web. Replaces Day class with plain dates.
 */

/** A simple day represented as year/month/day. */
export type TDay = {
  year: number
  /** 1-based month (January = 1, December = 12). */
  month: number
  day: number
}

export type TDayRange = {
  startDay: TDay
  endDay: TDay
}

export type TMonth = {
  year: number
  /** 1-based month (January = 1, December = 12). */
  month: number
}

/** Named presets for date ranges. Simplified subset. */
export const NamedDateRange = {
  CUSTOM_DATE_RANGE: 'CustomDateRange',
  THIS_WEEK: 'ThisWeek',
  THIS_MONTH: 'ThisMonth',
  THIS_YEAR: 'ThisYear',
  LAST_WEEK: 'LastWeek',
  LAST_MONTH: 'LastMonth',
  LAST_YEAR: 'LastYear',
  LAST_30_DAYS: 'Last30Days',
  LAST_90_DAYS: 'Last90Days',
  LAST_6_MONTHS: 'Last6Months',
  CURRENT_QUARTER: 'CurrentQuarter',
  PREVIOUS_QUARTER: 'PreviousQuarter',
  ALL_TIME: 'AllTime',
} as const

export type NamedDateRange = (typeof NamedDateRange)[keyof typeof NamedDateRange]

export type TDSDateRangeSelectorProps = {
  /** Initial date range to display. */
  initialDayRange: TDayRange
  /** Earliest selectable day. */
  earliestSelectableDay: TDay
  /** Latest selectable day. Defaults to today. */
  latestSelectableDay?: TDay
  /** Callback when a valid date range is applied. */
  applyDayRange: (
    startDay?: TDay,
    endDay?: TDay,
    dateRangeName?: NamedDateRange,
  ) => void
  /** Label above the combobox. */
  label?: string
  /** Help text below the combobox. */
  helpText?: string
  /** When true, future dates are allowed. */
  allowFutureDates?: boolean
}
