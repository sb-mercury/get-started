import DSCheckbox from '@/design-system/DSCheckbox/DSCheckbox'
import DSCombobox from '@/design-system/DSCombobox/DSCombobox'
import DSRadioButton from '@/design-system/DSRadioGroup/DSRadioButton/DSRadioButton'
import DSRadioGroup from '@/design-system/DSRadioGroup/DSRadioGroup'
import {useState} from 'react'
import {categoryDemoOptions, comboboxDemoOptions} from '../sample-data'

// ============================================================================
// DSCombobox Demo Components
// ============================================================================

export function DSComboboxDefaultDemo() {
  const [value, setValue] = useState<string>('')
  return (
    <div style={{width: 256, minHeight: 280}}>
      <DSCombobox
        label="Label"
        placeholder="Select an option"
        options={comboboxDemoOptions}
        value={value}
        onChange={setValue}
      />
    </div>
  )
}

export function DSComboboxWithValueDemo() {
  const [value, setValue] = useState<string>('software')
  return (
    <div style={{width: 256, minHeight: 280}}>
      <DSCombobox
        label="Category"
        placeholder="Select category"
        options={categoryDemoOptions}
        value={value}
        onChange={setValue}
      />
    </div>
  )
}

export function DSComboboxClearableDemo() {
  const [value, setValue] = useState<string>('marketing')
  return (
    <div style={{width: 256, minHeight: 280}}>
      <DSCombobox
        label="Category"
        placeholder="Select category"
        options={categoryDemoOptions}
        value={value}
        onChange={setValue}
        showClearButtonOnHover
        onClear={() => setValue('')}
      />
    </div>
  )
}

export function DSComboboxErrorDemo() {
  const [value, setValue] = useState<string>('')
  return (
    <div style={{width: 256, minHeight: 280}}>
      <DSCombobox
        label="Label"
        placeholder="Placeholder"
        options={categoryDemoOptions}
        value={value}
        onChange={setValue}
        errorMessage="Error message"
      />
    </div>
  )
}

export function DSComboboxDisabledDemo() {
  return (
    <div style={{width: 256, minHeight: 280}}>
      <DSCombobox
        label="Category"
        placeholder="Select category"
        options={categoryDemoOptions}
        value="payroll"
        disabled
      />
    </div>
  )
}

export function DSComboboxWithHelpTextDemo() {
  const [value, setValue] = useState<string>('')
  return (
    <div style={{width: 256, minHeight: 280}}>
      <DSCombobox
        label="Category"
        placeholder="Select category"
        options={categoryDemoOptions}
        value={value}
        onChange={setValue}
        helpText="Choose the expense category"
      />
    </div>
  )
}

export const dsComboboxVariantComponents: Record<string, React.ComponentType> = {
  Default: DSComboboxDefaultDemo,
  'With Value': DSComboboxWithValueDemo,
  Clearable: DSComboboxClearableDemo,
  'Error State': DSComboboxErrorDemo,
  Disabled: DSComboboxDisabledDemo,
  'With Help Text': DSComboboxWithHelpTextDemo,
}

// ============================================================================
// DSCheckbox Demo Components
// ============================================================================

export function DSCheckboxDefaultDemo() {
  return (
    <div
      className="flex flex-col gap-6 p-6 rounded-md border"
      style={{borderColor: 'var(--ds-border-emphasized)'}}
    >
      {/* Checkbox Only Row */}
      <div className="flex flex-col gap-3">
        <h3 className="text-label-demi" style={{color: 'var(--ds-text-default)'}}>
          Checkbox Only
        </h3>
        <div className="flex items-center gap-8">
          <DSCheckbox />
          <DSCheckbox checked />
        </div>
      </div>

      {/* Simple Label Row */}
      <div className="flex flex-col gap-3">
        <h3 className="text-label-demi" style={{color: 'var(--ds-text-default)'}}>
          With Simple Label
        </h3>
        <div className="flex items-center gap-8">
          <DSCheckbox label={{content: 'Label'}} />
          <DSCheckbox label={{content: 'Label'}} checked />
        </div>
      </div>

      {/* Sublabel Row */}
      <div className="flex flex-col gap-3">
        <h3 className="text-label-demi" style={{color: 'var(--ds-text-default)'}}>
          With Sublabel
        </h3>
        <div className="flex items-center gap-8">
          <DSCheckbox
            label={{
              content: 'Label',
              subLabel: {content: 'Label', placement: 'bottom'},
            }}
          />
          <DSCheckbox
            label={{
              content: 'Label',
              subLabel: {content: 'Label', placement: 'bottom'},
            }}
            checked
          />
        </div>
      </div>
    </div>
  )
}

export function DSCheckboxCheckboxOnlyDemo() {
  const [checked, setChecked] = useState(false)
  return (
    <div
      className="flex items-center gap-8 p-4 bg-white rounded-md border"
      style={{borderColor: 'var(--ds-border-default)'}}
    >
      <DSCheckbox checked={checked} onChange={e => setChecked(e.target.checked)} />
      <span className="text-body-sm">
        Click the checkbox: {checked ? 'Checked' : 'Unchecked'}
      </span>
    </div>
  )
}

