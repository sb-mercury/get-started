import {FlowPageNavigation, FlowPageWrapper} from '@/features/flows/components'
import type {FlowStepProps} from '@/features/flows/types'

function ReviewRow({
  label,
  value,
  secondary,
}: {
  label: string
  value: string
  secondary?: string
}) {
  return (
    <div className="flow-review-detail-row">
      <span className="text-body" style={{color: 'var(--ds-text-secondary)'}}>
        {label}
      </span>
      <div className="flow-review-detail-value">
        <span className="text-body-demi" style={{color: 'var(--ds-text-default)'}}>
          {value}
        </span>
        {secondary && (
          <span className="text-label" style={{color: 'var(--ds-text-secondary)'}}>
            {secondary}
          </span>
        )}
      </div>
    </div>
  )
}

export function ReviewConfirm({payload, onBack, onNext}: FlowStepProps) {
  const recipientName =
    typeof payload.recipientName === 'string' ? payload.recipientName : 'Recipient'
  const amount = typeof payload.amount === 'string' ? payload.amount : '0.00'
  const method =
    typeof payload.paymentMethod === 'string' ? payload.paymentMethod : 'ACH'

  const methodLabel =
    method === 'ach'
      ? 'ACH'
      : method === 'wire'
        ? 'Wire'
        : method === 'intl-wire'
          ? 'International Wire'
          : method === 'check'
            ? 'Check'
            : 'ACH'

  return (
    <FlowPageWrapper title="Review">
      <div className="flow-review-summary-card">
        <span className="text-label" style={{color: 'var(--ds-text-secondary)'}}>
          {methodLabel} payment to {recipientName}
        </span>
        <span className="text-title-hero flow-review-amount">${amount}</span>
      </div>

      <p
        className="text-body-sm"
        style={{
          color: 'var(--ds-text-secondary)',
          marginTop: 16,
          marginBottom: 24,
        }}
      >
        Payment should arrive instantly.
      </p>

      <div className="flow-review-details">
        <div className="flow-review-section">
          <ReviewRow label="Recipient" value={recipientName} />
          <ReviewRow label="Bank" value="The Iron Bank" />
          <ReviewRow label="Account number" value="12411241634" />
          <ReviewRow label="Bank location" value="Johannesburg, ZA" />
        </div>
        <div className="flow-review-section">
          <ReviewRow label="From" value="Mercury Demo, Inc" />
          <ReviewRow
            label="Account"
            value="Ops / Payroll"
            secondary="Checking ··1234"
          />
          <ReviewRow
            label="Initiated on"
            value={new Date().toLocaleDateString('en-US', {
              month: 'long',
              day: 'numeric',
              year: 'numeric',
            })}
          />
        </div>
      </div>

      <FlowPageNavigation
        onBack={onBack}
        onContinue={() => onNext({})}
        continueText="Send Payment"
        continueIcon={false}
      />
    </FlowPageWrapper>
  )
}
