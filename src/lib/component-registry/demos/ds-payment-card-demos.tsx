import DSPaymentCard from '@/design-system/DSPaymentCard/DSPaymentCard'
import type {
  TCardStatus,
  TDSPaymentCardVariant,
} from '@/design-system/DSPaymentCard/types'

const allVariants: {
  variant: TDSPaymentCardVariant
  label: string
}[] = [
  {variant: 'debitPhysical', label: 'Debit Physical'},
  {variant: 'debitVirtual', label: 'Debit Virtual'},
  {variant: 'creditPhysical', label: 'Credit Physical'},
  {variant: 'creditVirtual', label: 'Credit Virtual'},
]

export function DSPaymentCardAllVariantsDemo() {
  return (
    <div className="flex flex-wrap gap-6">
      {allVariants.map(v => (
        <div key={v.variant} className="flex flex-col items-center gap-2">
          <DSPaymentCard
            variant={v.variant}
            lastFour="4242"
            cardholderName="Jane Cooper"
            status="active"
          />
          <span className="text-tiny" style={{color: 'var(--ds-text-tertiary)'}}>
            {v.label}
          </span>
        </div>
      ))}
    </div>
  )
}

export function DSPaymentCardRevealableDemo() {
  return (
    <div className="flex flex-col gap-2">
      <DSPaymentCard
        variant="debitVirtual"
        lastFour="7890"
        cardholderName="Jane Cooper"
        status="active"
        revealData={{
          fullNumber: '4242424242427890',
          expiryMonth: '12',
          expiryYear: '28',
          cvc: '321',
        }}
      />
      <span className="text-tiny" style={{color: 'var(--ds-text-tertiary)'}}>
        Click the card to reveal details, then click fields to copy
      </span>
    </div>
  )
}

const statusVariants: {
  status: TCardStatus
  label: string
}[] = [
  {status: 'frozen', label: 'Frozen'},
  {status: 'cancelled', label: 'Cancelled'},
  {status: 'expired', label: 'Expired'},
]

export function DSPaymentCardStatusDemo() {
  return (
    <div className="flex flex-wrap gap-6">
      {statusVariants.map(v => (
        <div key={v.status} className="flex flex-col items-center gap-2">
          <DSPaymentCard
            variant="debitPhysical"
            lastFour="4242"
            cardholderName="Jane Cooper"
            status={v.status}
          />
          <span className="text-tiny" style={{color: 'var(--ds-text-tertiary)'}}>
            {v.label}
          </span>
        </div>
      ))}
    </div>
  )
}

export const dsPaymentCardVariantComponents: Record<string, React.ComponentType> = {
  'All Variants': DSPaymentCardAllVariantsDemo,
  Revealable: DSPaymentCardRevealableDemo,
  'Status Indicators': DSPaymentCardStatusDemo,
}