export function DSCheckboxCheckboxOnlyCheckedDemo() {
  return (
    <div
      className="flex items-center gap-8 p-4 bg-white rounded-md border"
      style={{borderColor: 'var(--ds-border-default)'}}
    >
      <DSCheckbox checked />
      <span className="text-body-sm">Static checked state</span>
    </div>
  )
}

export function DSCheckboxSimpleLabelDemo() {
  const [checked, setChecked] = useState(false)
  return (
    <div
      className="p-4 bg-white rounded-md border"
      style={{borderColor: 'var(--ds-border-default)'}}
    >
      <DSCheckbox
        label={{content: 'Remember my preferences'}}
        checked={checked}
        onChange={e => setChecked(e.target.checked)}
      />
    </div>
  )
}

export function DSCheckboxSimpleLabelCheckedDemo() {
  return (
    <div
      className="p-4 bg-white rounded-md border"
      style={{borderColor: 'var(--ds-border-default)'}}
    >
      <DSCheckbox label={{content: 'Notifications enabled'}} checked />
    </div>
  )
}

export function DSCheckboxSublabelDemo() {
  const [checked, setChecked] = useState(false)
  return (
    <div
      className="p-4 bg-white rounded-md border"
      style={{borderColor: 'var(--ds-border-default)'}}
    >
      <DSCheckbox
        label={{
          content: 'Email notifications',
          subLabel: {
            content: 'Receive updates about your account activity',
            placement: 'bottom',
          },
        }}
        checked={checked}
        onChange={e => setChecked(e.target.checked)}
      />
    </div>
  )
}

export function DSCheckboxSublabelCheckedDemo() {
  return (
    <div
      className="p-4 bg-white rounded-md border"
      style={{borderColor: 'var(--ds-border-default)'}}
    >
      <DSCheckbox
        label={{
          content: 'Marketing communications',
          subLabel: {
            content: 'Get tips, product updates, and inspiration',
            placement: 'bottom',
          },
        }}
        checked
      />
    </div>
  )
}

export function DSCheckboxIndeterminateDemo() {
  return (
    <div
      className="flex flex-col gap-4 p-4 bg-white rounded-md border"
      style={{borderColor: 'var(--ds-border-default)'}}
    >
      <div className="flex items-center gap-4">
        <DSCheckbox label={{content: 'Select all'}} checked="indeterminate" />
        <span className="text-body-sm">(Some items selected)</span>
      </div>
      <div className="ml-6 flex flex-col gap-2">
        <DSCheckbox label={{content: 'Item 1'}} checked />
        <DSCheckbox label={{content: 'Item 2'}} checked />
        <DSCheckbox label={{content: 'Item 3'}} />
      </div>
    </div>
  )
}

export function DSCheckboxDisabledDemo() {
  return (
    <div
      className="flex flex-col gap-4 p-4 bg-white rounded-md border"
      style={{borderColor: 'var(--ds-border-default)'}}
    >
      <div className="flex items-center gap-8">
        <DSCheckbox disabled />
        <DSCheckbox checked disabled />
      </div>
      <div className="flex items-center gap-8">
        <DSCheckbox label={{content: 'Disabled unchecked'}} disabled />
        <DSCheckbox label={{content: 'Disabled checked'}} checked disabled />
      </div>
      <DSCheckbox
        label={{
          content: 'Disabled with sublabel',
          subLabel: {content: 'This option is not available', placement: 'bottom'},
        }}
        disabled
      />
    </div>
  )
}

export const dsCheckboxVariantComponents: Record<string, React.ComponentType> = {
  'Checkbox Only': DSCheckboxCheckboxOnlyDemo,
  'Checkbox Only (Checked)': DSCheckboxCheckboxOnlyCheckedDemo,
  'With Simple Label': DSCheckboxSimpleLabelDemo,
  'With Simple Label (Checked)': DSCheckboxSimpleLabelCheckedDemo,
  'With Sublabel': DSCheckboxSublabelDemo,
  'With Sublabel (Checked)': DSCheckboxSublabelCheckedDemo,
  Indeterminate: DSCheckboxIndeterminateDemo,
  'Disabled States': DSCheckboxDisabledDemo,
}

// ============================================================================
// DSRadioGroup Demo Components
// ============================================================================

export function DSRadioGroupDefaultDemo() {
  return (
    <div
      className="flex flex-col gap-6 p-6 rounded-md border"
      style={{borderColor: 'var(--ds-border-emphasized)'}}
    >
      {/* Default Row */}
      <div className="flex flex-col gap-3">
        <h3 className="text-label-demi" style={{color: 'var(--ds-text-default)'}}>
          Default Variant
        </h3>
        <DSRadioGroupSimpleDemo />
      </div>

      {/* Block Row */}
      <div className="flex flex-col gap-3">
        <h3 className="text-label-demi" style={{color: 'var(--ds-text-default)'}}>
          Block Variant
        </h3>
        <DSRadioGroupBlockDemo />
      </div>
    </div>
  )
}

