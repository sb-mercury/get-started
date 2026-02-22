/**
 * Design System - DSChip
 */
import {DSUnstyledButton} from '@/design-system/DSButton/Subcomponents/DSUnstyledButton'
import type {
  TDSChipElement,
  TDSChipElementTypeMap,
  TDSChipProps,
} from '@/design-system/DSChip/types'
import {isControlIconConfig} from '@/design-system/DSChip/types'
import DSText from '@/design-system/DSText/DSText'
import {forwardRefForGenericComponent} from '@/utils/forwardRefForGenericComponent'
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import classnames from 'classnames'
import {isNotNil} from 'ramda'
import React from 'react'
import styles from './DSChip.module.css'

/**
 * Data attribute applied to DSChip control icon button.
 * Allows parent components to identify and handle clicks on the control
 * icon separately from the main chip element.
 */
export const DSCHIP_CONTROL_ICON_BUTTON_DATA_ATTR = 'data-dschip-control-icon'

/**
 * A polymorphic chip component for displaying compact, focused
 * information. Supports both static and interactive variants.
 */
export const DSChip = forwardRefForGenericComponent(
  <Element extends TDSChipElement = 'div'>(
    {
      active = false,
      as: asProp,
      classNames,
      controlIcon,
      decorativeIcon,
      disabled = false,
      label,
      truncate = false,
      ...mainElementProps
    }: TDSChipProps<Element>,
    ref: React.ForwardedRef<TDSChipElementTypeMap[Element]>,
  ) => {
    const resolvedMainElement = asProp ?? 'div'

    const hasDecorativeIcon = isNotNil(decorativeIcon)
    const hasControlIcon = isNotNil(controlIcon)
    const hasControlIconConfig = isControlIconConfig(controlIcon)
    const controlIconHasAction = hasControlIconConfig && isNotNil(controlIcon.action)
    const isMainElementInteractive = resolvedMainElement === 'button'

    return (
      <span
        className={classnames(
          styles.chip,
          {
            [styles.inactive]: !active,
            [styles.active]: active,
            [styles.truncateText]: truncate,
            [styles.disabled]: disabled,
          },
          classNames?.wrapper,
        )}
      >
        {React.createElement(resolvedMainElement, {
          ref,
          'aria-disabled': disabled,
          ...(isMainElementInteractive && {disabled}),
          className: classnames(
            styles.mainElement,
            {
              [styles.interactive]: isMainElementInteractive,
            },
            classNames?.mainElement,
          ),
          children: (
            <>
              {hasDecorativeIcon && (
                <span className={styles.decorativeIcon}>
                  <FontAwesomeIcon icon={decorativeIcon} className={styles.icon} />
                </span>
              )}

              <DSText
                className={classnames(styles.label, classNames?.label)}
                size="body-default"
              >
                {label}
              </DSText>

              {hasControlIcon && hasControlIconConfig && !controlIconHasAction && (
                <span className={styles.controlIcon}>
                  <FontAwesomeIcon icon={controlIcon.icon} className={styles.icon} />
                </span>
              )}
            </>
          ),
          ...mainElementProps,
        })}

        {/* Config-driven icon button for common control scenarios */}
        {hasControlIcon && hasControlIconConfig && controlIcon.action && (
          <DSUnstyledButton
            {...{[DSCHIP_CONTROL_ICON_BUTTON_DATA_ATTR]: true}}
            aria-label={controlIcon.action.ariaLabel}
            className={classnames(styles.externalControl, styles.controlIcon)}
            disabled={disabled}
            onClick={controlIcon.action.onClick}
          >
            <FontAwesomeIcon className={styles.icon} icon={controlIcon.icon} />
          </DSUnstyledButton>
        )}

        {/* Flexible control slot for advanced use cases */}
        {hasControlIcon && !hasControlIconConfig && (
          <span className={classnames(styles.externalControl, styles.controlIcon)}>
            {controlIcon}
          </span>
        )}
      </span>
    )
  },
)

// displayName is set via Object.assign since forwardRefForGenericComponent
// returns a plain function type without the displayName property.
Object.assign(DSChip, {displayName: 'DSChip'})
