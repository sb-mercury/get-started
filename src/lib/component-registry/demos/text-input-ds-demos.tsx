import DSTextInput from '@/design-system/DSTextInput/DSTextInput'
import DSTextInputCleave from '@/design-system/DSTextInput/Variants/DSTextInputCleave/DSTextInputCleave'
import DSTextInputDollar from '@/design-system/DSTextInput/Variants/DSTextInputDollar/DSTextInputDollar'
import DSTextInputMasked from '@/design-system/DSTextInput/Variants/DSTextInputMasked/DSTextInputMasked'
import type {CleaveOptions} from 'cleave.js/options'
import {useState} from 'react'
import {TextMask} from 'react-text-mask-hoc'

const DEMO_WIDTH = 320

// ============================================================================
// DSTextInput (DS) Demo Components
// ============================================================================

export function DSTextInputDefaultDemo() {
  const [basic, setBasic] = useState('')
  const [prefix, setPrefix] = useState('100')
  const [error, setError] = useState('')
  return (
    <div
      className="flex flex-col gap-6 p-6 rounded-md border"
      style={{borderColor: 'var(--ds-border-emphasized)'}}
    >
      {/* Basic */}
      <div className="flex flex-col gap-3">
        <h3 className="text-label-demi" style={{color: 'var(--ds-text-default)'}}>
          Basic
        </h3>
        <div style={{width: DEMO_WIDTH}}>
          <DSTextInput
            label="Label"
            placeholder="Placeholder"
            value={basic}
            onChange={e => setBasic(e.target.value)}
          />
        </div>
      </div>

      {/* With Prefix */}
      <div className="flex flex-col gap-3">
        <h3 className="text-label-demi" style={{color: 'var(--ds-text-default)'}}>
          With Prefix
        </h3>
        <div style={{width: DEMO_WIDTH}}>
          <DSTextInput
            label="Amount"
            placeholder="0.00"
            prefix="$"
            value={prefix}
            onChange={e => setPrefix(e.target.value)}
          />
        </div>
      </div>

      {/* Error */}
      <div className="flex flex-col gap-3">
        <h3 className="text-label-demi" style={{color: 'var(--ds-text-default)'}}>
          Error
        </h3>
        <div style={{width: DEMO_WIDTH}}>
          <DSTextInput
            label="Email"
            placeholder="name@company.com"
            value={error}
            onChange={e => setError(e.target.value)}
            errorMessage="Please enter a valid email address"
          />
        </div>
      </div>

      {/* Disabled */}
      <div className="flex flex-col gap-3">
        <h3 className="text-label-demi" style={{color: 'var(--ds-text-default)'}}>
          Disabled
        </h3>
        <div style={{width: DEMO_WIDTH}}>
          <DSTextInput
            label="Label"
            placeholder="Placeholder"
            value="Disabled value"
            disabled
          />
        </div>
      </div>
    </div>
  )
}

export function DSTextInputBasicDemo() {
  const [value, setValue] = useState('')
  return (
    <div
      className="p-4 bg-white rounded-md border"
      style={{borderColor: 'var(--ds-border-default)'}}
    >
      <div style={{width: DEMO_WIDTH}}>
        <DSTextInput
          label="Label"
          placeholder="Placeholder"
          value={value}
          onChange={e => setValue(e.target.value)}
        />
      </div>
    </div>
  )
}

export function DSTextInputPrefixDemo() {
  const [value, setValue] = useState('100')
  return (
    <div
      className="p-4 bg-white rounded-md border"
      style={{borderColor: 'var(--ds-border-default)'}}
    >
      <div style={{width: DEMO_WIDTH}}>
        <DSTextInput
          label="Amount"
          placeholder="0.00"
          prefix="$"
          value={value}
          onChange={e => setValue(e.target.value)}
        />
      </div>
    </div>
  )
}

export function DSTextInputErrorDemo() {
  const [value, setValue] = useState('')
  return (
    <div
      className="p-4 bg-white rounded-md border"
      style={{borderColor: 'var(--ds-border-default)'}}
    >
      <div style={{width: DEMO_WIDTH}}>
        <DSTextInput
          label="Email"
          placeholder="name@company.com"
          value={value}
          onChange={e => setValue(e.target.value)}
          errorMessage="Please enter a valid email address"
        />
      </div>
    </div>
  )
}

