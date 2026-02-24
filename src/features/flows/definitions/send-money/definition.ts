import type {FlowDefinition} from '@/features/flows/types'
import {addTransaction} from '@/lib/transaction-generator'
import type {Transaction} from '@/types'
import {AmountAndSource} from './steps/AmountAndSource'
import {Categorization} from './steps/Categorization'
import {Details} from './steps/Details'
import {MethodSelection} from './steps/MethodSelection'
import {ReviewConfirm} from './steps/ReviewConfirm'
import {SelectRecipient} from './steps/SelectRecipient'
import {Success} from './steps/Success'

function toMoneyAmount(raw: unknown): number {
  if (typeof raw !== 'string') {
    return 0
  }

  const normalized = raw.replace(/[^0-9.]/g, '')
  const parsed = Number.parseFloat(normalized)
  return Number.isFinite(parsed) ? parsed : 0
}

export const sendMoneyFlowDefinition: FlowDefinition = {
  id: 'send-money',
  title: 'Send money',
  layout: 'standard',
  steps: [
    {
      id: 'select-recipient',
      label: 'Recipient',
      component: SelectRecipient,
      hideFromProgress: true,
      chrome: 'none',
    },
    {
      id: 'method-selection',
      label: 'Recipient',
      component: MethodSelection,
    },
    {
      id: 'amount-source',
      label: 'Amount',
      component: AmountAndSource,
    },
    {
      id: 'categorization',
      label: 'Categorization',
      component: Categorization,
    },
    {
      id: 'details',
      label: 'Details',
      component: Details,
    },
    {
      id: 'review',
      label: 'Review',
      component: ReviewConfirm,
    },
    {
      id: 'success',
      label: 'Success',
      component: Success,
      hideFromProgress: true,
      chrome: 'success',
    },
  ],
  onComplete: (payload, helpers) => {
    const recipientName =
      typeof payload.recipientName === 'string' ? payload.recipientName : 'Recipient'
    const accountId =
      typeof payload.accountId === 'string' ? payload.accountId : 'acc_001'
    const amount = toMoneyAmount(payload.amount)

    const transaction: Transaction = {
      id: `flow_txn_${Date.now()}`,
      description: `Payment to ${recipientName}`,
      merchant: recipientName,
      amount: -Math.abs(amount),
      type: 'debit',
      date: new Date().toISOString().slice(0, 10),
      category: 'Transfer',
      status: 'completed',
      accountId,
    }

    addTransaction(transaction)
    helpers.showToast({
      message: 'Payment sent to [Value]',
      interpolateValue: recipientName,
    })

    const action = typeof payload.action === 'string' ? payload.action : 'dashboard'

    if (action === 'restart') {
      return
    }

    helpers.navigate('/home')
  },
}
