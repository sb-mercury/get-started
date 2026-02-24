/**
 * Country name mappings for DSPhoneInput.
 * Inlined from mercury-web's ~/data/countries to avoid deep
 * dependency chains. Only countries supported by libphonenumber-js
 * are included.
 */
import {
  getCountries,
  getCountryCallingCode,
  isSupportedCountry,
} from 'libphonenumber-js'
import type {TCountryCodeWithPhoneSupport} from './types'

/**
 * Display names for countries, using the browser's Intl API.
 * Falls back to the country code if Intl is unavailable.
 */
const displayNames = new Intl.DisplayNames(['en'], {
  type: 'region',
})

export const countryNames: Record<TCountryCodeWithPhoneSupport, string> =
  Object.fromEntries(
    getCountries().map(code => [code, displayNames.of(code) ?? code]),
  ) as Record<TCountryCodeWithPhoneSupport, string>

/** Alias used by mercury-web — identical to countryNames here. */
export const shorterCountryNames = countryNames

/**
 * All country codes that have phone support, sorted
 * alphabetically by display name.
 */
export const defaultCountries: TCountryCodeWithPhoneSupport[] = (
  getCountries().filter(c => isSupportedCountry(c)) as TCountryCodeWithPhoneSupport[]
).sort((a, b) => countryNames[a].localeCompare(countryNames[b]))

/**
 * Remove diacritics from a string for fuzzy matching.
 */
export const removeDiacritics = (str: string) =>
  str.normalize('NFD').replace(/[\u0300-\u036f]/g, '')

/**
 * Check whether a country code matches a search query by name
 * or dialing code.
 */
export const countryCodeMatchesQuery = (
  country: TCountryCodeWithPhoneSupport,
  query: string,
) => {
  const lowerName = countryNames[country].toLowerCase()
  return (
    lowerName.includes(query) ||
    removeDiacritics(lowerName).includes(query) ||
    ('+' + getCountryCallingCode(country)).includes(query)
  )
}

/**
 * Filter a list of countries by query, excluding specified codes.
 */
export const filterCountries = (
  countries: TCountryCodeWithPhoneSupport[],
  query: string,
  excludedCountries: TCountryCodeWithPhoneSupport[] = [],
) => {
  if (query === '') {
    return countries.filter(c => !excludedCountries.includes(c))
  }
  return countries.filter(
    c => !excludedCountries.includes(c) && countryCodeMatchesQuery(c, query),
  )
}

/**
 * Guess the user's country from their browser locale.
 */
export const guessUserCountryCode = (): TCountryCodeWithPhoneSupport => {
  const parts = navigator.language.split('-')
  const maybe = (parts[1] ?? navigator.language).toUpperCase()
  return maybe as TCountryCodeWithPhoneSupport
}
