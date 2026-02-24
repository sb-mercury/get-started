/**
 * Design System — DSTimezoneTooltipTable
 * Migrated from mercury-web/src/design-system/DSTimezoneTooltip/
 * Subcomponents/DSTimezoneTooltipTable/
 *
 * Stripped: R.uniqBy → inline dedup, newDate() → new Date(),
 * getDeviceTimezone() → inlined, toSentenceCase → inlined.
 */
import {formatDistanceStrict} from 'date-fns'
import {formatInTimeZone, getTimezoneOffset} from 'date-fns-tz'
import {getAbbreviatedTimezone} from './utils'
import styles from './DSTimezoneTooltipTable.module.css'

// ---------------------------------------------------------------
// Types
// ---------------------------------------------------------------

export type TDateAndTimeFormat = {
  /** @default 'h:mm a' */
  timeFormat?: string
  /** @default 'MMM d, yyyy' */
  dateFormat?: string
}

export type TTimezoneOption = {
  /**
   * IANA timezone identifier.
   * List: https://en.wikipedia.org/wiki/List_of_tz_database_time_zones
   */
  timezone: string
  /** Optional description shown next to the abbreviation. */
  description?: string
}

type TTooltipTableEntry = {
  timezoneAbbreviation: string
  timezoneOffset: number
} & TTimezoneOption

export interface ITimezoneTooltipTableBaseProps {
  /** The datetime to convert and display. */
  datetime: Date

  /** Show device time in the table. */
  showDeviceTime?: boolean

  /** Show UTC time in the table. */
  showUtcTime?: boolean

  /** Additional timezones. Duplicates are removed. */
  additionalTimezones?: Array<TTimezoneOption>

  /** Timezone to appear first (must be in additionalTimezones). */
  defaultTimezone?: string

  /** Custom date/time format. */
  datetimeFormat?: TDateAndTimeFormat

  /** Custom table width (valid CSS value). */
  width?: string

  /** Hide relative time row. */
  hideRelativeTime?: boolean
}

// ---------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------

/** Capitalise the first letter of a string. */
const toSentenceCase = (input: string): string => {
  if (input.length === 0) {
    return input
  }
  return input.charAt(0).toUpperCase() + input.slice(1)
}

/** Get the user's IANA device timezone. */
const getDeviceTimezone = (): string => {
  const {timeZone} = new Intl.DateTimeFormat().resolvedOptions()
  if (timeZone === 'Etc/Unknown') {
    return 'UTC'
  }
  return timeZone
}

/** Deduplicate timezone options by abbreviation. */
const uniqByAbbreviation = (
  options: Array<TTimezoneOption>,
): Array<TTimezoneOption> => {
  const seen = new Set<string>()
  const result: Array<TTimezoneOption> = []
  for (const option of options) {
    const abbr = getAbbreviatedTimezone(option.timezone)
    if (!seen.has(abbr)) {
      seen.add(abbr)
      result.push(option)
    }
  }
  return result
}

// ---------------------------------------------------------------
// Constants
// ---------------------------------------------------------------

const TABLE_HEADER_TIMEZONE_ABBREVIATION = 'Timezone'
const TABLE_HEADER_TIMEZONE_DESCRIPTION = 'Description'
const TABLE_HEADER_DATE = 'Date'
const TABLE_HEADER_TIME = 'Time'

// ---------------------------------------------------------------
// Component
// ---------------------------------------------------------------

const DSTimezoneTooltipTable = ({
  datetime,
  showDeviceTime = true,
  showUtcTime = true,
  hideRelativeTime = false,
  additionalTimezones = [],
  defaultTimezone,
  width,
  datetimeFormat,
}: ITimezoneTooltipTableBaseProps) => {
  const defaultDateFormat = 'MMM d, yyyy'
  const defaultTimeFormat = 'h:mm a'

  const deviceTimezoneEntry: TTimezoneOption = {
    timezone: getDeviceTimezone(),
    description: 'Device time',
  }

  const firstTableEntryTimezone =
    (defaultTimezone &&
      additionalTimezones.find(item => item.timezone === defaultTimezone)) ||
    deviceTimezoneEntry

  const timezones = uniqByAbbreviation([
    ...(showUtcTime ? [{timezone: 'UTC'}] : []),
    ...(showDeviceTime ? [deviceTimezoneEntry] : []),
    ...additionalTimezones,
  ])

  const timezoneTableData: Array<TTooltipTableEntry> = timezones
    .map(timezoneOption => ({
      ...timezoneOption,
      timezoneAbbreviation: getAbbreviatedTimezone(timezoneOption.timezone),
      timezoneOffset: getTimezoneOffset(timezoneOption.timezone),
    }))
    .sort((entry1, entry2) => {
      if (
        entry1.timezone === firstTableEntryTimezone.timezone &&
        entry1.description === firstTableEntryTimezone.description
      ) {
        return -1
      }

      if (
        entry2.timezone === firstTableEntryTimezone.timezone &&
        entry2.description === firstTableEntryTimezone.description
      ) {
        return 1
      }

      return entry1.timezoneOffset - entry2.timezoneOffset
    })

  const relativeTimeString = !hideRelativeTime
    ? toSentenceCase(
        formatDistanceStrict(datetime, new Date(), {
          addSuffix: true,
        }),
      )
    : null

  return (
    <div style={{width}} className={styles.tooltip}>
      <table>
        <caption className={styles.tableHead}>Timezone Conversion</caption>
        <thead className={styles.tableHead}>
          <tr>
            <th align="left" scope="col">
              {TABLE_HEADER_TIMEZONE_ABBREVIATION}
            </th>
            <th align="left" scope="col">
              {TABLE_HEADER_TIMEZONE_DESCRIPTION}
            </th>
            <th align="left" scope="col">
              {TABLE_HEADER_DATE}
            </th>
            <th align="left" scope="col">
              {TABLE_HEADER_TIME}
            </th>
          </tr>
        </thead>
        <tbody>
          {timezoneTableData.map(({timezoneAbbreviation, timezone, description}) => (
            <tr key={timezoneAbbreviation} className={styles.tableRow}>
              {description ? (
                <>
                  <td>{timezoneAbbreviation}</td>
                  <td className={styles.absorbingCell}>{description}</td>
                </>
              ) : (
                <td colSpan={2}>{timezoneAbbreviation}</td>
              )}
              <td className={styles.dateColumn}>
                {formatInTimeZone(
                  datetime,
                  timezone,
                  datetimeFormat?.dateFormat ?? defaultDateFormat,
                )}
              </td>
              <td className={styles.timeColumn}>
                {formatInTimeZone(
                  datetime,
                  timezone,
                  datetimeFormat?.timeFormat ?? defaultTimeFormat,
                )}
              </td>
            </tr>
          ))}
          {relativeTimeString && (
            <tr className={styles.tableRow}>
              <td colSpan={2}>Relative</td>
              <td colSpan={2} className={styles.relativeTimeColumn}>
                {relativeTimeString}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}

DSTimezoneTooltipTable.displayName = 'DSTimezoneTooltipTable'

export default DSTimezoneTooltipTable
