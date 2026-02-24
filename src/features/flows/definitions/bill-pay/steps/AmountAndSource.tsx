import {DSAccountSelector} from '@/design-system/DSAccountSelector/DSAccountSelector'
import type {AccountSelectorAccount} from '@/design-system/DSAccountSelector/types'
import DSTextInput from '@/design-system/DSTextInput/DSTextInput'
import {FlowPageNavigation, FlowPageWrapper} from '@/features/flows/components'
import type {FlowStepProps} from '@/features/flows/types'
import {useAccounts} from '@/hooks'
import {useMemo, useState} from 'react'

function formatBalance(balance: number, currency: string) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(balance)
}

export function BillPayAmountAndSource({payload, onBack, onNext}: FlowStepProps) {
  const {accounts} = useAccounts()
  const [amount, setAmount] = useState(
    typeof payload.amount === 'string' ? payload.amount : '',
  )
  const [accountId, setAccountId] = useState<string | undefined>(
    typeof payload.accountId === 'string' ? payload.accountId : undefined,
  )
  const [memo, setMemo] = useState(
    typeof payload.memo === 'string' ? payload.memo : '',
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
        <DSAccountSelector
          label="Pay from"
          accounts={accountsMap}
          value={accountId}
          onAccountSelected={account => setAccountId(account?.id)}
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
