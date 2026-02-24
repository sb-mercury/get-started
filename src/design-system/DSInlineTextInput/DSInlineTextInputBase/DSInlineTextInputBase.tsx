/**
 * Design System — DSInlineTextInputBase
 * Migrated from mercury-web/src/design-system/DSInlineTextInput/
 * Subcomponents/DSInlineTextInputBase/
 *
 * Stripped: dataTestIds, DISABLE_AUTOCOMPLETE_STRING (inlined),
 * generateUniqueId → useId(), changeEvent.persist() (React 17+),
 * text-input-iOS-font-size mixin (no iOS runtime class).
 */
import DSInputPopoverError from '@/design-system/shared/DSInputPopoverError/DSInputPopoverError'
import type {TDSInputPopoverErrorPopoverPosition} from '@/design-system/shared/DSInputPopoverError/DSInputPopoverError'
import classnames from 'classnames'
import React, {useId} from 'react'
import {handleFocusAndBlurOnEnter} from '../utils'
import styles from './DSInlineTextInputBase.module.css'

/**
 * Chrome ignores `autocomplete="off"`. Using a string that
 * the browser doesn't recognise tricks it into skipping
 * autocomplete/autofill.
 */
const DISABLE_AUTOCOMPLETE_STRING = 'garbage'

type TAcceptedAttributesForInput = Pick<
  React.InputHTMLAttributes<HTMLInputElement>,
  | 'autoFocus'
  | 'disabled'
  | 'id'
  | 'inputMode'
  | 'max'
  | 'maxLength'
  | 'min'
  | 'onBlur'
  | 'onClick'
  | 'onFocus'
  | 'readOnly'
  | 'placeholder'
  | 'autoComplete'
  | 'name'
  | 'onChange'
  | 'onKeyDown'
>

/**
 * Props passed to the actual `<input>` via `toInput(inputProps)`.
 */
type TToInputProps = {
  value?: string | number
} & TAcceptedAttributesForInput &
  Pick<React.InputHTMLAttributes<HTMLInputElement>, 'className'> &
  Pick<React.HTMLAttributes<HTMLInputElement>, 'aria-errormessage' | 'aria-invalid'>

/**
 * Common input props. Wrappers of this class can extend this
 * for their own props. Everything listed here is consumed/applied
 * by this Base except `inputRef`.
 */
export interface IDSInlineTextInputBaseProps extends TAcceptedAttributesForInput {
  /** Blur on Enter. Overridden by `focusOnEnter`. */
  blurOnEnter?: boolean

  /** CSS classes for sub-elements. */
  classNames?: {
    backgroundWrapper?: string
    errorBubble?: string
    input?: string
    inputAndAffixes?: string
    wrapper?: string
  }

  /** Disables autocomplete with a fake value. */
  disableAutocomplete?: boolean

  /** Error message displayed in a popover. Also triggers error state. */
  errorMessage?: string

  /** Focus this element on Enter. */
  focusOnEnter?: HTMLElement | null

  /** Ref for the inner `<input>`. */
  inputRef?:
    | React.Ref<HTMLInputElement>
    | ((instance: HTMLInputElement | null) => void)

  /** Keep placeholder visible while focused. */
  keepPlaceholderWhileFocused?: boolean

  /** Disable inner padding. */
  noPadding?: boolean

  /** Disable text styles on prefix/suffix. */
  noTextStyles?: boolean

  /** Visual prefix (e.g. "$"). */
  prefix?: React.ReactNode

  /** Error popover position. */
  errorPopoverPosition?: TDSInputPopoverErrorPopoverPosition

  /** Inline styles for the outer wrapper. */
  style?: React.CSSProperties

  /** Visual suffix (e.g. "%"). */
  suffix?: React.ReactNode

  /** Input value. */
  value?: string | number
}

interface IPrivateDSInlineInputBaseProps extends IDSInlineTextInputBaseProps {
  /**
   * Render function that receives mandatory input props.
   */
  toInput: (inputProps: TToInputProps) => React.JSX.Element | React.JSX.Element[]
}

/**
 * Base component for all Inline Text Inputs.
 *
 * For everyday purposes, use `DSInlineTextInput` or one of
 * its variants.
 */
const DSInlineTextInputBase = (props: IPrivateDSInlineInputBaseProps) => {
  const uniqueId = useId()
  const idString = props.id || uniqueId
  const errorMessageId = `${idString}-errormessage`

  const onInputKeyDown = (keyEvent: React.KeyboardEvent<HTMLInputElement>) => {
    if (keyEvent.isPropagationStopped()) {
      return
    }

    props.onKeyDown?.(keyEvent)

    handleFocusAndBlurOnEnter(keyEvent, props.focusOnEnter, props.blurOnEnter)
  }

  const onInputChange = (changeEvent: React.ChangeEvent<HTMLInputElement>) => {
    props.onChange?.(changeEvent)
  }

  const nameString = props.name || props.id

  const inputProps: TToInputProps = {
    autoComplete: props.disableAutocomplete
      ? DISABLE_AUTOCOMPLETE_STRING
      : props.autoComplete,
    autoFocus: props.autoFocus,
    className: classnames(
      styles.input,
      props.classNames?.input,
      props.classNames?.inputAndAffixes,
      props.keepPlaceholderWhileFocused && styles.keepPlaceholderWhileFocused,
      props.noTextStyles && styles.noTextStyles,
    ),
    disabled: props.disabled,
    id: props.id,
    inputMode: props.inputMode,
    max: props.max,
    maxLength: props.maxLength,
    min: props.min,
    name: nameString,
    onBlur: props.onBlur,
    onChange: onInputChange,
    onClick: props.onClick,
    onFocus: props.onFocus,
    onKeyDown: onInputKeyDown,
    placeholder: props.placeholder,
    readOnly: props.readOnly,
    value: props.value,
    'aria-errormessage': errorMessageId,
    'aria-invalid': Boolean(props.errorMessage),
  }

  return (
    <div
      style={props.style}
      className={classnames(styles.outerInputWrapper, props.classNames?.wrapper)}
    >
      <div
        className={classnames(
          styles.innerInputWrapper,
          props.classNames?.backgroundWrapper,
          props.noPadding && styles.noPadding,
          props.disabled && styles.disabled,
          !!props.errorMessage && styles.error,
        )}
      >
        <div className={styles.inputAndAffixesWrapper}>
          {props.prefix && (
            <div
              className={classnames(
                styles.prefix,
                props.classNames?.inputAndAffixes,
                props.disabled && styles.disabled,
                props.noTextStyles && styles.noTextStyles,
              )}
            >
              {props.prefix}
            </div>
          )}

          {props.toInput(inputProps)}

          {props.suffix && (
            <div
              className={classnames(
                styles.suffix,
                props.classNames?.inputAndAffixes,
                props.disabled && styles.disabled,
                props.noTextStyles && styles.noTextStyles,
              )}
            >
              {props.suffix}
            </div>
          )}

          {props.errorMessage && (
            <DSInputPopoverError
              classNames={{
                errorIcon: styles.errorIcon,
                popoverBubble: props.classNames?.errorBubble,
              }}
              id={errorMessageId}
              errorMessage={props.errorMessage}
              popoverPosition={props.errorPopoverPosition}
            />
          )}
        </div>
      </div>
    </div>
  )
}

DSInlineTextInputBase.displayName = 'DSInlineTextInputBase'

export default DSInlineTextInputBase
