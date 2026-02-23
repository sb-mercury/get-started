import DSText from '@/design-system/DSText/DSText'
import DSDefaultInputError from '@/design-system/shared/DSDefaultInputError/DSDefaultInputError'
import DSInputLabel from '@/design-system/shared/DSInputLabel/DSInputLabel'
import DSInputPopoverError from '@/design-system/shared/DSInputPopoverError/DSInputPopoverError'
import type {TDSInputPopoverErrorPopoverPosition} from '@/design-system/shared/DSInputPopoverError/DSInputPopoverError'
import type {TDSTextInputType} from '@/design-system/shared/types'
import {colorNameToVar} from '@/design-system/tokens/colors/utils'
import type {FontAwesomeIconProps} from '@fortawesome/react-fontawesome'
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import classnames from 'classnames'
import React, {useId, useState} from 'react'
import styles from './DSTextInputBase.module.css'

type TAcceptedAttributesForInput = Pick<
  React.InputHTMLAttributes<HTMLInputElement>,
  // <input> attributes that this Provider sends directly to
  // `toInput` from its props.
  | 'maxLength'
  | 'autoFocus'
  | 'placeholder'
  | 'inputMode'
  | 'pattern'
  | 'disabled'
  | 'onClick'
  | 'role'
  | 'aria-controls'
  | 'aria-expanded'
  | 'autoCapitalize'
  // <input> attributes accepted as props that this Provider
  // modifies before passing to `toInput`.
  | 'id'
  | 'name'
  | 'onBlur'
  | 'onFocus'
  | 'onKeyDown'
  | 'onChange'
  | 'autoComplete'
> & {
  // <input> attributes that this Provider sends directly to
  // `toInput` from its props, but with modified types.
  value?: string | number
  min?: string | number
  max?: string | number
}

/**
 * These are passed on to the actual input via toInput(inputProps).
 * They should all be used on the provided-to <input>.
 */
export type TToInputProps = TAcceptedAttributesForInput &
  Pick<
    React.InputHTMLAttributes<HTMLInputElement>,
    // <input> attributes that this Provider does not accept
    // as a prop, but does send to `toInput`.
    'className'
  > &
  Pick<
    React.HTMLAttributes<HTMLInputElement>,
    // <input> attributes that this Provider does not accept
    // as a prop, but does send to `toInput`.
    'aria-describedby' | 'aria-errormessage' | 'aria-invalid'
  >

export type TDSTextInputClassNamesProps = {
  /** CSS class for the error message bubble */
  errorBubble?: string
  /** CSS class for the HTML <input> */
  input?: string
  /** CSS class for the div that wraps the label inside the TextInput */
  label?: string
  /** CSS class to apply to the prefix, if supplied. */
  prefix?: string
  /** CSS class for the wrapper around the label and input */
  textInputWrapper?: string
  /** CSS class for the outermost div */
  wrapper?: string
  /** CSS class for the input box */
  inputBox?: string
  /** CSS class for the suffix, if supplied. */
  suffix?: string
  /** CSS class for the helpText, if supplied. */
  helpText?: string
}

/**
 * Common input props. Wrappers of this class can extend this
 * for their own props.
 */
export interface IDSTextInputBaseProps extends TAcceptedAttributesForInput {
  /** CSS class to be set on the various subcomponents */
  classNames?: TDSTextInputClassNamesProps

  /**
   * When `true`, disables autocomplete for this field by
   * setting a fake autocomplete value.
   *
   * @default false
   */
  disableAutocomplete?: boolean

  /**
   * Error message to display below the input box.
   * If truthy, the component will render the error state.
   */
  errorMessage?: React.ReactNode

  /**
   * When true, uses a `DSInputPopoverError` rather than a
   * `DSDefaultInputError`.
   *
   * @default false
   */
  popoverError?: boolean

  /**
   * When `popoverError` is true, use this prop to set the
   * position of the tooltip.
   */
  popoverPosition?: TDSInputPopoverErrorPopoverPosition

  /**
   * When true, removes the rounding from the bottom corners
   * of the input.
   *
   * @default false
   */
  flatBottomVariant?: boolean

  /**
   * Adds focus to the element provided when the user hits
   * the `Enter` key.
   */
  focusOnEnter?: HTMLElement | null

  /**
   * Helper text to be displayed below the input.
   */
  helpText?: React.ReactNode

