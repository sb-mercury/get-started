import DSMoneyAmount from '@/design-system/DSMoneyAmount/DSMoneyAmount'

interface MoneyAmountProps {
  amount: number
}

/**
 * Legacy wrapper for transactions money display.
 * Prefer `DSMoneyAmount` directly.
 */
export function MoneyAmount({amount}: MoneyAmountProps) {
  return <DSMoneyAmount dollars={amount} makePositiveGreen />
}