export function DSRadioGroupSimpleDemo() {
  const [value, setValue] = useState<string>('option1')
  return (
    <div
      className="p-4 bg-white rounded-md border"
      style={{borderColor: 'var(--ds-border-default)'}}
    >
      <DSRadioGroup label="Label" value={value} onChange={setValue}>
        <DSRadioButton value="option1" label="First option" />
        <DSRadioButton value="option2" label="Second option" />
        <DSRadioButton value="option3" label="Third option" />
      </DSRadioGroup>
    </div>
  )
}

export function DSRadioGroupSimpleDescriptionDemo() {
  const [value, setValue] = useState<string>('any')
  return (
    <div
      className="p-4 bg-white rounded-md border"
      style={{borderColor: 'var(--ds-border-default)'}}
    >
      <DSRadioGroup label="Direction" value={value} onChange={setValue}>
        <DSRadioButton value="any" label="Any" />
        <DSRadioButton value="in" label="In" subLabel="(e.g. deposits, refunds)" />
        <DSRadioButton
          value="out"
          label="Out"
          subLabel="(e.g. purchases, charges)"
        />
      </DSRadioGroup>
    </div>
  )
}

export function DSRadioGroupBlockDemo() {
  const [value, setValue] = useState<string>('option1')
  return (
    <div
      className="p-4 bg-white rounded-md border"
      style={{borderColor: 'var(--ds-border-default)'}}
    >
      <DSRadioGroup label="Label" value={value} onChange={setValue} variant="block">
        <DSRadioButton value="option1" label="First option" />
        <DSRadioButton value="option2" label="Second option" />
        <DSRadioButton value="option3" label="Third option" />
      </DSRadioGroup>
    </div>
  )
}

export function DSRadioGroupBlockDescriptionDemo() {
  const [value, setValue] = useState<string>('any')
  return (
    <div
      className="p-4 bg-white rounded-md border"
      style={{borderColor: 'var(--ds-border-default)'}}
    >
      <DSRadioGroup
        label="Direction"
        value={value}
        onChange={setValue}
        variant="block"
      >
        <DSRadioButton value="any" label="Any" />
        <DSRadioButton value="in" label="In" subLabel="(e.g. deposits, refunds)" />
        <DSRadioButton
          value="out"
          label="Out"
          subLabel="(e.g. purchases, charges)"
        />
      </DSRadioGroup>
    </div>
  )
}

export function DSRadioGroupHorizontalDemo() {
  const [value, setValue] = useState<string>('option1')
  return (
    <div
      className="p-4 bg-white rounded-md border"
      style={{borderColor: 'var(--ds-border-default)'}}
    >
      <DSRadioGroup
        label="Select one"
        value={value}
        onChange={setValue}
        layout="row"
      >
        <DSRadioButton value="option1" label="First option" />
        <DSRadioButton value="option2" label="Second option" />
        <DSRadioButton value="option3" label="Third option" />
      </DSRadioGroup>
    </div>
  )
}

export function DSRadioGroupErrorDemo() {
  const [value, setValue] = useState<string>('')
  return (
    <div
      className="p-4 bg-white rounded-md border"
      style={{borderColor: 'var(--ds-border-default)'}}
    >
      <DSRadioGroup
        label="Select one (required)"
        value={value}
        onChange={setValue}
        errorMessage="Please select an option"
      >
        <DSRadioButton value="option1" label="First option" />
        <DSRadioButton value="option2" label="Second option" />
        <DSRadioButton value="option3" label="Third option" />
      </DSRadioGroup>
    </div>
  )
}

export function DSRadioGroupDisabledDemo() {
  return (
    <div
      className="flex flex-col gap-4 p-4 bg-white rounded-md border"
      style={{borderColor: 'var(--ds-border-default)'}}
    >
      <DSRadioGroup label="Disabled radio group" value="option1" disabled>
        <DSRadioButton value="option1" label="First option" />
        <DSRadioButton value="option2" label="Second option" />
        <DSRadioButton value="option3" label="Third option" />
      </DSRadioGroup>
    </div>
  )
}

export const dsRadioGroupVariantComponents: Record<string, React.ComponentType> = {
  'Simple (Default)': DSRadioGroupSimpleDemo,
  'Simple with Description': DSRadioGroupSimpleDescriptionDemo,
  Block: DSRadioGroupBlockDemo,
  'Block with Description': DSRadioGroupBlockDescriptionDemo,
  Horizontal: DSRadioGroupHorizontalDemo,
  'Error State': DSRadioGroupErrorDemo,
  Disabled: DSRadioGroupDisabledDemo,
}
