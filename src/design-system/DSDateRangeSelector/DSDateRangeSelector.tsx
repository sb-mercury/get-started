/**
 * Design System — DSDateRangeSelector
 * Migrated from mercury-web/src/design-system/DSDateRangeSelector/
 *
 * Major simplifications:
 * - Removed ProvideForm framework → manages own state
 * - Removed Day/Month classes → plain TDay/TMonth objects
 * - Removed parsimmon parser → simple date parsing
 * - Removed DSComboboxForForm/DSTextInputForForm → direct components
 * - Uses date-fns directly
 */

import DSCombobox from '@/design-system/DSCombobox/DSCombobox'
import DSText from '@/design-system/DSText/DSText'
import DSTextInput from '@/design-system/DSTextInput/DSTextInput'
import {recordKeys} from '@/utils/Record'
import {useCallback, useMemo, useRef, useState} from 'react'
import type {TDSCalendarMonthPickerRef} from './Subcomponents/DSCalendarMonthPicker/DSCalendarMonthPicker'
import DSCalendarMonthPicker from './Subcomponents/DSCalendarMonthPicker/DSCalendarMonthPicker'
import type {TDay, TDSDateRangeSelectorProps, TMonth} from './types'
import {NamedDateRange} from './types'
import {
  dayClamp,
  dayIsAfter,
  dayIsBefore,
  dayToMonth,
  formatDay,
  getDateRangeLabels,
  inferNamedRange,
  monthFirstDay,
  monthLastDay,
  parseDate,
  presetToDayRange,
  today,
} from './utils'
import styles from './DSDateRangeSelector.module.css'

