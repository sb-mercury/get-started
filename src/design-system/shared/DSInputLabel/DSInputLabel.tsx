import DSText from '@/design-system/DSText/DSText'
import classnames from 'classnames'
import React from 'react'
import styles from './DSInputLabel.module.css'

export interface DSInputLabelProps {
  /** Content of the label. Accepts an arbitrary React node (e.g. tooltip). */
  label: React.ReactNode

  className?: string

  /**
   * If `true`, the label turns grey to match the disabled state.
   * @default false
   */
  disabled?: boolean

  /**
   * If `true`, the label turns red to indicate an error state.
   * @default false
   */
  error?: boolean

  /** HTML `for` attribute linking the label to its input. */
  htmlFor: string | undefined

  /** Sets the label's `id` attribute. */
  id?: string

  onClick?: (e: React.MouseEvent<HTMLLabelElement>) => void
}

const DSInputLabel = ({
  className,
  disabled = false,
  error = false,
  htmlFor,
  id,
  label,
  onClick,
}: DSInputLabelProps) => {
  return (
    <DSText
      className={classnames(
        styles.label,
        error && styles.error,
        disabled && styles.disabled,
        className,
      )}
      htmlFor={htmlFor}
      id={id}
      onClick={onClick}
      size="label"
      tag="label"
    >
      {label}
    </DSText>
  )
}

export default DSInputLabel
