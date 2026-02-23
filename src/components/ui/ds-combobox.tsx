/**
 * Compatibility shim — delegates to the new design-system DSCombobox.
 * Consumers import { DSCombobox, ComboboxOption } from here.
 */
import DSComboboxDS from '@/design-system/DSCombobox/DSCombobox'
import type {IDSComboboxOption} from '@/design-system/DSCombobox/types'
import classnames from 'classnames'

export interface ComboboxOption {
  value: string
  label: string
  disabled?: boolean
}

export type DSComboboxVariant = 'default' | 'inline'

export interface DSComboboxProps {
  variant?: DSComboboxVariant
  label?: string
  value?: string
  placeholder?: string
  options: ComboboxOption[]
  onChange?: (value: string) => void
  helpText?: string
  error?: boolean
  errorMessage?: string
  disabled?: boolean
  clearable?: boolean
  containerClassName?: string
  triggerClassName?: string
  align?: 'start' | 'center' | 'end'
}

function DSCombobox({
  label,
  value,
  placeholder = 'Select...',
  options,
  onChange,
  helpText,
  error = false,
  errorMessage,
  disabled = false,
  clearable = false,
  containerClassName,
  triggerClassName,
}: DSComboboxProps) {
  const dsOptions: IDSComboboxOption<string>[] = options.map(opt => ({
    value: opt.value,
    label: opt.label,
    optionDisabled: opt.disabled,
  }))

  return (
    <DSComboboxDS<string>
      label={label ?? ''}
      hideLabel={!label}
      value={value}
      placeholder={placeholder}
      options={dsOptions}
      onChange={onChange}
      helpText={helpText}
      errorMessage={errorMessage ?? (error ? 'Invalid selection' : undefined)}
      disabled={disabled}
      showClearButtonOnHover={clearable}
      onClear={() => onChange?.('')}
      className={classnames(containerClassName, triggerClassName)}
    />
  )
}

export {DSCombobox}