const DSDateRangeSelector = ({
  initialDayRange,
  applyDayRange,
  earliestSelectableDay,
  latestSelectableDay,
  allowFutureDates = false,
  label,
  helpText,
}: TDSDateRangeSelectorProps) => {
  const todayRef = useRef(today())
  const todayDay = todayRef.current
  const latestDefault = latestSelectableDay ?? todayDay
  const effectiveLatest =
    !allowFutureDates && dayIsAfter(latestDefault, todayDay)
      ? todayDay
      : latestDefault

  const clamp = useCallback(
    (d: TDay) => dayClamp(earliestSelectableDay, d, effectiveLatest),
    [earliestSelectableDay, effectiveLatest],
  )

  const initialStart = clamp(initialDayRange.startDay)
  const initialEnd = clamp(initialDayRange.endDay)

  const [startDay, setStartDay] = useState<TDay>(initialStart)
  const [endDay, setEndDay] = useState<TDay>(initialEnd)
  const [startText, setStartText] = useState(formatDay(initialStart))
  const [endText, setEndText] = useState(formatDay(initialEnd))
  const [passEndToCalendar, setPassEndToCalendar] = useState(true)
  const [selectedRange, setSelectedRange] = useState<NamedDateRange>(
    inferNamedRange(
      {startDay: initialStart, endDay: initialEnd},
      earliestSelectableDay,
      effectiveLatest,
    ),
  )

  const calendarRef = useRef<TDSCalendarMonthPickerRef | null>(null)

  const comboboxOptions = useMemo(() => {
    const labels = getDateRangeLabels()
    const allRanges = recordKeys(labels)
    return allRanges
      .filter(key => {
        if (key === NamedDateRange.CUSTOM_DATE_RANGE) {
          return true
        }
        const preset = presetToDayRange(key, earliestSelectableDay, effectiveLatest)
        return preset !== undefined
      })
      .map(key => ({label: labels[key], value: key}))
  }, [earliestSelectableDay, effectiveLatest])

  const applyRange = useCallback(
    (start: TDay, end: TDay, rangeName: NamedDateRange) => {
      const cStart = clamp(start)
      const cEnd = clamp(end)
      setStartDay(cStart)
      setEndDay(cEnd)
      setStartText(formatDay(cStart))
      setEndText(formatDay(cEnd))
      setPassEndToCalendar(true)
      setSelectedRange(rangeName)
      applyDayRange(cStart, cEnd, rangeName)
    },
    [clamp, applyDayRange],
  )

  const handleSelectNamedRange = useCallback(
    (range: NamedDateRange) => {
      if (range === NamedDateRange.CUSTOM_DATE_RANGE) {
        setSelectedRange(range)
        return
      }
      if (range === NamedDateRange.ALL_TIME) {
        setSelectedRange(range)
        applyDayRange(undefined, undefined)
        return
      }
      const preset = presetToDayRange(range, earliestSelectableDay, effectiveLatest)
      if (preset) {
        applyRange(preset.startDay, preset.endDay, range)
      }
    },
    [earliestSelectableDay, effectiveLatest, applyRange, applyDayRange],
  )

  const handleStartBlur = useCallback(() => {
    const parsed = parseDate(startText.trim())
    if (parsed) {
      let clampedStart = clamp(parsed)
      // Ensure start <= end
      if (dayIsAfter(clampedStart, endDay)) {
        clampedStart = endDay
      }
      setStartDay(clampedStart)
      setStartText(formatDay(clampedStart))

      const newRange = inferNamedRange(
        {startDay: clampedStart, endDay: endDay},
        earliestSelectableDay,
        effectiveLatest,
      )
      setSelectedRange(newRange)
      applyDayRange(clampedStart, endDay, newRange)
      calendarRef.current?.scrollCalendarToYearOnLeftSide(clampedStart.year)
    } else {
      // Revert to current valid state on invalid input
      setStartText(formatDay(startDay))
    }
  }, [
    startText,
    startDay,
    clamp,
    endDay,
    earliestSelectableDay,
    effectiveLatest,
    applyDayRange,
  ])

  const handleEndBlur = useCallback(() => {
    const parsed = parseDate(endText.trim())
    if (parsed) {
      let clampedEnd = clamp(parsed)
      // Ensure end >= start
      if (dayIsBefore(clampedEnd, startDay)) {
        clampedEnd = startDay
      }
      setEndDay(clampedEnd)
      setEndText(formatDay(clampedEnd))

      const newRange = inferNamedRange(
        {startDay: startDay, endDay: clampedEnd},
        earliestSelectableDay,
        effectiveLatest,
      )
      setSelectedRange(newRange)
      applyDayRange(startDay, clampedEnd, newRange)
      calendarRef.current?.scrollCalendarToYearOnRightSide(clampedEnd.year)
    } else {
      // Revert to current valid state on invalid input
      setEndText(formatDay(endDay))
    }
  }, [
    endText,
    endDay,
    clamp,
    startDay,
    earliestSelectableDay,
    effectiveLatest,
    applyDayRange,
  ])

  const handleCalendarSelect = useCallback(
    (monthRange: {start: TMonth; end?: TMonth}) => {
      const sDay = clamp(monthFirstDay(monthRange.start))
      const eDay = clamp(
        monthRange.end
          ? monthLastDay(monthRange.end)
          : monthLastDay(monthRange.start),
      )

      setStartDay(sDay)
      setEndDay(eDay)
      setStartText(formatDay(sDay))
      setEndText(formatDay(eDay))
      setPassEndToCalendar(monthRange.end !== undefined)

      const rangeName = inferNamedRange(
        {startDay: sDay, endDay: eDay},
        earliestSelectableDay,
        effectiveLatest,
      )
      setSelectedRange(rangeName)
      applyDayRange(sDay, eDay, rangeName)
    },
    [clamp, earliestSelectableDay, effectiveLatest, applyDayRange],
  )

  return (
    <div className={styles.container}>
      <section className={styles.rangePickerSection}>
        <DSCombobox<NamedDateRange>
          label={label ?? 'Date range'}
          helpText={helpText}
          options={comboboxOptions}
          value={selectedRange}
          onChange={handleSelectNamedRange}
          variant={{type: 'single-select'}}
        />
      </section>

      <section className={styles.toFromSection}>
        <div className={styles.toFromInputWrapper}>
          <DSTextInput
            label="From"
            value={startText}
            onChange={e => setStartText(e.target.value)}
            onBlur={handleStartBlur}
            autoComplete="off"
            placeholder="Start date"
          />
        </div>

        <DSText className={styles.dash} color="text-tertiary" size="label">
          –
        </DSText>

        <div className={styles.toFromInputWrapper}>
          <DSTextInput
            label="To"
            value={endText}
            onChange={e => setEndText(e.target.value)}
            onBlur={handleEndBlur}
            autoComplete="off"
            placeholder="End date"
          />
        </div>
      </section>

      <section className={styles.calendarSection}>
        <DSCalendarMonthPicker
          ref={calendarRef}
          allowFutureMonths={allowFutureDates}
          minimumYear={earliestSelectableDay.year}
          minimumMonth={earliestSelectableDay.month}
          maximumYear={effectiveLatest.year}
          maximumMonth={effectiveLatest.month}
          selectedStartMonth={dayToMonth(startDay)}
          selectedEndMonth={passEndToCalendar ? dayToMonth(endDay) : undefined}
          setStartAndEndMonths={handleCalendarSelect}
        />
      </section>
    </div>
  )
}

export default DSDateRangeSelector
