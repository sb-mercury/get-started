import type {
  IDSTextInputBaseProps,
  TToInputProps,
} from '@/design-system/DSTextInput/DSTextInputBase/DSTextInputBase'
import DSTextInputBase from '@/design-system/DSTextInput/DSTextInputBase/DSTextInputBase'
import classnames from 'classnames'
import React from 'react'
import type {TextMaskNextState, TextMaskProps} from 'react-text-mask-hoc'
import {InputAdapter} from 'react-text-mask-hoc'
import styles from './DSTextInputMasked.module.css'

type IOptionalComponentTextMaskProps = Omit<TextMaskProps, 'Component'>

export interface IDSTextInputMaskedProps extends Omit<
  IDSTextInputBaseProps,
  'onChange'
> {
  /**
   * Any component that takes `TextMaskProps` such as a
   * `MaskedDateInput` or `MaskedSSNInput`.
   */
  textMaskComponent: React.ComponentType<TextMaskProps>

  /**
   * Additional optional `TextMaskProps` passed to the
   * `textMaskComponent`.
   */
  textMaskProps?: IOptionalComponentTextMaskProps | object

  /**
   * Callback called when the input changes. Provides the
   * updated value string instead of a React ChangeEvent.
   */
  onChange?: (newValue: string) => void
}

const DSTextInputMasked = React.forwardRef<
  HTMLInputElement,
  IDSTextInputMaskedProps
>(
  (
    {
      textMaskProps,
      onChange,
      textMaskComponent: TextMaskComponent,
      ...inputBaseProps
    },
    ref,
  ) => (
    <DSTextInputBase
      {...inputBaseProps}
      toInput={(inputProps: TToInputProps) => {
        const onChangeForTextMask = (
          changeEvent: React.ChangeEvent<HTMLInputElement>,
          nextState: TextMaskNextState,
        ) => {
          changeEvent.persist()
          onChange?.(nextState.value)
        }
        const textMaskInputProps = {
          ...inputProps,
          onChange: onChangeForTextMask,
        }
        return (
          <TextMaskComponent
            {...textMaskProps}
            {...textMaskInputProps}
            className={classnames(
              (textMaskProps as IOptionalComponentTextMaskProps)?.className,
              inputProps.className,
              styles.input,
            )}
            componentRef={componentRef => {
              if (ref) {
                if (typeof ref === 'function') {
                  ref(componentRef && componentRef.input)
                } else {
                  ref.current = componentRef && componentRef.input
                }
              }
            }}
            type={inputBaseProps.inputType || 'text'}
            Component={InputAdapter}
          />
        )
      }}
    />
  ),
)

DSTextInputMasked.displayName = 'DSTextInputMasked'

export default DSTextInputMasked
