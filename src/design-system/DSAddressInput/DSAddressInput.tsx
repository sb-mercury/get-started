/**
 * Migrated from mercury-web/src/design-system/DSAddressInput/index.tsx
 *
 * Changes from mercury-web:
 * - Replaced Google Maps API integration with mock address suggestions
 * - Uses DSCombobox directly instead of DSComboboxInput + DSComboboxListBox
 * - Removed: useGoogleMapsApi, useMergeRefs, analyticsEventLocation,
 *   dontLoadGoogleMaps, countryFilter, isNil/isEmpty (ramda/utils)
 * - Replaced: OmitStrict -> Omit, generateUniqueId -> useId
 * - Simplified open/close state (DSCombobox manages its own)
 */

import DSCombobox from '@/design-system/DSCombobox/DSCombobox'
import type {IDSComboboxOption} from '@/design-system/DSCombobox/types'
import classnames from 'classnames'
import {useCallback, useMemo, useState} from 'react'
import {filterMockSuggestions} from './mockData'
import type {TAddressCanBeBlank} from './types'
import styles from './DSAddressInput.module.css'

export const NO_RESULTS_TEXT = 'Type an address to search'

export interface TDSAddressInputProps {
  /** Label displayed above the input */
  label: React.ReactNode

  /** Whether to visually hide the label (still accessible) */
  hideLabel?: boolean

  /** Error message to display below the input */
  errorMessage?: string

  /** Help text displayed below the input */
  helpText?: string

  /** Custom id for the input element */
  id?: string

  /** Additional class name for the wrapper */
  className?: string

  /** Whether the input is disabled */
  disabled?: boolean

  /** Placeholder text for the input */
  placeholder?: string

  /** The current value of the address input field */
  inputText?: string

  /**
   * Handler called whenever an option is selected from the dropdown.
   */
  onSelectAddress: (address: TAddressCanBeBlank, placeId: string | undefined) => void

  /**
   * Handler called whenever the address input field text changes.
   */
  onInputTextChange: (text: string) => void

  /** Handler called when the input loses focus */
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void

  /** Handler called when the input gains focus */
  onFocus?: (e: React.FocusEvent<HTMLInputElement>) => void
}

/**
 * An input that suggests full addresses based on entered text.
 *
 * In this prototype, suggestions come from a mock dataset instead
 * of the Google Maps API. The component wraps DSCombobox and
 * converts address selection into a structured address object.
 */
const DSAddressInput = ({
  label,
  hideLabel,
  errorMessage,
  helpText,
  id,
  className,
  disabled = false,
  placeholder = 'Search for an address...',
  inputText = '',
  onSelectAddress,
  onInputTextChange,
  onBlur,
  onFocus,
}: TDSAddressInputProps) => {
  const [selectedValue, setSelectedValue] = useState<string | undefined>(undefined)

  // Filter mock suggestions based on current input text
  const addressOptions: IDSComboboxOption<string>[] = useMemo(() => {
    const suggestions = filterMockSuggestions(inputText)
    return suggestions.map(s => ({
      label: s.label,
      value: s.placeId,
    }))
  }, [inputText])

  const handleChange = useCallback(
    (placeId: string) => {
      const suggestions = filterMockSuggestions(inputText)
      const match = suggestions.find(s => s.placeId === placeId)
      if (match) {
        setSelectedValue(placeId)
        onInputTextChange(match.address.address1)
        onSelectAddress(match.address, match.placeId)
      }
    },
    [inputText, onInputTextChange, onSelectAddress],
  )

  const handleInputChange = useCallback(
    (text: string) => {
      setSelectedValue(undefined)
      onInputTextChange(text)
    },
    [onInputTextChange],
  )

  return (
    <div className={classnames(styles.addressInputWrapper, className)}>
      <DSCombobox
        label={label}
        hideLabel={hideLabel}
        errorMessage={errorMessage}
        helpText={helpText}
        id={id}
        disabled={disabled}
        placeholder={placeholder}
        options={addressOptions}
        value={selectedValue}
        onChange={handleChange}
        onInputChange={handleInputChange}
        onBlur={onBlur}
        onFocus={onFocus}
        noResultsCustomText={
          inputText.trim() ? 'No addresses found' : NO_RESULTS_TEXT
        }
        acceptInternalValue
      />
    </div>
  )
}

DSAddressInput.displayName = 'DSAddressInput'

export default DSAddressInput
