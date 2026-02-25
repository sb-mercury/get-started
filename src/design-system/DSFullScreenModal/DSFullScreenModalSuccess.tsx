/**
 * Design System — Full Screen Modal Success Variant
 *
 * Full-viewport overlay with centered content for success/celebration
 * screens. Features a distinct background and a minimal close control.
 * Uses Ariakit Dialog for focus management and accessibility.
 */
import DSUnstyledButton from '@/design-system/DSButton/Subcomponents/DSUnstyledButton'
import {Dialog, useDialogStore} from '@ariakit/react'
import classnames from 'classnames'
import type React from 'react'
import styles from './DSFullScreenModalSuccess.module.css'

export interface DSFullScreenModalSuccessProps {
  /** Called when the modal requests close (escape key or close button) */
  onRequestClose: () => void
  /** Centered content area */
  children: React.ReactNode
  /** Additional className for the overlay */
  className?: string
}

const DSFullScreenModalSuccess = ({
  onRequestClose,
  children,
  className,
}: DSFullScreenModalSuccessProps) => {
  const dialogStore = useDialogStore({
    open: true,
    setOpen: open => {
      if (!open) {
        onRequestClose()
      }
    },
  })

  return (
    <Dialog
      store={dialogStore}
      portal
      preventBodyScroll
      hideOnEscape
      hideOnInteractOutside={false}
      className={classnames(styles.overlay, className)}
      render={<div />}
    >
      <div className={styles.layout}>
        <div className={styles.closeArea}>
          <DSUnstyledButton
            className={styles.closeButton}
            onClick={onRequestClose}
            aria-label="Close"
          >
            <span className={styles.closeX}>&times;</span>
            <span className={classnames('text-tiny', styles.closeEsc)}>esc</span>
          </DSUnstyledButton>
        </div>
        <div className={styles.content}>{children}</div>
      </div>
    </Dialog>
  )
}

DSFullScreenModalSuccess.displayName = 'DSFullScreenModalSuccess'

export default DSFullScreenModalSuccess
