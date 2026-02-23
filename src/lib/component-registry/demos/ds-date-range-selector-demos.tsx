import DSDateRangeSelector from '@/design-system/DSDateRangeSelector/DSDateRangeSelector'
import type {TDay, TDayRange} from '@/design-system/DSDateRangeSelector/types'
import DSText from '@/design-system/DSText/DSText'
import {useState} from 'react'

const jan1 = (): TDay => ({year: 2024, month: 1, day: 1})
const todayDay = (): TDay => {
  const d = new Date()
  return {
    year: d.getFullYear(),
    month: d.getMonth() + 1,
    day: d.getDate(),
  }
}

export const DSDateRangeSelectorDefaultDemo = () => {
  const [range, setRange] = useState<TDayRange>({
    startDay: {year: 2025, month: 1, day: 1},
    endDay: todayDay(),
  })

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 24,
      }}
    >
      <div>
        <DSText size="body-default-demi" tag="p">
          Default
        </DSText>
        <div style={{marginTop: 8}}>
          <DSDateRangeSelector
            label="Date range"
            initialDayRange={range}
            earliestSelectableDay={jan1()}
            applyDayRange={(start, end) => {
              if (start && end) {
                setRange({startDay: start, endDay: end})
              }
            }}
          />
        </div>
      </div>

      <div style={{marginTop: 16}}>
        <DSText size="body-secondary" color="text-tertiary">
          Selected: {range.startDay.month}/{range.startDay.day}/{range.startDay.year}{' '}
          – {range.endDay.month}/{range.endDay.day}/{range.endDay.year}
        </DSText>
      </div>
    </div>
  )
}
