export type TDSPaymentCardVariant =
  | 'debitPhysical'
  | 'debitVirtual'
  | 'creditPhysical'
  | 'creditVirtual'

export type TCardStatus = 'active' | 'frozen' | 'cancelled' | 'locked' | 'expired'

export type TCardCodeType = 'cvc' | 'cvv'

export type TCopyableField = 'cardNumber' | 'cardExp' | 'cardCvc'

export type TTooltipState =
  | {state: 'idle'}
  | {state: 'revealed'}
  | {state: 'copied'; field: TCopyableField}
  | {state: 'error'; message?: string}

export type TRevealData = {
  fullNumber: string
  expiryMonth: string
  expiryYear: string
  cvc: string
}
