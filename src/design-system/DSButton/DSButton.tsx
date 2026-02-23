/**
 * Design System — Button Component
 * Migrated from mercury-web/src/design-system/DSButton/
 *
 * Flattened: DSUnstyledButton + DSButtonBase + DSButton merged.
 * Removed analytics. Simple CSS spinner replaces DSLoadingDots/DSLoadingSpinner.
 */
import DSText from '@/design-system/DSText/DSText'
import type {IconDefinition} from '@fortawesome/fontawesome-svg-core'
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import classnames from 'classnames'
import React from 'react'
import styles from './DSButton.module.css'

export type TDSButtonVariantStyle =
  | 'primary'
  | 'secondary'
  | 'tertiary'
  | 'destructive'
  | 'floating'

export type TDSButtonSize = 'small' | 'large'

type TIconSide = 'left' | 'right' | 'center'

export interface DSButtonProps extends Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  'className'
> {
  variant: {
    style: TDSButtonVariantStyle
    size: TDSButtonSize
    icon?: {
      icon: IconDefinition
      side: TIconSide
    }
  }

  appearDisabled?: boolean
  appearHovered?: boolean
  loading?: boolean
  className?: string

  /**
   * When false, skips `e.preventDefault()` on click.
   * Needed for Ariakit MenuButton integration.
   * @default true
   */
  preventDefault?: boolean
}

const DSButton = React.forwardRef<HTMLButtonElement, DSButtonProps>(
  (
    {
      variant,
      appearDisabled,
      appearHovered,
      loading,
      disabled,
      className,
      children,
      type,
      onClick,
      preventDefault: preventDefaultProp = true,
      ...htmlButtonProps
    },
    ref,
  ) => {
    const iconOnly = variant.icon?.side === 'center'
    const isDisabled = disabled || loading

    const buttonClassNames = classnames(
      styles.button,
      styles[variant.size],
      styles[variant.style],
      (appearDisabled || isDisabled) && styles.appearDisabled,
      appearHovered && styles.forceHover,
      loading && styles.loading,
      className,
    )

    const iconSizeClass = iconOnly
      ? styles.iconOnly
      : variant.size === 'large'
        ? styles.iconLarge
        : styles.iconSmall

    const renderIcon = () => {
      if (!variant.icon) {
        return null
      }
      return (
        <FontAwesomeIcon
          icon={variant.icon.icon}
          className={classnames(
            styles.icon,
            iconSizeClass,
            styles[variant.icon.side],
            loading && styles.hidden,
          )}
        />
      )
    }

    return (
      <button
        ref={ref}
        type={type ?? 'button'}
        disabled={isDisabled}
        className={buttonClassNames}
        onClick={e => {
          if (preventDefaultProp && type !== 'submit') {
            e.preventDefault()
          }
          onClick?.(e)
        }}
        {...htmlButtonProps}
      >
        {loading && !iconOnly && (
          <span className={styles.loadingDots}>
            <span className={styles.spinner} />
          </span>
        )}
        {loading && iconOnly && (
          <span
            className={classnames(
              styles.loadingSpinner,
              styles.buttonLoadingSpinner,
            )}
          >
            <span className={styles.spinner} />
          </span>
        )}
        {variant.icon && iconOnly && (
          <>
            {renderIcon()}
            <span className={styles.visuallyHiddenLabel}>{children}</span>
          </>
        )}
        {variant.icon?.side === 'left' && renderIcon()}
        {!iconOnly && (
          <DSText
            tag="div"
            size={variant.size === 'large' ? 'body-default-demi' : 'body-default'}
            className={loading ? styles.hidden : undefined}
          >
            {children}
          </DSText>
        )}
        {variant.icon?.side === 'right' && renderIcon()}
      </button>
    )
  },
)

DSButton.displayName = 'DSButton'

export default DSButton
