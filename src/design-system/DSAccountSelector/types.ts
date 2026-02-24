/** Design System — DSAccountSelector types. Migrated from mercury-web. */

/**
 * Bank identifiers for external accounts.
 * 'mercury' is handled separately — these are non-Mercury banks.
 */
export type BankIdentifier =
  | 'mercury'
  | 'siliconValleyBank'
  | 'firstRepublic'
  | 'citi'
  | 'chase'
  | 'wellsFargo'
  | 'bankOfAmerica'
  | 'capitalOne'
  | 'americanExpress'
  | 'payPal'
  | 'charlesSchwab'
  | 'azlo'
  | 'ally'
  | 'usaa'
  | 'tdBank'
  | 'simple'
  | 'usBank'
  | 'chime'
  | 'navyFederalCU'
  | 'novo'
  | 'wise'
  | 'brex'
  | 'otherBank'

export type BankIdentifierExceptMercury = Exclude<BankIdentifier, 'mercury'>

/**
 * Simplified account type for the prototype.
 * In mercury-web this would be AllAccountTypes with accountLabelPieces(),
 * transactionPartyId, bank, etc.
 */
export interface AccountSelectorAccount {
  /** Unique identifier for this account (maps to transactionPartyId). */
  id: string

  /** Display name for the account (e.g. "Mercury Checking"). */
  title: string

  /** Optional secondary tag (e.g. "Operating" or last 4 digits). */
  tag?: string

  /** Optional balance string (e.g. "$12,345.67"). */
  balance?: string

  /** Which bank this account belongs to. */
  bank: BankIdentifier

  /** Whether this is an external (non-Mercury) depository account. */
  isExternal?: boolean
}
