/**
 * Design System — DSTimezoneTooltip
 * Migrated from mercury-web/src/design-system/DSTimezoneTooltip/
 *
 * Displays a datetime with a tooltip containing timezone
 * conversion information. Uses DSTooltip directly (rather
 * than DSTooltipHint) to support custom tooltipBubble
 * styling for the table.
 *
 * Stripped: dataTestId.
 */
import DSText from '@/design-system/DSText/DSText'
import type {DSTextSize} from '@/design-system/DSText/DSText'
import DSTooltip from '@/design-system/DSTooltip/DSTooltip'
import type {TDSTooltipPlacement} from '@/design-system/DSTooltip/types'
import type {TDSTextColorName} from '@/design-system/tokens/colors/semantic'
import {colorNameToVar} from '@/design-system/tokens/colors/utils'
import {formatInTimeZone} from 'date-fns-tz'
import type {
  TDateAndTimeFormat,
  TTimezoneOption,
} from './Subcomponents/DSTimezoneTooltipTable/DSTimezoneTooltipTable'
import DSTimezoneTooltipTable from './Subcomponents/DSTimezoneTooltipTable/DSTimezoneTooltipTable'
import styles from './DSTimezoneTooltip.module.css'

export interface ITimezoneTooltipBaseProps {
  /** The datetime to display. */
  datetime: Date

  /**
   * Format of the datetime in the tooltip anchor.
   * Uses date-fns formatting tokens.
   */
  datetimeFormat?: string

  /**
   * IANA timezone (e.g. "America/Los_Angeles").
   * A Date object is in UTC by default; set this to
   * display in a specific timezone.
   */
  timezone: string

  /** Colour of the datetime text. Inherits by default. */
  color?: TDSTextColorName

  /** Size of the datetime text. Inherits by default. */
  size?: DSTextSize

  /** Show the user's device time in the tooltip table. */
  showDeviceTime?: boolean

  /** Show UTC time in the tooltip table. */
  showUtcTime?: boolean

  /** Additional timezones to display. */
  additionalTimezones?: Array<TTimezoneOption>

  /**
   * Timezone to show first in the tooltip table.
   * Must appear in `additionalTimezones`.
   */
  defaultTimezone?: string

  /** Format of date and time in the tooltip table. */
  tooltipDatetimeFormat?: TDateAndTimeFormat

  /** Tooltip placement. */
  tooltipPosition?: TDSTooltipPlacement

  /**
   * Custom tooltip width (valid CSS value).
   * Useful when labels are long and need wrapping.
   */
  tooltipWidth?: string

  /** Hide relative time (e.g. "13 minutes ago"). */
  hideRelativeTime?: boolean

  /** Open the tooltip by default (useful for demos). */
  defaultOpen?: boolean
}

const DSTimezoneTooltip = ({
  datetime,
  defaultOpen = false,
  size,
  color,
  timezone,
  datetimeFormat,
  defaultTimezone,
  additionalTimezones = [],
  showDeviceTime = true,
  showUtcTime = true,
  hideRelativeTime = false,
  tooltipPosition = 'right',
  tooltipDatetimeFormat,
  tooltipWidth,
}: ITimezoneTooltipBaseProps) => {
  const defaultFormat = 'MMM d, yyyy h:mm a'
  const formatToUse = datetimeFormat || defaultFormat

  const displayTZ: TTimezoneOption = {timezone}
  const allTimezones: Array<TTimezoneOption> = [displayTZ].concat(
    additionalTimezones,
  )

  const formattedLabel = formatInTimeZone(datetime, timezone, formatToUse)

  return (
    <DSTooltip
      defaultOpen={defaultOpen}
      tooltipPlacement={tooltipPosition}
      classNames={{
        tooltipAnchor: styles.tooltipAnchor,
        tooltipBubble: styles.tooltipBubble,
      }}
      tooltipText={
        <DSTimezoneTooltipTable
          datetime={datetime}
          showDeviceTime={showDeviceTime}
          showUtcTime={showUtcTime}
          hideRelativeTime={hideRelativeTime}
          additionalTimezones={allTimezones}
          defaultTimezone={defaultTimezone}
          datetimeFormat={tooltipDatetimeFormat}
          width={tooltipWidth}
        />
      }
    >
      <span tabIndex={0}>
        <DSText
          tag="span"
          size={size}
          style={color ? {color: colorNameToVar(color)} : undefined}
        >
          {formattedLabel}
        </DSText>
      </span>
    </DSTooltip>
  )
}

DSTimezoneTooltip.displayName = 'DSTimezoneTooltip'

export default DSTimezoneTooltip
