import type {IDSRadioButtonProps} from '@/design-system/DSRadioGroup/DSRadioButton/DSRadioButton'
import {DSRadioButtonVariantContext} from '@/design-system/DSRadioGroup/variantContext'
import type {TDSRadioButtonVariant} from '@/design-system/DSRadioGroup/variantContext'
import DSText from '@/design-system/DSText/DSText'
import DSDefaultInputError from '@/design-system/shared/DSDefaultInputError/DSDefaultInputError'
import type {RadioGroupProps} from '@ariakit/react'
import {RadioGroup, RadioProvider, useRadioStore} from '@ariakit/react'
import classnames from 'classnames'
import React, {useId} from 'react'
import styles from './DSRadioGroup.module.css'

export interface IDSRadioGroupProps<Value extends string> {
  classNames?: {
    wrapper?: string
    label?: string
    radioGroup?: string
  }
  label: React.ReactNode
  layout?: 'column' | 'row'
  hideLabel?: boolean
  disabled?: RadioGroupProps['disabled']
  value?: Value | null
  onChange?: (next: Value) => void
  defaultValue?: IDSRadioButtonProps<Value>['value']
  errorMessage?: string
  children?: React.ReactNode
  variant?: TDSRadioButtonVariant
}

const DSRadioGroup = <Value extends string = string>({
  children,
  classNames: classNamesProp,
  disabled,
  defaultValue,
  errorMessage,
  hideLabel,
  label,
  layout = 'column',
  onChange,
  value,
  variant = 'default',
}: IDSRadioGroupProps<Value>) => {
  const uniqueId = useId()
  const labelId = `${uniqueId}-label`
  const errorMessageId = `${uniqueId}-error-message`

  const radioGroupStore = useRadioStore({
    id: uniqueId,
    value,
    ...(onChange && {
      setValue: next => {
        if (disabled) {
          return
        }
        if (next === value) {
          return
        }
        onChange(next as Value)
      },
    }),
    ...(defaultValue !== undefined && {defaultValue}),
  })

  return (
    <div className={classNamesProp?.wrapper}>
      <RadioProvider store={radioGroupStore}>
        <DSRadioButtonVariantContext.Provider value={variant}>
          <DSText
            tag="p"
            size="label"
            className={classnames(styles.groupLabel, classNamesProp?.label, {
              [styles.disabledLabel]: disabled,
              [styles.hideLabel]: hideLabel,
              [styles.errorLabel]: errorMessage,
            })}
            id={labelId}
          >
            {label}
          </DSText>
          <RadioGroup
            render={props => <fieldset disabled={disabled} {...props} />}
            className={classnames(styles.radioGroup, classNamesProp?.radioGroup, {
              [styles.columnLayout]: layout === 'column',
              [styles.rowLayout]: layout === 'row',
            })}
            aria-labelledby={labelId}
            {...(errorMessage && {
              'aria-errormessage': errorMessageId,
            })}
            aria-invalid={Boolean(errorMessage)}
          >
            {children}
          </RadioGroup>

          {errorMessage && (
            <DSDefaultInputError id={errorMessageId}>
              {errorMessage}
            </DSDefaultInputError>
          )}
        </DSRadioButtonVariantContext.Provider>
      </RadioProvider>
    </div>
  )
}

DSRadioGroup.displayName = 'DSRadioGroup'

export default DSRadioGroup
