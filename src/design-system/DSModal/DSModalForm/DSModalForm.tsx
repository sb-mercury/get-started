/**
 * Design System — Modal Form Component
 * Migrated from mercury-web/src/design-system/DSModal/DSModalForm/
 *
 * A modal variant with a title, optional sub-heading, optional close icon,
 * and arbitrary children content. Uses DSModal as the base layer.
 *
 * Stripped: SVG CloseIcon (replaced with button + FontAwesome faXmark).
 */
import {Icon} from '@/components/ui/icon'
import DSModal from '@/design-system/DSModal/DSModal'
import type {IModalBaseProps} from '@/design-system/DSModal/DSModal'
import DSText from '@/design-system/DSText/DSText'
import {faXmark} from '@fortawesome/pro-solid-svg-icons'
import classnames from 'classnames'
import type React from 'react'
import styles from './DSModalForm.module.css'

export interface IModalFormProps extends Omit<IModalBaseProps, 'cardDivider'> {
  title: React.ReactNode
  subHeading?: React.ReactNode
  showCloseIcon?: boolean
  children?: React.ReactNode
  classNames?: IModalBaseProps['classNames']
}

const DSModalForm = ({
  title,
  subHeading,
  showCloseIcon,
  children,
  classNames,
  ...modalBaseProps
}: IModalFormProps) => {
  return (
    <DSModal {...modalBaseProps} classNames={classNames}>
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
      <DSText
        tag="h2"
        size="title-secondary"
        color="text-title"
        className={classnames(
          !!subHeading && styles.titleWithSubHeading,
          !subHeading && !!children && styles.titleWithChildren,
          showCloseIcon && styles.titleWithCloseIcon,
        )}
      >
        {title}
      </DSText>
      {subHeading && (
        <DSText
          tag="h3"
          size="body-secondary"
          color="text-secondary"
          className={classnames(!!children && styles.subHeadingWithChildren)}
        >
          {subHeading}
        </DSText>
      )}
      {children}
    </DSModal>
  )
}

export default DSModalForm
