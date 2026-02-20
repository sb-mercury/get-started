import DSSelect from '@/design-system/DSSelect/DSSelect'
import {useState} from 'react'

const basicOptions = [
  {label: 'Option 1', value: 'opt1'},
  {label: 'Option 2', value: 'opt2'},
  {label: 'Option 3', value: 'opt3'},
]

const accountOptions = [
  {label: 'Checking', value: 'checking', subLabel: '••••1234'},
  {label: 'Savings', value: 'savings', subLabel: '••••5678'},
  {label: 'Treasury', value: 'treasury', subLabel: '••••9012'},
]

export function DSSelectDefaultDemo() {
  const [value, setValue] = useState<string | undefined>(undefined)
  return (
    <div style={{width: 256, minHeight: 280}}>
      <DSSelect
        label="Label"
        options={basicOptions}
        placeholder="Select an option"
        value={value}
        onChange={setValue}
      />
    </div>
  )
}

export function DSSelectWithValueDemo() {
  const [value, setValue] = useState<string | undefined>('opt2')
  return (
    <div style={{width: 256, minHeight: 280}}>
      <DSSelect
        label="Label"
        options={basicOptions}
        placeholder="Select an option"
        value={value}
        onChange={setValue}
      />
    </div>
  )
}

export function DSSelectWithSubLabelsDemo() {
  const [value, setValue] = useState<string | undefined>('checking')
  return (
    <div style={{width: 256, minHeight: 280}}>
      <DSSelect
        label="Account"
        options={accountOptions}
        placeholder="Choose account"
        value={value}
        onChange={setValue}
      />
    </div>
  )
}

export function DSSelectErrorDemo() {
  const [value, setValue] = useState<string | undefined>(undefined)
  return (
    <div style={{width: 256, minHeight: 280}}>
      <DSSelect
        label="Label"
        options={basicOptions}
        placeholder="Select an option"
        value={value}
        onChange={setValue}
        errorMessage="This field is required"
      />
    </div>
  )
}

export function DSSelectDisabledDemo() {
  return (
    <div style={{width: 256}}>
      <DSSelect
        label="Label"
        options={basicOptions}
        placeholder="Select an option"
        value={undefined}
        onChange={() => {}}
        disabled
      />
    </div>
  )
}

export function DSSelectWithHelpTextDemo() {
  const [value, setValue] = useState<string | undefined>(undefined)
  return (
    <div style={{width: 256, minHeight: 280}}>
      <DSSelect
        label="Account"
        options={accountOptions}
        placeholder="Choose account"
        value={value}
        onChange={setValue}
        helpText="Select the account for this transfer"
      />
    </div>
  )
}

export const dsSelectVariantComponents: Record<string, React.ComponentType> = {
  Default: DSSelectDefaultDemo,
  'With Value': DSSelectWithValueDemo,
  'With Sub-labels': DSSelectWithSubLabelsDemo,
  'Error State': DSSelectErrorDemo,
  Disabled: DSSelectDisabledDemo,
  'With Help Text': DSSelectWithHelpTextDemo,
}
