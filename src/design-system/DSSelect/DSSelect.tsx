import DSText from '@/design-system/DSText/DSText'
import DSDefaultInputError from '@/design-system/shared/DSDefaultInputError/DSDefaultInputError'
import DSInputHelpText from '@/design-system/shared/DSInputHelpText/DSInputHelpText'
import DSInputLabel from '@/design-system/shared/DSInputLabel/DSInputLabel'
import type {SelectPopoverProps} from '@ariakit/react'
import {
  Select,
  SelectArrow,
  SelectItem,
  SelectLabel,
  SelectPopover,
  useSelectStore,
} from '@ariakit/react'
import {faCaretDown, faCheck} from '@fortawesome/pro-solid-svg-icons'
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import classnames from 'classnames'
import React from 'react'
import styles from './DSSelect.module.css'

/**
 * A fake value that is not in the options.
 * We use this to prevent Ariakit from selecting the first option by default.
 */
const FAKE_VALUE = 'FAKE-VALUE-DO-NOT-USE-998223523!'

export interface DSSelectOption<T extends string> {
  /** Display text of the option. This is what the user will see in the menu. */
  label: string
  /** Value of the option. This need not match the label. */
  value: T
  /** An optional sub-label, displayed beneath the main label. */
  subLabel?: string
}

type AcceptedPopoverProps = Pick<SelectPopoverProps, 'onClose' | 'autoFocus'>

export interface DSSelectProps<T extends string> extends AcceptedPopoverProps {
  /**
   * A label to name the input (accepts a ReactNode or a string).
   *
   * Please provide one even if you don't want to display it —
   * it's necessary for accessibility!
   *
   * If you don't want to see the label visually, hide it with
   * the `labelHidden` prop.
   */
  label: React.ReactNode

  /**
   * The options to display in the Select.
   * If you have more than 7 options, consider using a Combobox instead.
   */
  options: DSSelectOption<T>[]

  /** The currently selected value. */
  value: T | undefined

  /**
   * Handler called whenever an option is selected. Unlike the base HTML
   * `onChange`, this handler receives the typed value of the selected
   * option rather than an event.
   */
  onChange: (value: T) => void

  classNames?: {
    /** Classname to be set on the parent `div` element. */
    wrapper?: string
  }

  /**
   * When `true`, disables the input.
   * @default false
   */
  disabled?: boolean

  /**
   * Error message to display below the input box.
   * If truthy, the component will also show the error state.
   */
  errorMessage?: string

  /**
   * Displays helper text below the DSSelect.
   * Use this to provide additional information regarding the select's purpose.
   */
  helpText?: string

  /**
   * When `true`, hides the label visually but keeps it in the DOM
   * for assistive technologies.
   * @default false
   */
  labelHidden?: boolean

  /** An optional placeholder to display when no option is selected. */
  placeholder?: string

  /**
   * Whether to flip the menu when it overflows the viewport.
   * @default true
   */
  flip?: SelectPopoverProps['flip']
}

const DSSelect = <T extends string>({
  classNames,
  disabled,
  errorMessage,
  helpText,
  label,
  labelHidden,
  onChange,
  options,
  placeholder,
  value,
  onClose,
  autoFocus,
  flip = true,
}: DSSelectProps<T>) => {
  const [open, setOpen] = React.useState(Boolean(autoFocus))

  const selectStore = useSelectStore({
    open,
    setOpen,
    setValue: (newValue: string) => {
      const match = options.find(o => o.value === newValue)
      if (match) {
        onChange(match.value)
      }
    },
    value: value ?? FAKE_VALUE,
  })

  const labelId = React.useId()
  const errorMessageId = React.useId()
  const helpTextId = React.useId()

  const showError = Boolean(errorMessage)
  const showHelpText = Boolean(helpText) && !showError
  const isAnOptionSelected = options.some(o => o.value === value)
  const selectedOptionLabel = options.find(o => o.value === value)?.label

  return (
    <div
      className={classnames(
        styles.selectWrapper,
        classNames?.wrapper,
        disabled && styles.disabled,
      )}
    >
      <SelectLabel store={selectStore}>
        <DSInputLabel
          className={classnames(labelHidden && styles.hiddenLabel)}
          disabled={disabled}
          error={showError}
          htmlFor={undefined}
          id={labelId}
          label={label}
        />
      </SelectLabel>

      <Select
        aria-describedby={showHelpText ? helpTextId : undefined}
        aria-errormessage={showError ? errorMessageId : undefined}
        aria-invalid={showError}
        className={classnames(styles.select, showError && styles.error)}
        disabled={disabled}
        store={selectStore}
      >
        <DSText
          className={styles.displayedValue}
          color={isAnOptionSelected ? 'text-default' : 'text-placeholder'}
          size="body-default"
        >
          {isAnOptionSelected ? selectedOptionLabel : placeholder}
        </DSText>
        <SelectArrow>
          <FontAwesomeIcon className={styles.caretIcon} icon={faCaretDown} />
        </SelectArrow>
      </Select>

      <SelectPopover
        onClose={onClose}
        autoFocus={autoFocus}
        autoFocusOnHide={false}
        className={classnames(styles.selectPopover, open && styles.open)}
        flip={flip}
        gutter={6}
        sameWidth
        store={selectStore}
      >
        {options.map(option => (
          <SelectItem
            key={option.value}
            className={styles.selectItem}
            focusOnHover={false}
            value={option.value}
          >
            <div className={styles.selectItemVisual}>
              {option.value === value && (
                <FontAwesomeIcon className={styles.selectItemIcon} icon={faCheck} />
              )}
              <DSText
                className={styles.selectItemLabel}
                color="text-emphasized"
                size="body-default"
              >
                {option.label}
              </DSText>
              {option.subLabel && (
                <DSText
                  className={styles.selectItemSubLabel}
                  color="text-default"
                  size="tiny"
                >
                  {option.subLabel}
                </DSText>
              )}
            </div>
          </SelectItem>
        ))}
      </SelectPopover>

      {showHelpText && (
        <DSInputHelpText
          className={styles.selectHelpText}
          disabled={disabled}
          id={helpTextId}
        >
          {helpText}
        </DSInputHelpText>
      )}

      {showError && (
        <DSDefaultInputError className={styles.selectError} id={errorMessageId}>
          {errorMessage}
        </DSDefaultInputError>
      )}
    </div>
  )
}

export default DSSelect
