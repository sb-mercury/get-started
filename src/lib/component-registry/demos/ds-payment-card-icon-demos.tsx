import DSPaymentCardIcon from '@/design-system/DSPaymentCardIcon/DSPaymentCardIcon'
import type {
  TCardRealm,
  TOrgKind,
  TPaymentCardIconSize,
  TPaymentCardType,
} from '@/design-system/DSPaymentCardIcon/DSPaymentCardIcon'

const sizes: TPaymentCardIconSize[] = ['small', 'large']

const businessVariants: {
  type: TPaymentCardType
  realm: TCardRealm
  label: string
}[] = [
  {type: 'debit', realm: 'physical', label: 'Debit Physical'},
  {type: 'debit', realm: 'virtual', label: 'Debit Virtual'},
  {
    type: 'credit',
    realm: 'physical',
    label: 'Credit Physical',
  },
  {
    type: 'credit',
    realm: 'virtual',
    label: 'Credit Virtual',
  },
]

const personalVariants: {
  realm: TCardRealm
  label: string
}[] = [
  {realm: 'physical', label: 'Physical'},
  {realm: 'virtual', label: 'Virtual'},
]

function CardGrid({
  orgKind,
  variants,
  size,
}: {
  orgKind: TOrgKind
  variants: {
    type: TPaymentCardType
    realm: TCardRealm
    label: string
  }[]
  size: TPaymentCardIconSize
}) {
  return (
    <div className="flex items-center gap-4">
      {variants.map(v => (
        <div
          key={`${v.type}-${v.realm}`}
          className="flex flex-col items-center gap-1"
        >
          <DSPaymentCardIcon
            type={v.type}
            realm={v.realm}
            size={size}
            orgKind={orgKind}
          />
          <span className="text-tiny" style={{color: 'var(--ds-text-tertiary)'}}>
            {v.label}
          </span>
        </div>
      ))}
    </div>
  )
}

export function DSPaymentCardIconAllDemo() {
  return (
    <div className="flex flex-col gap-6">
      {sizes.map(size => (
        <div key={size} className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <span
              className="text-label-demi"
              style={{
                color: 'var(--ds-text-secondary)',
              }}
            >
              Business — {size === 'small' ? '32×22' : '56×40'}
            </span>
            <CardGrid orgKind="business" variants={businessVariants} size={size} />
          </div>

          <div className="flex flex-col gap-2">
            <span
              className="text-label-demi"
              style={{
                color: 'var(--ds-text-secondary)',
              }}
            >
              Personal Debit — {size === 'small' ? '32×22' : '56×40'}
            </span>
            <CardGrid
              orgKind="personal"
              variants={personalVariants.map(p => ({
                ...p,
                type: 'debit' as TPaymentCardType,
                label: `Personal ${p.label}`,
              }))}
              size={size}
            />
          </div>
        </div>
      ))}
    </div>
  )
}
