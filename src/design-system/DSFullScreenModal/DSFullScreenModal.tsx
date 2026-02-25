/**
 * Design System — Full Screen Modal
 *
 * Full-viewport overlay for multi-step flows and focused tasks.
 * Supports standard (with sidebar) and chromeless (no sidebar) layouts.
 * Uses Ariakit Dialog for focus management, escape key, and scroll locking.
 */
import DSButton from '@/design-system/DSButton/DSButton'
import DSMercuryLogo from '@/design-system/DSMercuryLogo/DSMercuryLogo'
import {Dialog, useDialogStore} from '@ariakit/react'
import {faXmark} from '@fortawesome/pro-solid-svg-icons'
import classnames from 'classnames'
import type React from 'react'
import styles from './DSFullScreenModal.module.css'

export interface DSFullScreenModalProps {
  /** Called when the modal requests close (escape key or close button) */
  onRequestClose: () => void
  /** Main content area */
  children: React.ReactNode
  /**
   * Sidebar content — when provided, renders the standard 3-column
   * layout; when omitted, renders the chromeless layout with a
   * floating logo bar.
   */
  sidebar?: React.ReactNode
  /** Organization name for the chromeless layout logo bar */
  orgName?: string
  /** Close button accessible label */
  closeLabel?: string
  /** Additional className for the overlay */
  className?: string
}

const DSFullScreenModal = ({
  onRequestClose,
  children,
  sidebar,
  orgName = 'MTS LLC',
  closeLabel = 'Close',
  className,
}: DSFullScreenModalProps) => {
  const hasSidebar = sidebar != null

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
      {!hasSidebar && (
        <div className={styles.logoBar}>
          <DSMercuryLogo variant="icon" className={styles.logo} />
          <div className={styles.logoDivider} />
          <span className={classnames('text-body-demi', styles.orgName)}>
            {orgName}
          </span>
        </div>
      )}
      <div className={hasSidebar ? styles.layoutStandard : styles.layoutChromeless}>
        {hasSidebar ? (
          <div className={styles.sidebarColumn}>{sidebar}</div>
        ) : (
          <div />
        )}
        <div className={styles.contentColumn}>{children}</div>
        <div className={styles.closeColumn} />
      </div>
      <DSButton
        variant={{
          style: 'tertiary',
          size: 'small',
          icon: {icon: faXmark, side: 'center'},
        }}
        className={styles.closeButton}
        onClick={onRequestClose}
        aria-label={closeLabel}
      >
        {closeLabel}
      </DSButton>
    </Dialog>
  )
}

DSFullScreenModal.displayName = 'DSFullScreenModal'

export default DSFullScreenModal
