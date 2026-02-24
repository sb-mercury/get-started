/**
 * Design System — DSAccountSelector constants.
 * Migrated from mercury-web. Stripped: TBankIdentifier API type dependency.
 */
import type {BankIdentifier} from './types'

export const bankToHuman: Record<BankIdentifier, string> = {
  mercury: 'Mercury',
  siliconValleyBank: 'Silicon Valley Bank',
  firstRepublic: 'First Republic',
  citi: 'Citi',
  chase: 'Chase',
  wellsFargo: 'Wells Fargo',
  bankOfAmerica: 'Bank of America',
  capitalOne: 'Capital One',
  americanExpress: 'American Express',
  payPal: 'PayPal',
  charlesSchwab: 'Charles Schwab',
  azlo: 'Azlo',
  ally: 'Ally',
  usaa: 'USAA',
  tdBank: 'TD Bank',
  simple: 'Simple',
  usBank: 'US Bank',
  chime: 'Chime',
  navyFederalCU: 'Navy Federal Credit Union',
  novo: 'Novo',
  wise: 'Wise',
  brex: 'Brex',
  otherBank: 'Some Bank',
}
