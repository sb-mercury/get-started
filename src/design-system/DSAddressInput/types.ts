/**
 * Migrated from mercury-web/src/design-system/DSAddressInput/types.ts
 *
 * Simplified for prototype: removed OmitStrict (type-zoo),
 * TAddressWithoutName (API types), and TCountryCode (data/countries).
 * Uses plain string types instead.
 */

/**
 * A parsed address returned by the address input.
 *
 * In the prototype, all fields are simple strings.
 * Fields that could not be determined are set to empty string.
 */
export interface TAddress {
  address1: string
  address2: string
  city: string
  state: string
  postalCode: string
  country: string
}

/**
 * The address returned by DSAddressInput can have blank fields,
 * since autocomplete may not resolve every part of the address.
 */
export type TAddressCanBeBlank = TAddress
