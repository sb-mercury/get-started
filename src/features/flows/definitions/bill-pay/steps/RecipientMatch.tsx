import DSCombobox from '@/design-system/DSCombobox/DSCombobox'
import {FlowPageNavigation, FlowPageWrapper} from '@/features/flows/components'
import type {FlowStepProps} from '@/features/flows/types'
import {useRecipients} from '@/hooks'
import {useState} from 'react'

export function RecipientMatch({payload, onBack, onNext}: FlowStepProps) {
  const {recipients, isLoading} = useRecipients()
  const [recipientId, setRecipientId] = useState(
    typeof payload.recipientId === 'string' ? payload.recipientId : '',
  )

  return (
    <FlowPageWrapper
      size="wide"
      title="Match recipient"
      subtitle="Choose who this bill should be paid to."
    >
      <DSCombobox
        label="Recipient"
        value={recipientId}
        placeholder={isLoading ? 'Loading recipients...' : 'Select recipient'}
        options={recipients.map(recipient => ({
          value: recipient.id,
          label: recipient.name,
        }))}
        onChange={(value: string) => setRecipientId(value)}
      />
      <FlowPageNavigation
        onBack={onBack}
        onContinue={() => {
          const selected = recipients.find(recipient => recipient.id === recipientId)
          if (!selected) {
            return
          }

          onNext({
            recipientId: selected.id,
            recipientName: selected.name,
          })
        }}
        continueDisabled={!recipientId}
      />
    </FlowPageWrapper>
  )
}
