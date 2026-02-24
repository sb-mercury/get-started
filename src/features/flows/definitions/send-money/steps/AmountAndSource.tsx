import {DSAccountSelector} from '@/design-system/DSAccountSelector/DSAccountSelector'
import type {AccountSelectorAccount} from '@/design-system/DSAccountSelector/types'
import DSText from '@/design-system/DSText/DSText'
import DSTextInput from '@/design-system/DSTextInput/DSTextInput'
import DSToggleSwitch from '@/design-system/DSToggleSwitch/DSToggleSwitch'
import {FlowPageNavigation, FlowPageWrapper} from '@/features/flows/components'
import type {FlowStepProps} from '@/features/flows/types'
import {useAccounts} from '@/hooks'
import type {ReactNode} from 'react'
import {useCallback, useMemo, useState} from 'react'

const EXCHANGE_RATES: Record<string, number> = {
  ARS: 1314.7595,
  AUD: 1.5823,
  BMD: 1.0,
  BWP: 13.8421,
  BRL: 5.7634,
  GBP: 0.7912,
  CAD: 1.3654,
  CNY: 7.2481,
  EUR: 0.9234,
  INR: 83.1245,
  JPY: 149.8723,
  MXN: 17.1543,
  NGN: 1532.45,
  SGD: 1.3421,
  ZAR: 18.6234,
  CHF: 0.8812,
  USD: 1.0,
}

const FEE_RATE = 0.01

function countryCodeToFlagEmoji(code: string): string {
  const upper = code.toUpperCase()
  return String.fromCodePoint(
    upper.charCodeAt(0) + 0x1f1a5,
    upper.charCodeAt(1) + 0x1f1a5,
  )
}

function CurrencySuffix({currencyCode}: {currencyCode: string}): ReactNode {
  const countryCode = currencyCode.slice(0, 2)
  return (
    <span className="ds-currency-suffix">
      <span className="ds-currency-suffix-flag" aria-hidden="true">
        {countryCodeToFlagEmoji(countryCode)}
      </span>
      <span className="ds-currency-suffix-code text-label">{currencyCode}</span>
    </span>
  )
}

function formatUsd(value: number): string {
  return `$${value.toFixed(2)}`
}

function formatBalance(balance: number, cur: string) {
  return new Intl.NumberFormat('en-US', {style: 'currency', currency: cur}).format(
    balance,
  )
}

