/**
 * Design System — DSPhoneInput
 * Migrated from mercury-web/src/design-system/DSPhoneInput/
 *
 * Stripped: analyticsEvent, analyticsEventLocation, dataTestId,
 * session-replay-mask, ramda isNil.
 * Replaced: ~/data/countriesLists with local countryData,
 * DSCountryFlag from shared with local DSCountryFlag.
 */
import {DSUnstyledButton} from '@/design-system/DSButton/Subcomponents/DSUnstyledButton'
import type {IDSTextInputBaseProps} from '@/design-system/DSTextInput/DSTextInputBase/DSTextInputBase'
import DSTextInputBase from '@/design-system/DSTextInput/DSTextInputBase/DSTextInputBase'
import DSTooltip from '@/design-system/DSTooltip/DSTooltip'
import {faCaretDown} from '@fortawesome/pro-solid-svg-icons'
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import classnames from 'classnames'
import parsePhoneNumberFromString, {getCountryCallingCode} from 'libphonenumber-js'
import {
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import type React from 'react'
import DSCountryFlag from './DSCountryFlag'
import {useMergedState} from './hooks'
import DSPhoneInputCountryPicker from './Subcomponents/DSPhoneInputCountryPicker/DSPhoneInputCountryPicker'
import type {TDSPhoneInputCountryPickerProps} from './Subcomponents/DSPhoneInputCountryPicker/DSPhoneInputCountryPicker'
import type {TCountryCodeWithPhoneSupport} from './types'
import {
  calculateCursorPosition,
  countDigitsBeforeCursor,
  formatNumber,
  getCountryFromPhoneNumber,
  pickInitialCountry,
} from './utils'
import styles from './DSPhoneInput.module.css'

export interface IDSPhoneInputProps extends Omit<
  IDSTextInputBaseProps,
  'classNames' | 'onChange' | 'value' | 'noPaddingOnInputBox' | 'label'
> {
  buttonClassName?: string
  classNames?: {
    wrapper?: string
  }
  countries?: TCountryCodeWithPhoneSupport[]
  label: string
  onChange?: (value: string) => void
  preferredCountry?: TCountryCodeWithPhoneSupport
  value: string
  inputRef?: React.Ref<HTMLInputElement | null>
}

export const DSPhoneInput = ({
  buttonClassName,
  countries,
  classNames,
  label,
  noWrapperMargin,
  onChange,
  preferredCountry,
  value: valueFromProps,
  inputRef,
  ...dsTextProps
}: IDSPhoneInputProps) => {
  const phoneInputRef = useRef<HTMLInputElement>(null)
  useImperativeHandle(inputRef, () => phoneInputRef.current!)

  const shouldSetCursorPositionRef = useRef<number | null>(null)

  const [inputValue, setInputValue] = useMergedState(
    useMemo(() => formatNumber(valueFromProps), [valueFromProps]),
  )
  const [shouldFocusPhoneInput, setShouldFocusPhoneInput] = useState(false)
  const [underlineFocus, setUnderlineFocus] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [country, setCountry] = useState<TCountryCodeWithPhoneSupport>(() =>
    pickInitialCountry(valueFromProps, preferredCountry, countries),
  )
  const [isCountryDirty, setIsCountryDirty] = useState(false)

  useEffect(() => {
    const callingCode = getCountryCallingCode(country)
    const callingCodeWithPlus = `+${callingCode}`

    if (preferredCountry && !isCountryDirty && inputValue === callingCodeWithPlus) {
      setCountry(pickInitialCountry(undefined, preferredCountry, countries))
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preferredCountry, countries])

  useEffect(() => {
    const callingCode = getCountryCallingCode(country)
    const callingCodeWithPlus = `+${callingCode}`

    if (inputValue.startsWith(callingCodeWithPlus)) {
      return
    }

    const maybeParsed = parsePhoneNumberFromString(inputValue)
    const maybeCallingCode = maybeParsed?.countryCallingCode

    if (maybeCallingCode && inputValue.startsWith(`+${maybeCallingCode}`)) {
      const withReplacedCode = inputValue.replace(
        `+${maybeCallingCode}`,
        callingCodeWithPlus,
      )
      const formatted = formatNumber(withReplacedCode)
      setInputValue(formatted)
      onChange?.(formatted)
      return
    }

    if (!inputValue.startsWith('+')) {
      const withAddedCode = `${callingCodeWithPlus}${inputValue}`
      const formatted = formatNumber(withAddedCode)
      setInputValue(formatted)
      onChange?.(formatted)
      return
    }

    setInputValue(callingCodeWithPlus)
    onChange?.(callingCodeWithPlus)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [country])

  useEffect(() => {
    const maybeNewCountry = getCountryFromPhoneNumber(valueFromProps, countries)
    if (maybeNewCountry && maybeNewCountry !== country) {
      setCountry(maybeNewCountry)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [valueFromProps, countries])

  useEffect(() => {
    if (shouldSetCursorPositionRef.current != null) {
      phoneInputRef.current?.setSelectionRange(
        shouldSetCursorPositionRef.current,
        shouldSetCursorPositionRef.current,
      )
      shouldSetCursorPositionRef.current = null
    }
  })

  useLayoutEffect(() => {
    if (!searchOpen && shouldFocusPhoneInput && phoneInputRef.current) {
      setShouldFocusPhoneInput(false)
      const endIndex = phoneInputRef.current.value.length
      phoneInputRef.current.focus()
      phoneInputRef.current.setSelectionRange(endIndex, endIndex)
    }
  }, [shouldFocusPhoneInput, searchOpen])

  const onSearchSelectCountry = (countryOption: TCountryCodeWithPhoneSupport) => {
    onSearchClose()
    setCountry(countryOption)
    setIsCountryDirty(true)
  }

  const onSearchOpen = () => {
    setSearchOpen(true)
  }

  const onSearchClose = () => {
    setSearchOpen(false)
    setShouldFocusPhoneInput(true)
  }

  const onPhoneInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const valueOrEmpty = event.target.value || ''
    let changedValue = valueOrEmpty.replace(/[^0-9+()\-\s]+/, '')

    if (changedValue.length === 0 || changedValue === '+') {
      shouldSetCursorPositionRef.current = changedValue.length
      onChange?.(changedValue)
      setInputValue(changedValue)
      return
    }

    const originalCursorPosition = phoneInputRef.current?.selectionStart || 0
    let digitsBeforeCursor = countDigitsBeforeCursor(
      valueOrEmpty,
      originalCursorPosition,
    )

    if (!changedValue.startsWith('+')) {
      const countryFromInputUS = getCountryFromPhoneNumber(
        changedValue.startsWith('1') ? `+${changedValue}` : `+1${changedValue}`,
        countries,
      )
      const countryFromInput = getCountryFromPhoneNumber(
        `+${changedValue}`,
        countries,
      )
      const callingCode = getCountryCallingCode(
        countryFromInputUS === 'US'
          ? countryFromInputUS
          : (countryFromInput ?? country),
      )
      const startsWithCallingCode = changedValue.startsWith(callingCode)
      const prefix = startsWithCallingCode ? '+' : `+${callingCode}`
      changedValue = `${prefix}${changedValue}`
      digitsBeforeCursor += prefix.length - 1
    }

    const maybeNewCountry = getCountryFromPhoneNumber(changedValue, countries)
    if (maybeNewCountry && maybeNewCountry !== country) {
      setCountry(maybeNewCountry)
    }

    const formatted = formatNumber(changedValue)
    const newCursorPosition = calculateCursorPosition(formatted, digitsBeforeCursor)
    shouldSetCursorPositionRef.current = newCursorPosition

    setInputValue(formatted)
    onChange?.(formatted)
  }

  const onPhoneInputFocus = (event: React.FocusEvent<HTMLInputElement>) => {
    setUnderlineFocus(true)
    dsTextProps.onFocus?.(event)
  }

  const onPhoneInputBlur = (event: React.FocusEvent<HTMLInputElement>) => {
    setUnderlineFocus(false)
    dsTextProps.onBlur?.(event)
  }

  const hasError = dsTextProps.errorMessage != null

  const countryPickerProps: TDSPhoneInputCountryPickerProps = {
    countries,
    label: 'Country code',
    labelHidden: dsTextProps.labelHidden,
    noWrapperMargin,
    onRequestClose: onSearchClose,
    preferredCountry,
    selectCountry: onSearchSelectCountry,
  }

  return (
    <div className={classNames?.wrapper}>
      {!searchOpen && (
        <DSTextInputBase
          {...dsTextProps}
          label={label}
          noPaddingOnInputBox
          classNames={{
            inputBox: classnames(
              styles.inputBoxReset,
              styles.phoneInputBox,
              hasError && styles.error,
              underlineFocus && styles.focus,
            ),
          }}
          noWrapperMargin={noWrapperMargin}
          onBlur={onPhoneInputBlur}
          onChange={onPhoneInputChange}
          onFocus={onPhoneInputFocus}
          value={inputValue}
          toInput={inputProps => (
            <>
              <DSTooltip
                tooltipText="Edit country code"
                isChildFocusable
                tooltipPlacement="bottom-start"
              >
                <DSUnstyledButton
                  className={classnames(
                    styles.countryButton,
                    underlineFocus ? styles.topRoundedLeft : styles.fullRoundedLeft,
                    buttonClassName,
                  )}
                  disabled={inputProps.disabled}
                  onClick={onSearchOpen}
                >
                  <DSCountryFlag country={country} className={styles.flag} />
                  <FontAwesomeIcon
                    icon={faCaretDown}
                    className={styles.caret}
                    aria-hidden
                  />
                </DSUnstyledButton>
              </DSTooltip>
              <input
                {...inputProps}
                autoComplete="tel"
                type="tel"
                ref={phoneInputRef}
              />
            </>
          )}
        />
      )}

      {searchOpen && <DSPhoneInputCountryPicker {...countryPickerProps} />}
    </div>
  )
}

export default DSPhoneInput
