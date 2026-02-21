/**
 * Design System — Checkbox Component
 * Migrated from mercury-web/src/design-system/DSCheckbox/
 *
 * Flattened: DSUnstyledCheckbox + DSCheckbox merged into one file.
 * Removed analytics integration.
 */
import classnames from 'classnames'
import React from 'react'
import styles from './DSCheckbox.module.css'

export type TChecked = boolean | 'indeterminate'

export interface DSCheckboxLabel {
  content: React.ReactNode
  subLabel?: {
    content: React.ReactNode
    placement: 'right' | 'bottom'
  }
}

export type TDSCheckboxStyle = 'default' | 'block'

export interface DSCheckboxProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  'onClick' | 'checked' | 'className' | 'type'
> {
  checked?: TChecked
  label?: DSCheckboxLabel
  checkboxStyle?: TDSCheckboxStyle
  className?: string
  fillContainer?: boolean

  onClick?: (
    event:
      | React.MouseEvent<HTMLInputElement>
      | React.KeyboardEvent<HTMLInputElement>,
  ) => void

  /** @default false */
  inTable?: boolean
}

const DSCheckbox = React.forwardRef<HTMLInputElement, DSCheckboxProps>(
  (props, ref) => {
    const {
      onClick,
      onKeyDown,
      checked,
      label,
      checkboxStyle = 'default',
      className,
      fillContainer,
      disabled,
      inTable,
      id,
      style,
      ...htmlCheckboxProps
    } = props

    const inputRef = React.useRef<HTMLInputElement>(null)
    React.useImperativeHandle<HTMLInputElement | null, HTMLInputElement | null>(
      ref,
      () => inputRef.current,
    )

    React.useEffect(() => {
      if (inputRef?.current) {
        inputRef.current.indeterminate = checked === 'indeterminate'
      }
    }, [checked])

    const isDefault = checkboxStyle === 'default'
    const isBlock = checkboxStyle === 'block'
    const subLabelIsRight = label?.subLabel?.placement === 'right'

    const inputProps: React.InputHTMLAttributes<HTMLInputElement> & {
      ref: React.RefObject<HTMLInputElement | null>
    } = {
      id,
      ref: inputRef,
      type: 'checkbox',
      ...htmlCheckboxProps,
      disabled,
      checked: checked != null ? checked === true : undefined,
      onChange: event => {
        if (checked != null) {
          event.currentTarget.indeterminate = checked === 'indeterminate'
        }
        htmlCheckboxProps.onChange?.(event)
      },
      onClick: e => onClick?.(e),
      onKeyDown: e => {
        onKeyDown?.(e)
      },
    }

    const wrapperClass = classnames(
      className,
      styles.checkboxWrapper,
      isDefault && styles.defaultCheckboxWrapper,
      isBlock && styles.blockCheckboxWrapper,
      disabled && styles.disabled,
      isDefault && subLabelIsRight && styles.fillContainer,
      isBlock && fillContainer && styles.fillContainer,
      inTable && styles.inTable,
    )

    const checkboxClass = classnames(
      styles.checkbox,
      isDefault && styles.defaultCheckbox,
      isBlock && styles.blockCheckbox,
    )

    const inputClass = classnames(styles.input, isDefault && styles.defaultInput)

    if (!label) {
      return (
        <div className={wrapperClass} style={style}>
          <input {...inputProps} className={inputClass} />
          <div className={checkboxClass} />
        </div>
      )
    }

    return (
      <label className={wrapperClass} style={style}>
        <input {...inputProps} className={inputClass} />
        <div className={checkboxClass} />

        <div
          className={classnames(
            isDefault && styles.defaultCheckboxLabel,
            isBlock && styles.blockCheckboxLabel,
            isBlock && fillContainer && styles.fillContainer,
            label.subLabel?.placement === 'right' && styles.subLabelPlacementRight,
            label.subLabel?.placement === 'bottom' && styles.subLabelPlacementBottom,
          )}
        >
          <div className={styles.content}>{label.content}</div>

          {label.subLabel && (
            <div className={styles.subLabel}>{label.subLabel.content}</div>
          )}
        </div>
      </label>
    )
  },
)

DSCheckbox.displayName = 'DSCheckbox'

export default DSCheckbox
