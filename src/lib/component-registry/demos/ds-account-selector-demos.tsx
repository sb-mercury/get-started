import {DSAccountSelector} from '@/design-system/DSAccountSelector/DSAccountSelector'
import type {AccountSelectorAccount} from '@/design-system/DSAccountSelector/types'
import {useState} from 'react'

const mockAccounts = new Map<string, AccountSelectorAccount>([
  [
    'tp_mercury_checking',
    {
      id: 'tp_mercury_checking',
      title: 'Mercury Checking',
      tag: '••••1234',
      balance: '$24,500.00',
      bank: 'mercury',
    },
  ],
  [
    'tp_mercury_savings',
    {
      id: 'tp_mercury_savings',
      title: 'Mercury Savings',
      tag: 'Operating',
      balance: '$150,000.00',
      bank: 'mercury',
    },
  ],
  [
    'tp_chase',
    {
      id: 'tp_chase',
      title: 'Chase Business',
      tag: '••••5678',
      balance: '$8,200.50',
      bank: 'chase',
      isExternal: true,
    },
  ],
  [
    'tp_svb',
    {
      id: 'tp_svb',
      title: 'SVB Checking',
      tag: '••••9012',
      bank: 'siliconValleyBank',
      isExternal: true,
    },
  ],
])

export function DSAccountSelectorDefaultDemo() {
  const [selected, setSelected] = useState<string | undefined>(undefined)
  return (
    <div style={{width: 360, minHeight: 320}}>
      <DSAccountSelector
        label="From account"
        accounts={mockAccounts}
        value={selected}
        onAccountSelected={account => {
          setSelected(account?.id)
        }}
      />
    </div>
  )
}

export function DSAccountSelectorWithValueDemo() {
  const [selected, setSelected] = useState<string | undefined>('tp_mercury_checking')
  return (
    <div style={{width: 360, minHeight: 320}}>
      <DSAccountSelector
        label="From account"
        accounts={mockAccounts}
        value={selected}
        onAccountSelected={account => {
          setSelected(account?.id)
        }}
      />
    </div>
  )
}

export function DSAccountSelectorErrorDemo() {
  const [selected, setSelected] = useState<string | undefined>(undefined)
  return (
    <div style={{width: 360, minHeight: 320}}>
      <DSAccountSelector
        label="From account"
        accounts={mockAccounts}
        value={selected}
        onAccountSelected={account => {
          setSelected(account?.id)
        }}
        errorMessage="Please choose an account"
      />
    </div>
  )
}

export function DSAccountSelectorDisabledDemo() {
  return (
    <div style={{width: 360}}>
      <DSAccountSelector
        label="From account"
        accounts={mockAccounts}
        value="tp_mercury_checking"
        disabled
      />
    </div>
  )
}

export function DSAccountSelectorWithLinkDemo() {
  const [selected, setSelected] = useState<string | undefined>(undefined)
  return (
    <div style={{width: 360, minHeight: 380}}>
      <DSAccountSelector
        label="From account"
        accounts={mockAccounts}
        value={selected}
        onAccountSelected={account => {
          setSelected(account?.id)
        }}
        linkNewAccount={{
          show: true,
          onLinkNewAccountSelected: () => {
            alert('Link a bank account clicked')
          },
        }}
      />
    </div>
  )
}

export function DSAccountSelectorWithRemoveDemo() {
  const [selected, setSelected] = useState<string | undefined>('tp_mercury_savings')
  return (
    <div style={{width: 360, minHeight: 380}}>
      <DSAccountSelector
        label="From account"
        accounts={mockAccounts}
        value={selected}
        onAccountSelected={account => {
          setSelected(account?.id)
        }}
        removeAccount={{
          show: true,
        }}
      />
    </div>
  )
}

export function DSAccountSelectorNoAccountsDemo() {
  return (
    <div style={{width: 360}}>
      <DSAccountSelector
        label="From account"
        accounts={new Map()}
        value={undefined}
      />
    </div>
  )
}

export function DSAccountSelectorHiddenLabelDemo() {
  const [selected, setSelected] = useState<string | undefined>(undefined)
  return (
    <div style={{width: 360, minHeight: 320}}>
      <DSAccountSelector
        label="From account"
        hideLabel
        accounts={mockAccounts}
        value={selected}
        onAccountSelected={account => {
          setSelected(account?.id)
        }}
      />
    </div>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export const dsAccountSelectorVariantComponents: Record<
  string,
  React.ComponentType
> = {
  Default: DSAccountSelectorDefaultDemo,
  'With Value': DSAccountSelectorWithValueDemo,
  'Error State': DSAccountSelectorErrorDemo,
  Disabled: DSAccountSelectorDisabledDemo,
  'With Link Account': DSAccountSelectorWithLinkDemo,
  'With Remove Account': DSAccountSelectorWithRemoveDemo,
  'No Accounts': DSAccountSelectorNoAccountsDemo,
  'Hidden Label': DSAccountSelectorHiddenLabelDemo,
}
