/**
 * Design System — DSPhoneInput utilities
 * Migrated from mercury-web/src/design-system/DSPhoneInput/utils.ts
 *
 * Stripped: ramda isNil (replaced with == null checks).
 */
import parsePhoneNumberFromString, {AsYouType} from 'libphonenumber-js'
import type {TCountryCodeWithPhoneSupport} from './types'

/**
 * Attempts to extract the country from a given phone number.
 * Returns null if parsing fails or no country can be identified.
 */
export const getCountryFromPhoneNumber = (
  phoneNumberText: string,
  allowedCountries: TCountryCodeWithPhoneSupport[] | undefined,
): TCountryCodeWithPhoneSupport | null => {
  const maybePhoneNumber = parsePhoneNumberFromString(phoneNumberText)

  if (
    maybePhoneNumber?.country &&
    (!allowedCountries ||
      allowedCountries.includes(
        maybePhoneNumber.country as TCountryCodeWithPhoneSupport,
      ))
  ) {
    return maybePhoneNumber.country as TCountryCodeWithPhoneSupport
  }

  return null
}

/**
 * Gets the initial country that the phone input should
 * default to on mount.
 */
export const pickInitialCountry = (
  maybePhoneNumberText: string | undefined,
  preferredCountry: TCountryCodeWithPhoneSupport | undefined,
  allowedCountries: TCountryCodeWithPhoneSupport[] | undefined,
): TCountryCodeWithPhoneSupport => {
  if (maybePhoneNumberText != null) {
    const initialCountry = getCountryFromPhoneNumber(
      maybePhoneNumberText,
      allowedCountries,
    )
    if (initialCountry != null) {
      return initialCountry
    }
  }

  if (
    preferredCountry != null &&
    (!allowedCountries || allowedCountries.includes(preferredCountry))
  ) {
    return preferredCountry
  }

  if (
    !allowedCountries ||
    allowedCountries[0] == null ||
    allowedCountries.includes('US')
  ) {
    return 'US'
  }

  return allowedCountries[0]
}

/**
 * Fancy-formats a phone number string. NANP numbers (+1) get
 * the familiar parentheses-and-dashes format; others use the
 * default international format.
 */
export const formatNumber = (phoneNumberText: string) => {
  const maybeParsed = parsePhoneNumberFromString(phoneNumberText)

  if (maybeParsed?.countryCallingCode === '1') {
    return '+1 ' + new AsYouType('US').input(phoneNumberText.slice(2))
  }

  return new AsYouType().input(phoneNumberText)
}

/**
 * Counts how many digit characters appear before the cursor
 * position in the input value.
 */
export const countDigitsBeforeCursor = (inputValue: string, cursorIndex: number) => {
  let numDigits = 0
  for (let i = 0; i < cursorIndex; i++) {
    const ch = inputValue[i]
    if (ch && !isNaN(parseInt(ch, 10))) {
      numDigits++
    }
  }
  return numDigits
}

/**
 * Given a formatted input value and a target number of digits
 * before the cursor, calculates where to place the cursor.
 */
export const calculateCursorPosition = (
  inputValue: string,
  digitsBeforeCursor: number,
) => {
  const maxIndex = inputValue.length - 1
  let numDigits = 0

  for (let i = 0; i <= maxIndex; i++) {
    const ch = inputValue[i]
    if (ch && !isNaN(parseInt(ch, 10))) {
      if (digitsBeforeCursor === 0) {
        return i
      }
      numDigits++
      if (digitsBeforeCursor === numDigits) {
        return i + 1
      }
    }
  }

  return maxIndex
}
