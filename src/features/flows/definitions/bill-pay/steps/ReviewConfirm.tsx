import DSText from '@/design-system/DSText/DSText'
import {FlowPageNavigation, FlowPageWrapper} from '@/features/flows/components'
import type {FlowStepProps} from '@/features/flows/types'

export function BillPayReviewConfirm({payload, onBack, onNext}: FlowStepProps) {
  const recipientName =
    typeof payload.recipientName === 'string' ? payload.recipientName : 'N/A'
  const amount = typeof payload.amount === 'string' ? payload.amount : '0.00'
  const fileName =
    typeof payload.billFileName === 'string' ? payload.billFileName : 'Not provided'
  const memo = typeof payload.memo === 'string' ? payload.memo : ''

  return (
    <FlowPageWrapper size="wide" title="Review bill payment">
      <div className="flow-review-card">
        <div className="flow-review-row">
          <DSText tag="span" size="body-secondary" color="text-secondary">
            Bill file
          </DSText>
          <DSText tag="span" size="body-default-demi">
            {fileName}
          </DSText>
        </div>
        <div className="flow-review-row">
          <DSText tag="span" size="body-secondary" color="text-secondary">
            Recipient
          </DSText>
          <DSText tag="span" size="body-default-demi">
            {recipientName}
          </DSText>
        </div>
        <div className="flow-review-row">
          <DSText tag="span" size="body-secondary" color="text-secondary">
            Amount
          </DSText>
          <DSText tag="span" size="body-default-demi">
            ${amount}
          </DSText>
        </div>
        {memo ? (
          <div className="flow-review-row">
            <DSText tag="span" size="body-secondary" color="text-secondary">
              Memo
            </DSText>
            <DSText tag="span" size="body-default-demi">
              {memo}
            </DSText>
          </div>
        ) : null}
      </div>
      <FlowPageNavigation
        onBack={onBack}
        onContinue={() => onNext({})}
        continueText="Schedule payment"
      />
    </FlowPageWrapper>
  )
}
