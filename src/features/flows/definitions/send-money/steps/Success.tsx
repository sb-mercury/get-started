import DSButton from '@/design-system/DSButton/DSButton'
import DSButtonGroup from '@/design-system/DSButtonGroup/DSButtonGroup'
import type {FlowStepProps} from '@/features/flows/types'

export function Success({payload, onNext}: FlowStepProps) {
  const recipientName =
    typeof payload.recipientName === 'string' ? payload.recipientName : 'Recipient'
  const amount = typeof payload.amount === 'string' ? payload.amount : '0.00'

  return (
    <div className="flow-success-wrapper">
      <h1 className="text-title-hero flow-success-title">
        You've sent a real-time payment
      </h1>
      <p
        className="text-body-lg"
        style={{
          color: 'var(--ds-text-default)',
          marginTop: 8,
        }}
      >
        The money should arrive instantly.
      </p>

      <div className="flow-success-card">
        <div className="flow-success-card-header">
          <span className="text-label" style={{color: 'var(--ds-text-secondary)'}}>
            Real-time payment to {recipientName}
          </span>
        </div>
        <span className="text-title-hero flow-success-amount">${amount}</span>
      </div>

      <div className="flow-success-actions">
        <DSButtonGroup>
          <DSButton
            variant={{style: 'secondary', size: 'large'}}
            onClick={() => onNext({action: 'restart'})}
          >
            Make Another Payment
          </DSButton>
          <DSButton
            variant={{style: 'primary', size: 'large'}}
            onClick={() => onNext({action: 'dashboard'})}
          >
            Go To Dashboard
          </DSButton>
        </DSButtonGroup>
      </div>
    </div>
  )
}
