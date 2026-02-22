/**
 * Design System — Payment Card Icon Component
 * Migrated from mercury-web/src/design-system/DSPaymentCardIcon/
 *
 * Renders actual SVG card artwork inline. Debit cards use
 * `currentColor` in their stroke, which is set via CSS.
 */
import creditPhysicalLarge from '@/icons/cards/payment-card-icons/credit-physical-large.svg?raw'
import creditPhysicalSmall from '@/icons/cards/payment-card-icons/credit-physical-small.svg?raw'
import creditVirtualLarge from '@/icons/cards/payment-card-icons/credit-virtual-large.svg?raw'
import creditVirtualSmall from '@/icons/cards/payment-card-icons/credit-virtual-small.svg?raw'
import debitPhysicalLarge from '@/icons/cards/payment-card-icons/debit-physical-large.svg?raw'
import debitPhysicalSmall from '@/icons/cards/payment-card-icons/debit-physical-small.svg?raw'
import debitVirtualLarge from '@/icons/cards/payment-card-icons/debit-virtual-large.svg?raw'
import debitVirtualSmall from '@/icons/cards/payment-card-icons/debit-virtual-small.svg?raw'
import personalDebitPhysicalLarge from '@/icons/cards/payment-card-icons/personal-debit-physical-large.svg?raw'
import personalDebitPhysicalSmall from '@/icons/cards/payment-card-icons/personal-debit-physical-small.svg?raw'
import personalDebitVirtualLarge from '@/icons/cards/payment-card-icons/personal-debit-virtual-large.svg?raw'
import personalDebitVirtualSmall from '@/icons/cards/payment-card-icons/personal-debit-virtual-small.svg?raw'
import classnames from 'classnames'
import styles from './DSPaymentCardIcon.module.css'

export type TPaymentCardIconSize = 'small' | 'large'

export type TPaymentCardType = 'credit' | 'debit'

export type TCardRealm = 'physical' | 'virtual'

export type TOrgKind = 'business' | 'personal'

type TPaymentCardIconKey =
  | 'creditPhysicalSmall'
  | 'creditVirtualSmall'
  | 'creditPhysicalLarge'
  | 'creditVirtualLarge'
  | 'debitPhysicalSmall'
  | 'debitVirtualSmall'
  | 'debitPhysicalLarge'
  | 'debitVirtualLarge'
  | 'personalDebitPhysicalLarge'
  | 'personalDebitPhysicalSmall'
  | 'personalDebitVirtualLarge'
  | 'personalDebitVirtualSmall'

const paymentCardIcons: Record<TPaymentCardIconKey, string> = {
  creditPhysicalSmall,
  creditPhysicalLarge,
  creditVirtualSmall,
  creditVirtualLarge,
  debitPhysicalSmall,
  debitPhysicalLarge,
  debitVirtualSmall,
  debitVirtualLarge,
  personalDebitPhysicalLarge,
  personalDebitPhysicalSmall,
  personalDebitVirtualLarge,
  personalDebitVirtualSmall,
}

function upperFirst(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1)
}

export interface DSPaymentCardIconProps {
  /** Whether this card is physical or virtual. */
  realm: TCardRealm
  /**
   * Size of the card icon.
   * `small` = 32×22px, `large` = 56×40px.
   */
  size: TPaymentCardIconSize
  /** Whether this is a credit or debit card. */
  type: TPaymentCardType
  /**
   * The kind of org this card belongs to.
   * Personal orgs always show personal-debit artwork.
   */
  orgKind?: TOrgKind
  /** CSS class applied to the wrapper element. */
  className?: string
}

/**
 * A small, icon-sized SVG representation of a Mercury card.
 * Use in compact contexts (table rows, lists) where
 * DSPaymentCard would be too large.
 */
export default function DSPaymentCardIcon({
  className,
  realm,
  size,
  type,
  orgKind = 'business',
}: DSPaymentCardIconProps) {
  const iconKeyStr =
    orgKind === 'personal'
      ? `personalDebit${upperFirst(realm)}${upperFirst(size)}`
      : `${type}${upperFirst(realm)}${upperFirst(size)}`

  const icons: Record<string, string | undefined> = paymentCardIcons
  const svg = icons[iconKeyStr]

  if (!svg) {
    return null
  }

  return (
    <span
      className={classnames(
        styles.wrapper,
        type === 'debit' && styles.debitCard,
        className,
      )}
      role="img"
      aria-label={`${type} ${realm} card`}
      dangerouslySetInnerHTML={{__html: svg}}
    />
  )
}