export function DSTextInputHelpTextDemo() {
  const [value, setValue] = useState('')
  return (
    <div
      className="p-4 bg-white rounded-md border"
      style={{borderColor: 'var(--ds-border-default)'}}
    >
      <div style={{width: DEMO_WIDTH}}>
        <DSTextInput
          label="Email"
          placeholder="name@company.com"
          value={value}
          onChange={e => setValue(e.target.value)}
          helpText="Enter your work email address"
        />
      </div>
    </div>
  )
}

export function DSTextInputDisabledDemo() {
  return (
    <div
      className="p-4 bg-white rounded-md border"
      style={{borderColor: 'var(--ds-border-default)'}}
    >
      <div style={{width: DEMO_WIDTH}}>
        <DSTextInput
          label="Label"
          placeholder="Placeholder"
          value="Disabled value"
          disabled
        />
      </div>
    </div>
  )
}

export function DSTextInputDollarDemo() {
  const [value, setValue] = useState('1,250.00')
  return (
    <div
      className="p-4 bg-white rounded-md border"
      style={{borderColor: 'var(--ds-border-default)'}}
    >
      <div style={{width: DEMO_WIDTH}}>
        <DSTextInputDollar
          label="Transfer Amount"
          placeholder="0.00"
          value={value}
          onChange={e => setValue(e.target.value)}
        />
      </div>
    </div>
  )
}

export function DSTextInputHiddenLabelDemo() {
  const [value, setValue] = useState('')
  return (
    <div
      className="p-4 bg-white rounded-md border"
      style={{borderColor: 'var(--ds-border-default)'}}
    >
      <div style={{width: DEMO_WIDTH}}>
        <DSTextInput
          label="Search"
          labelHidden
          placeholder="Search..."
          value={value}
          onChange={e => setValue(e.target.value)}
        />
      </div>
    </div>
  )
}

const CREDIT_CARD_OPTIONS: CleaveOptions = {creditCard: true}

const PHONE_OPTIONS: CleaveOptions = {
  numericOnly: true,
  blocks: [0, 3, 3, 4],
  delimiters: ['(', ') ', '-'],
}

export function DSTextInputCleaveDemo() {
  return (
    <div
      className="p-4 bg-white rounded-md border"
      style={{borderColor: 'var(--ds-border-default)'}}
    >
      <div style={{width: DEMO_WIDTH}}>
        <DSTextInputCleave
          label="Credit Card"
          placeholder="0000 0000 0000 0000"
          cleaveOptions={CREDIT_CARD_OPTIONS}
        />
      </div>
    </div>
  )
}

export function DSTextInputCleavePhoneDemo() {
  return (
    <div
      className="p-4 bg-white rounded-md border"
      style={{borderColor: 'var(--ds-border-default)'}}
    >
      <div style={{width: DEMO_WIDTH}}>
        <DSTextInputCleave
          label="Phone Number"
          placeholder="(555) 555-5555"
          cleaveOptions={PHONE_OPTIONS}
        />
      </div>
    </div>
  )
}

const EIN_MASK = [/\d/, /\d/, '-', /\d/, /\d/, /\d/, /\d/, /\d/, /\d/, /\d/]

export function DSTextInputMaskedDemo() {
  const [value, setValue] = useState('')
  return (
    <div
      className="p-4 bg-white rounded-md border"
      style={{borderColor: 'var(--ds-border-default)'}}
    >
      <div style={{width: DEMO_WIDTH}}>
        <DSTextInputMasked
          label="EIN"
          placeholder="XX-XXXXXXX"
          value={value}
          onChange={newVal => setValue(newVal)}
          textMaskComponent={TextMask}
          textMaskProps={{mask: EIN_MASK}}
        />
      </div>
    </div>
  )
}

export const dsTextInputVariantComponents: Record<string, React.ComponentType> = {
  Basic: DSTextInputBasicDemo,
  'With Prefix': DSTextInputPrefixDemo,
  'Error State': DSTextInputErrorDemo,
  'With Help Text': DSTextInputHelpTextDemo,
  Disabled: DSTextInputDisabledDemo,
  'Dollar Variant': DSTextInputDollarDemo,
  'Cleave (Credit Card)': DSTextInputCleaveDemo,
  'Cleave (Phone)': DSTextInputCleavePhoneDemo,
  'Masked (EIN)': DSTextInputMaskedDemo,
  'Hidden Label': DSTextInputHiddenLabelDemo,
}
