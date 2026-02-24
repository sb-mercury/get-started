import DSCombobox from '@/design-system/DSCombobox/DSCombobox'
import DSTextInput from '@/design-system/DSTextInput/DSTextInput'
import {FlowPageNavigation, FlowPageWrapper} from '@/features/flows/components'
import type {FlowStepProps} from '@/features/flows/types'
import {useAccounts} from '@/hooks'
import {useState} from 'react'

export function BillPayAmountAndSource({payload, onBack, onNext}: FlowStepProps) {
  const {accounts, isLoading} = useAccounts()
  const [amount, setAmount] = useState(
    typeof payload.amount === 'string' ? payload.amount : '',
  )
  const [accountId, setAccountId] = useState(
    typeof payload.accountId === 'string' ? payload.accountId : '',
  )
  const [memo, setMemo] = useState(
    typeof payload.memo === 'string' ? payload.memo : '',
  )

  return (
    <FlowPageWrapper
      size="wide"
      title="Amount and source"
      subtitle="Review bill totals."
    >
      <div className="flow-form-stack">
        <DSTextInput
          label="Amount"
          placeholder="0.00"
          value={amount}
          onChange={event => setAmount(event.target.value)}
          prefix="$"
        />
        <DSCombobox
          label="Pay from"
          value={accountId}
          placeholder={isLoading ? 'Loading accounts...' : 'Select an account'}
          options={accounts.map(account => ({
            value: account.id,
            label: `${account.name} (${account.currency})`,
          }))}
          onChange={(value: string) => setAccountId(value)}
        />
        <DSTextInput
          label="Memo (optional)"
          placeholder="Add a memo"
          value={memo}
          onChange={event => setMemo(event.target.value)}
        />
      </div>
      <FlowPageNavigation
        onBack={onBack}
        onContinue={() => onNext({amount, accountId, memo})}
        continueDisabled={!amount || !accountId}
      />
    </FlowPageWrapper>
  )
}
