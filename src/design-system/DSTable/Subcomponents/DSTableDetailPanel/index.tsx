/**
 * Design System -- DSTableDetailPanel
 * Migrated from mercury-web DSTableDetailPanel.
 *
 * Stripped: analytics, VirtualizedTableContext, debounced maxHeight calc,
 * DSCard wrapper, DSTooltip, DSDropdownMenu overflow actions.
 * Simplified to a fixed-position slide-in panel for table row details.
 */
import type {IconDefinition} from '@fortawesome/fontawesome-svg-core'
import classnames from 'classnames'
import React, {useEffect, useId, useRef} from 'react'
import DSTableDetailPanelHeader from './DSTableDetailPanelHeader'
import styles from './DSTableDetailPanel.module.css'

interface DSTableDetailPanelProps {
  visible: boolean
  onClose: () => void
  header: {
    heading: React.ReactNode
    additionalActions?: Array<{
      label: string
      onClick: () => void
      icon?: IconDefinition
    }>
  }
  footer?: React.ReactNode
  width?: number
  classNames?: {
    wrapper?: string
    panel?: string
    header?: string
    body?: string
    footer?: string
  }
  children: React.ReactNode
}

const DSTableDetailPanel = ({
  visible,
  onClose,
  header,
  footer,
  width = 480,
  classNames: classNamesProp,
  children,
}: DSTableDetailPanelProps) => {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null)
  const headingId = useId()
  const previousFocusRef = useRef<HTMLElement | null>(null)

  // Focus management: save previous focus, move into panel, restore on close
  useEffect(() => {
    if (visible) {
      previousFocusRef.current = document.activeElement as HTMLElement | null
      const timer = setTimeout(() => {
        closeButtonRef.current?.focus({preventScroll: true})
      }, 50)
      return () => clearTimeout(timer)
    } else if (previousFocusRef.current) {
      previousFocusRef.current.focus({preventScroll: true})
      previousFocusRef.current = null
    }
  }, [visible])

  // Escape key closes
  useEffect(() => {
    if (!visible) {
      return
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [visible, onClose])

  return (
    <>
      {visible && (
        <div className={styles.backdrop} onClick={onClose} aria-hidden="true" />
      )}
      <aside
        role="dialog"
        aria-labelledby={headingId}
        data-testid="ds-table-detail-panel"
        className={classnames(
          styles.transitionWrapper,
          visible ? styles.visible : styles.hidden,
          classNamesProp?.wrapper,
        )}
      >
        <div
          className={classnames(styles.panel, classNamesProp?.panel)}
          style={width !== 480 ? {width} : undefined}
        >
          <DSTableDetailPanelHeader
            heading={header.heading}
            headingId={headingId}
            additionalActions={header.additionalActions}
            onClose={onClose}
            closeButtonRef={closeButtonRef}
            className={classNamesProp?.header}
          />
          <DSTableDetailPanelBody className={classNamesProp?.body}>
            {children}
          </DSTableDetailPanelBody>
          {footer && (
            <DSTableDetailPanelFooter className={classNamesProp?.footer}>
              {footer}
            </DSTableDetailPanelFooter>
          )}
        </div>
      </aside>
    </>
  )
}

/**
 * Renders the scrollable body of the detail panel.
 * Wrap DSTableDetailPanel.Section components inside this.
 */
const DSTableDetailPanelBody = ({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) => <div className={classnames(styles.panelBody, className)}>{children}</div>

/**
 * Renders a section within the detail panel body.
 */
const DSTableDetailPanelSection = ({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) => (
  <section className={classnames(styles.panelSection, className)}>
    {children}
  </section>
)

/**
 * Renders the footer of the detail panel.
 */
const DSTableDetailPanelFooter = ({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) => (
  <section className={classnames(styles.panelFooter, className)}>{children}</section>
)

DSTableDetailPanel.displayName = 'DSTableDetailPanel'
DSTableDetailPanelBody.displayName = 'DSTableDetailPanel.Body'
DSTableDetailPanelSection.displayName = 'DSTableDetailPanel.Section'
DSTableDetailPanelFooter.displayName = 'DSTableDetailPanel.Footer'

DSTableDetailPanel.Body = DSTableDetailPanelBody
DSTableDetailPanel.Section = DSTableDetailPanelSection
DSTableDetailPanel.Footer = DSTableDetailPanelFooter

export default DSTableDetailPanel