  /**
   * When true, the component will not display the error
   * message, even if one is provided.
   *
   * @default false
   */
  hideErrorMessage?: boolean

  /**
   * If provided, will display a FontAwesome icon to the left
   * of the input.
   */
  iconProps?: FontAwesomeIconProps

  /**
   * A label to name the input (accepts a ReactNode or string).
   * Provide one even if you don't want to display it -- it's
   * necessary for accessibility.
   */
  label?: React.ReactNode

  /**
   * When 'true', hides the label visually, but keeps it
   * present in the DOM for assistive technologies.
   *
   * @default false
   */
  labelHidden?: boolean

  /**
   * When true, removes the default top margin of `12px`.
   *
   * @default false
   */
  noWrapperMargin?: boolean

  /**
   * When true, removes the default `6px` right margin on
   * the `prefix`.
   *
   * @default false
   */
  noPrefixMargin?: boolean

  /**
   * When true, removes the default `7px 12px` padding on
   * the `inputBox`.
   *
   * @default false
   */
  noPaddingOnInputBox?: boolean

  /** A visual-only prefix to the text input's input */
  prefix?: React.ReactNode

  /** A visual-only suffix to the text input's input */
  suffix?: React.ReactNode

  /** Value of the input. */
  value?: string | number

  /** Minimum value for input. */
  min?: string | number

  /** Maximum value for input. */
  max?: string | number

  /**
   * Sets the `type` attribute of the input.
   *
   * @default 'text'
   */
  inputType?: TDSTextInputType

  /**
   * Provides an element to the right of the inputBox.
   * Primarily for `DSPasswordInput`.
   */
  toRightOfInputBox?: React.ReactElement

  /**
   * When false, the HTML `input` will be a much smaller
   * target area for focus.
   *
   * @default true
   */
  suffixFocusesInput?: boolean
}

// Private props including toInput render-prop
interface IPrivateDSTextInputBaseProps extends IDSTextInputBaseProps {
  /**
   * Provides things a DSTextInput wrapper class should use
   * when creating the HTML <input>
   */
  toInput: (
    inputProps: TToInputProps,
    inputType?: TDSTextInputType,
  ) => React.ReactElement | React.ReactElement[]
}

