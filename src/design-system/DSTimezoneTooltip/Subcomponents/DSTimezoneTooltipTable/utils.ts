import {formatInTimeZone} from 'date-fns-tz'

/**
 * Gets the timezone shorthand for a particular timezone.
 * E.g. "Pacific/Honolulu" → "HST"
 *
 * Note: uses the device locale, so "Europe/Paris" may
 * show "CEST" in Europe but "GMT+2" in the US.
 */
export const getAbbreviatedTimezone = (timezoneNameLong: string): string => {
  return formatInTimeZone(new Date(), timezoneNameLong, 'z')
}
