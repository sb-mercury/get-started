/**
 * Design System — ToggleSwitch
 * Migrated from mercury-web/src/design-system/DSToggleSwitch/
 *
 * Removed analytics, type-zoo OmitStrict, generateUniqueId.
 */
import DSText from '@/design-system/DSText/DSText'
import classnames from 'classnames'
import React from 'react'
import styles from './DSToggleSwitch.module.css'

export interface IDSToggleSwitchProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  'onClick' | 'className' | 'checked' | 'children'
> {
  checked?: boolean
  className?: string
  disabled?: boolean
  label: React.ReactNode
  hideLabel?: boolean
  labelPosition?: 'left' | 'right'
}

const DSToggleSwitch = ({
  checked = false,
  className,
  disabled,
  id,
  label,
  hideLabel = false,
  labelPosition = 'right',
  onChange,
  ...htmlInputProps
}: IDSToggleSwitchProps) => {
  const generatedId = React.useId()
  const uniqueId = id || generatedId

  const leftLabel = labelPosition === 'left'
  const rightLabel = labelPosition === 'right'

  return (
    <div
      className={classnames(
        styles.dsToggleSwitchWrapper,
        checked && styles.checked,
        leftLabel && styles.leftLabel,
        rightLabel && styles.rightLabel,
        disabled && styles.disabled,
        className,
      )}
    >
      <DSText
        size="body-default"
        tag="label"
        htmlFor={uniqueId}
        className={classnames(styles.label, hideLabel && styles.hidden)}
      >
        {label}
      </DSText>

      <input
        id={uniqueId}
        type="checkbox"
        checked={checked}
        className={styles.switch}
        disabled={disabled}
        onChange={onChange}
        role="switch"
        {...htmlInputProps}
      />
    </div>
  )
}

DSToggleSwitch.displayName = 'DSToggleSwitch'

export default DSToggleSwitch