export function AmountAndSource({payload, onBack, onNext}: FlowStepProps) {
  const {accounts} = useAccounts()
  const paymentMethod =
    typeof payload.paymentMethod === 'string' ? payload.paymentMethod : ''
  const currency = typeof payload.currency === 'string' ? payload.currency : 'USD'
  const isIntlWire = paymentMethod === 'intl-wire'
  const showExchange = isIntlWire && currency !== 'USD'

  const exchangeRate = EXCHANGE_RATES[currency] ?? 1

  const [recipientAmount, setRecipientAmount] = useState(
    typeof payload.amount === 'string' ? payload.amount : '',
  )
  const [usdAmount, setUsdAmount] = useState('')
  const [activeField, setActiveField] = useState<'recipient' | 'usd'>('recipient')

  const computedUsd = useMemo(() => {
    if (!showExchange) {
      return ''
    }
    const parsed = parseFloat(recipientAmount)
    if (Number.isNaN(parsed)) {
      return ''
    }
    return (parsed / exchangeRate).toFixed(2)
  }, [recipientAmount, exchangeRate, showExchange])

  const computedRecipient = useMemo(() => {
    if (!showExchange) {
      return ''
    }
    const parsed = parseFloat(usdAmount)
    if (Number.isNaN(parsed)) {
      return ''
    }
    return (parsed * exchangeRate).toFixed(2)
  }, [usdAmount, exchangeRate, showExchange])

  const displayRecipientAmount =
    activeField === 'usd' && showExchange ? computedRecipient : recipientAmount
  const displayUsdAmount =
    activeField === 'recipient' && showExchange ? computedUsd : usdAmount

  const effectiveUsd = showExchange
    ? parseFloat(activeField === 'recipient' ? computedUsd : usdAmount) || 0
    : parseFloat(recipientAmount) || 0

  const fee = showExchange ? effectiveUsd * FEE_RATE : 0
  const total = effectiveUsd + fee

  const handleRecipientChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      setRecipientAmount(event.target.value)
      setActiveField('recipient')
    },
    [],
  )

  const handleUsdChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      setUsdAmount(event.target.value)
      setActiveField('usd')
    },
    [],
  )

  const effectiveAmount = showExchange ? displayRecipientAmount : recipientAmount

  const [accountId, setAccountId] = useState<string | undefined>(
    typeof payload.accountId === 'string' ? payload.accountId : undefined,
  )

  const accountsMap = useMemo(
    () =>
      new Map<string, AccountSelectorAccount>(
        accounts.map(a => [
          a.id,
          {
            id: a.id,
            title: a.name,
            tag: a.currency,
            balance: formatBalance(a.balance, a.currency),
            bank: 'mercury',
          },
        ]),
      ),
    [accounts],
  )

  const today = new Date()
  const defaultDate = today.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })

  const [sendOn, setSendOn] = useState(
    typeof payload.sendOn === 'string' ? payload.sendOn : defaultDate,
  )
  const [repeat, setRepeat] = useState(false)

  const arrivalText = isIntlWire
    ? 'Payment expected to arrive in 1-3 business days'
    : 'Payment should arrive instantly'

  return (
    <FlowPageWrapper title="Amount">
      <div className="flow-form-stack">
        {showExchange ? (
          <>
            <DSTextInput
              label="Recipient gets exactly"
              placeholder="0.00"
              value={displayRecipientAmount}
              onChange={handleRecipientChange}
              prefix="$"
              suffix={<CurrencySuffix currencyCode={currency} />}
              noWrapperMargin
            />

            <DSTextInput
              label="You send approximately"
              placeholder="0.00"
              value={displayUsdAmount}
              onChange={handleUsdChange}
              prefix="$"
              suffix={<CurrencySuffix currencyCode="USD" />}
              noWrapperMargin
            />

            <div className="flow-exchange-summary">
              <div className="flow-exchange-row">
                <DSText size="label" color="text-secondary">
                  Exchange rate
                </DSText>
                <DSText size="label">
                  1 USD = {exchangeRate} {currency}
                </DSText>
              </div>
              <div className="flow-exchange-row">
                <DSText size="label" color="text-secondary">
                  Exchange fee (1%)
                </DSText>
                <DSText size="label">{formatUsd(fee)}</DSText>
              </div>
              <div className="flow-exchange-row flow-exchange-total">
                <DSText size="body-default-demi">Your total</DSText>
                <DSText size="body-default-demi">{formatUsd(total)}</DSText>
              </div>
            </div>
          </>
        ) : (
          <DSTextInput
            label="Recipient gets"
            placeholder="0.00"
            value={recipientAmount}
            onChange={handleRecipientChange}
            prefix="$"
            suffix={isIntlWire ? <CurrencySuffix currencyCode="USD" /> : undefined}
            noWrapperMargin
          />
        )}

        <DSAccountSelector
          label="Send from"
          accounts={accountsMap}
          value={accountId}
          onAccountSelected={account => setAccountId(account?.id)}
        />

        <DSTextInput
          label="Send on"
          value={sendOn}
          onChange={event => setSendOn(event.target.value)}
          helpText={arrivalText}
        />

        <DSToggleSwitch
          label="Repeat this payment"
          checked={repeat}
          onChange={() => setRepeat(!repeat)}
        />
      </div>

      <FlowPageNavigation
        onBack={onBack}
        onContinue={() =>
          onNext({
            amount: effectiveAmount,
            accountId,
            sendOn,
            repeat,
            currency,
          })
        }
        continueText="Next"
        continueDisabled={!effectiveAmount || !accountId}
      />
    </FlowPageWrapper>
  )
}
