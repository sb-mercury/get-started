/**
 * Design System — Modal Component
 * Migrated from mercury-web/src/design-system/DSModal/
 *
 * Uses Ariakit Dialog instead of react-modal.
 * Stripped: analyticsEvent, useAnalytics, safely.
 */
import DSCard from '@/design-system/DSCard/DSCard'
import {DSModalContext} from '@/design-system/DSModal/modalContext'
import {Dialog, useDialogStore} from '@ariakit/react'
import classnames from 'classnames'
import type React from 'react'
import styles from './DSModal.module.css'

type TPositionY = 'center' | 'top96'
type TModalPredefinedSize = 'small' | 'medium' | 'large' | 'xLarge'
type TModalSize = TModalPredefinedSize | 'custom'

const sizeToClassMap: Record<TModalPredefinedSize, string> = {
  small: styles.small,
  medium: styles.medium,
  large: styles.large,
  xLarge: styles.xlarge,
}

export interface IModalBaseProps {
  classNames?: {
    container?: string
    overlay?: string
    modalContent?: string
    cardBackground?: string
  }

  cardDivider?: boolean
  noBackgroundColor?: boolean
  noPadding?: boolean
  disableAutoCenter?: boolean
  onRequestClose: () => void
  positionY?: TPositionY
  shouldCloseOnEsc?: boolean
  shouldCloseOnOverlayClick?: boolean
  size?: TModalSize
  overlayChildren?: React.ReactNode
  children?: React.ReactNode
}

const DSModal = ({
  cardDivider,
  children,
  classNames,
  noBackgroundColor,
  noPadding = false,
  onRequestClose,
  overlayChildren,
  positionY = 'center',
  shouldCloseOnEsc = true,
  shouldCloseOnOverlayClick = true,
  size = 'small',
  disableAutoCenter = false,
}: IModalBaseProps) => {
  const isCustomSize = size === 'custom'

  const dialogStore = useDialogStore({
    open: true,
    setOpen: open => {
      if (!open) {
        onRequestClose()
      }
    },
  })

  const getOverlayClass = (): string | undefined => {
    if (classNames?.overlay) {
      return classNames.overlay
    } else if (noBackgroundColor) {
      return undefined
    }
    return styles.backgroundColor
  }

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldCloseOnOverlayClick && e.target === e.currentTarget) {
      onRequestClose()
    }
  }

  return (
    <Dialog
      store={dialogStore}
      portal
      preventBodyScroll
      hideOnEscape={shouldCloseOnEsc}
      hideOnInteractOutside={false}
      className={classnames(styles.overlay, getOverlayClass())}
      onClick={handleOverlayClick}
      render={<div />}
    >
      <div
        className={classnames(
          styles.modal,
          disableAutoCenter && styles.disableAutoCenter,
          positionY !== 'center' && styles[positionY],
          classNames?.modalContent,
        )}
      >
        <DSModalContext.Provider value>
          {children && (
            <DSCard
              className={classnames(
                styles.card,
                !noPadding && styles.defaultPadding,
                classNames?.container,
                !isCustomSize && sizeToClassMap[size],
              )}
              transparentBackground={cardDivider}
              noHover
            >
              {cardDivider ? (
                <>
                  <div className={styles.cardDividerFirstHalf} />
                  <div className={styles.cardDividerSecondHalf} />
                </>
              ) : (
                <div
                  className={classnames(
                    styles.cardBackground,
                    classNames?.cardBackground,
                  )}
                />
              )}
              {children}
            </DSCard>
          )}
          {overlayChildren}
        </DSModalContext.Provider>
      </div>
    </Dialog>
  )
}

export default DSModal
