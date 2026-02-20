import DSMoneyAmount from '@/design-system/DSMoneyAmount/DSMoneyAmount'

export function DSMoneyAmountAllDemo() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Sizes
        </span>
        <div className="flex flex-col gap-2">
          <DSMoneyAmount dollars={12345.67} size="title-hero" />
          <DSMoneyAmount dollars={12345.67} size="title-main" />
          <DSMoneyAmount dollars={12345.67} size="title-secondary" />
          <DSMoneyAmount dollars={12345.67} size="body-large" />
          <DSMoneyAmount dollars={12345.67} size="body-default" />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Positive (Green)
        </span>
        <div className="flex items-center gap-4">
          <DSMoneyAmount dollars={1250.0} size="title-secondary" makePositiveGreen />
          <DSMoneyAmount dollars={89.99} size="body-large" makePositiveGreen />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Negative
        </span>
        <div className="flex items-center gap-4">
          <DSMoneyAmount dollars={-500.0} size="title-secondary" />
          <DSMoneyAmount dollars={-42.5} size="body-large" />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Abbreviated
        </span>
        <div className="flex items-center gap-4">
          <DSMoneyAmount dollars={1500000} size="title-secondary" abbreviate />
          <DSMoneyAmount dollars={42000} size="body-large" abbreviate />
          <DSMoneyAmount dollars={1200000000} size="body-default" abbreviate />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          No Superscript
        </span>
        <div className="flex items-center gap-4">
          <DSMoneyAmount
            dollars={99.99}
            size="title-secondary"
            superscriptCents={false}
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Strikethrough
        </span>
        <div className="flex items-center gap-4">
          <DSMoneyAmount dollars={150.0} size="body-large" strikethrough />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          No Currency Symbol
        </span>
        <div className="flex items-center gap-4">
          <DSMoneyAmount dollars={1234.56} size="body-large" hideCurrencySymbol />
        </div>
      </div>
    </div>
  )
}