const DSTextInputBase = ({
  // Destructure all TAcceptedAttributesForInput props
  maxLength,
  autoFocus,
  placeholder,
  inputMode,
  pattern,
  disabled,
  onClick,
  role,
  'aria-controls': ariaControls,
  'aria-expanded': ariaExpanded,
  autoCapitalize,
  id,
  name,
  onBlur,
  onFocus,
  onKeyDown,
  onChange,
  autoComplete,
  value,
  min,
  max,

  // DSTextInputBase-specific props
  classNames: extraClassNames = {},
  disableAutocomplete,
  errorMessage,
  popoverError,
  popoverPosition,
  flatBottomVariant,
  focusOnEnter,
  helpText,
  hideErrorMessage,
  iconProps,
  label,
  labelHidden,
  noWrapperMargin,
  noPrefixMargin,
  noPaddingOnInputBox,
  prefix,
  suffix,
  inputType,
  toRightOfInputBox,
  suffixFocusesInput,

  // Private render-prop
  toInput,
}: IPrivateDSTextInputBaseProps) => {
  const [_inputFocused, setInputFocused] = useState(false)
  const uniqueId = useId()
  const suffixFocusesInputVal = suffixFocusesInput ?? true

  const onInputFocus = (focusEvent: React.FocusEvent<HTMLInputElement>) => {
    onFocus?.(focusEvent)
    setInputFocused(true)
  }

  const onInputBlur = (blurEvent: React.FocusEvent<HTMLInputElement>) => {
    onBlur?.(blurEvent)
    setInputFocused(false)
  }

  const onInputKeyDown = (keyEvent: React.KeyboardEvent<HTMLInputElement>) => {
    if (keyEvent.isPropagationStopped()) {
      return
    }

    onKeyDown?.(keyEvent)

    if (keyEvent.key === 'Enter') {
      let wasHandled = false

      if (focusOnEnter) {
        focusOnEnter.focus()
        wasHandled = true
      }

      if (wasHandled) {
        // Prevent the onKeyPress event from being called
        // for this onKeyDown event.
        keyEvent.preventDefault()
      }
    }
  }

  const onInputChange = (changeEvent: React.ChangeEvent<HTMLInputElement>) => {
    onChange?.(changeEvent)
  }

  const idString = id || uniqueId
  const nameString = name || idString

  const isLabelPresent = label != null

  const helpTextId = `${idString}-helptext`
  const errorMessageId = `${idString}-errormessage`

  const inputProps: TToInputProps = {
    // <input> attributes sent directly from props
    maxLength,
    autoFocus,
    placeholder,
    inputMode,
    role,
    'aria-controls': ariaControls,
    'aria-expanded': ariaExpanded,
    pattern,
    disabled,
    value,
    min,
    max,
    onClick,
    autoCapitalize,

    // Modified attributes
    id: idString,
    name: nameString,
    onBlur: onInputBlur,
    onFocus: onInputFocus,
    onKeyDown: onInputKeyDown,
    onChange: onInputChange,

    className: classnames(styles.input, extraClassNames.input),
    autoComplete: disableAutocomplete ? 'nope' : autoComplete,
    'aria-describedby': helpTextId,
    'aria-errormessage': errorMessageId,
    'aria-invalid': Boolean(errorMessage),
  }

  const hasError = !!errorMessage && !disabled
  const hasValue = !!value

  return (
    <div
      className={classnames(
        styles.provideDSTextInput,
        noWrapperMargin && styles.noWrapperMargin,
        extraClassNames.wrapper,
      )}
    >
      <div
        className={classnames(
          styles.textInputWrapper,
          extraClassNames.textInputWrapper,
        )}
      >
        {isLabelPresent && (
          <DSInputLabel
            htmlFor={idString}
            label={label}
            className={classnames(
              styles.label,
              extraClassNames.label,
              labelHidden && styles.hidden,
              hasError && styles.error,
            )}
            error={hasError}
            disabled={disabled}
          />
        )}
        <div className={styles.inputBoxWrapper}>
          <div
            className={classnames(
              styles.inputBox,
              noPaddingOnInputBox && styles.noPaddingOnInputBox,
              extraClassNames?.inputBox,
              hasValue && styles.hasValue,
              hasError && styles.error,
              disabled && styles.disabled,
              flatBottomVariant && styles.flatBottom,
            )}
            onClick={() => {
              // Input box is styled with padding for other
              // elements which aren't the actual input but
              // should transfer focus to the input when any
              // part of the component is clicked.
              const inputElement = document.getElementById(
                idString,
              ) as HTMLInputElement
              if (suffixFocusesInputVal) {
                inputElement?.focus()
              }
            }}
          >
            {toInput(inputProps, inputType || 'text')}
            {prefix && (
              <div
                className={classnames(
                  styles.prefix,
                  noPrefixMargin && styles.noPrefixMargin,
                  extraClassNames.prefix,
                )}
              >
                {prefix}
              </div>
            )}
            {iconProps && (
              <FontAwesomeIcon
                color={colorNameToVar('icon-tertiary')}
                className={styles.icon}
                style={{
                  width: 13,
                  height: 24,
                }}
                {...iconProps}
              />
            )}
            {hasError && errorMessage && popoverError && !hideErrorMessage && (
              <DSInputPopoverError
                errorMessage={errorMessage}
                classNames={{
                  wrapper: styles.popoverError,
                  popoverBubble: extraClassNames.errorBubble,
                }}
                id={errorMessageId}
                popoverPosition={popoverPosition}
              />
            )}
            {suffix && (
              <div
                className={classnames(
                  styles.suffix,
                  popoverError && styles.withSpaceForError,
                  extraClassNames?.suffix,
                )}
              >
                {suffix}
              </div>
            )}
          </div>
          {toRightOfInputBox}
        </div>
        {hasError && errorMessage && !popoverError && !hideErrorMessage ? (
          <DSDefaultInputError className={styles.errorMessage} id={errorMessageId}>
            {errorMessage}
          </DSDefaultInputError>
        ) : (
          <>
            {helpText && (
              <DSText
                size="tiny"
                color={disabled ? 'text-disabled' : 'text-tertiary'}
                className={classnames(
                  styles.helpText,
                  extraClassNames.helpText,
                  disabled && styles.disabled,
                )}
                id={helpTextId}
              >
                {helpText}
              </DSText>
            )}
          </>
        )}
      </div>
    </div>
  )
}

DSTextInputBase.displayName = 'DSTextInputBase'

export default DSTextInputBase
