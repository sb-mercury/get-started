/**
 * Design System — Modal Split Form Component
 * Migrated from mercury-web/src/design-system/DSModal/DSModalSplitForm/
 *
 * A modal variant that uses cardDivider to split the modal into two halves.
 * Includes an optional title bar with icon and optional close button.
 *
 * Stripped: SVG CloseIcon (replaced with button + FontAwesome faXmark),
 * colorNameToVar (replaced with inline CSS variable), deprecated
 * DSModalSplitFormTitleBar export.
 */
import {Icon} from '@/components/ui/icon'
import DSModal from '@/design-system/DSModal/DSModal'
import type {IModalBaseProps} from '@/design-system/DSModal/DSModal'
import DSText from '@/design-system/DSText/DSText'
import type {IconDefinition} from '@fortawesome/fontawesome-svg-core'
import {faXmark} from '@fortawesome/pro-solid-svg-icons'
import classnames from 'classnames'
import type React from 'react'
import styles from './DSModalSplitForm.module.css'

export interface IModalSplitFormProps extends Omit<IModalBaseProps, 'cardDivider'> {
  title?: React.ReactNode
  showCloseIcon?: boolean
  iconProps?: {icon: IconDefinition}
  children?: React.ReactNode
}

const DSModalSplitForm = ({
  title,
  showCloseIcon,
  iconProps,
  children,
  ...modalBaseProps
}: IModalSplitFormProps) => {
  return (
    <DSModal {...modalBaseProps} cardDivider>
      {showCloseIcon && (
        <button
          className={styles.closeIcon}
          onClick={modalBaseProps.onRequestClose}
          aria-label="Close"
          type="button"
        >
          <Icon icon={faXmark} />
        </button>
      )}
      {title && (
        <div className={styles.splitTitleContainer}>
          {iconProps && (
            <Icon icon={iconProps.icon} style={{color: 'var(--ds-icon-tertiary)'}} />
          )}
          <DSText
            tag="h2"
            size="title-eyebrow"
            color="text-default"
            className={classnames(
              styles.splitTitle,
              !!iconProps && styles.splitTitleWithIcon,
            )}
          >
            {title}
          </DSText>
        </div>
      )}
      {children}
    </DSModal>
  )
}

export default DSModalSplitForm
