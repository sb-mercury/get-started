import DSTextInput from '@/design-system/DSTextInput/DSTextInput'
import type {IDSTextInputBaseProps} from '@/design-system/DSTextInput/DSTextInputBase/DSTextInputBase'
import React from 'react'

export interface DSCurrencyInputProps extends Omit<
  IDSTextInputBaseProps,
  'prefix' | 'suffix' | 'iconProps'
> {
  variant?: 'plain' | 'international'
  currencyCode?: string
  currencySymbol?: string
  showFlag?: boolean
}

function countryCodeToFlagEmoji(code: string): string {
  const upper = code.toUpperCase()
  return String.fromCodePoint(
    upper.charCodeAt(0) + 0x1f1a5,
    upper.charCodeAt(1) + 0x1f1a5,
  )
}

function CurrencySuffix({
  currencyCode,
  showFlag,
}: {
  currencyCode: string
  showFlag: boolean
}) {
  const countryCode = currencyCode.slice(0, 2)
  return (
    <span className="ds-currency-suffix">
      {showFlag && (
        <span className="ds-currency-suffix-flag" aria-hidden="true">
          {countryCodeToFlagEmoji(countryCode)}
        </span>
      )}
      <span className="ds-currency-suffix-code text-label">{currencyCode}</span>
    </span>
  )
}

export const DSCurrencyInput = React.forwardRef<
  HTMLInputElement,
  DSCurrencyInputProps
>(
  (
    {
      variant = 'plain',
      currencyCode = 'USD',
      currencySymbol = '$',
      showFlag = true,
      ...props
    },
    ref,
  ) => {
    const suffix =
      variant === 'international' ? (
        <CurrencySuffix currencyCode={currencyCode} showFlag={showFlag} />
      ) : undefined

    return (
      <DSTextInput
        ref={ref}
        prefix={currencySymbol}
        suffix={suffix}
        noWrapperMargin
        {...props}
      />
    )
  },
)

DSCurrencyInput.displayName = 'DSCurrencyInput'
