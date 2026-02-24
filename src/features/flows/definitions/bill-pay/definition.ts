import type {FlowDefinition} from '@/features/flows/types'
import {addTransaction} from '@/lib/transaction-generator'
import type {Transaction} from '@/types'
import {BillPayAmountAndSource} from './steps/AmountAndSource'
import {BillUpload} from './steps/BillUpload'
import {RecipientMatch} from './steps/RecipientMatch'
import {BillPayReviewConfirm} from './steps/ReviewConfirm'

function toMoneyAmount(raw: unknown): number {
  if (typeof raw !== 'string') {
    return 0
  }

  const normalized = raw.replace(/[^0-9.]/g, '')
  const parsed = Number.parseFloat(normalized)
  return Number.isFinite(parsed) ? parsed : 0
}

export const billPayFlowDefinition: FlowDefinition = {
  id: 'bill-pay-upload',
  title: 'Bill pay',
  layout: 'split-with-preview',
  steps: [
    {id: 'bill-upload', label: 'Upload', component: BillUpload},
    {id: 'recipient-match', label: 'Recipient', component: RecipientMatch},
    {
      id: 'amount-source',
      label: 'Amount & source',
      component: BillPayAmountAndSource,
    },
    {id: 'review', label: 'Review', component: BillPayReviewConfirm},
  ],
  onComplete: (payload, helpers) => {
    const recipientName =
      typeof payload.recipientName === 'string' ? payload.recipientName : 'Vendor'
    const accountId =
      typeof payload.accountId === 'string' ? payload.accountId : 'acc_001'
    const amount = toMoneyAmount(payload.amount)
    const fileName =
      typeof payload.billFileName === 'string' ? payload.billFileName : 'invoice'

    const transaction: Transaction = {
      id: `flow_billpay_${Date.now()}`,
      description: `Bill payment: ${fileName}`,
      merchant: recipientName,
      amount: -Math.abs(amount),
      type: 'debit',
      date: new Date().toISOString().slice(0, 10),
      category: 'Bill Pay',
      status: 'completed',
      accountId,
      hasAttachment: true,
    }

    addTransaction(transaction)
    helpers.showToast({
      message: 'Bill payment scheduled for [Value]',
      interpolateValue: recipientName,
    })
  },
}
