/**
 * Design System -- DSTableDetailPanelHeader
 * Internal header for DSTableDetailPanel.
 * Renders heading text, optional action buttons, and a close button.
 */
import DSButton from '@/design-system/DSButton/DSButton'
import type {IconDefinition} from '@fortawesome/fontawesome-svg-core'
import {faXmark} from '@fortawesome/pro-regular-svg-icons'
import React from 'react'
import styles from './DSTableDetailPanel.module.css'

export interface DSTableDetailPanelHeaderProps {
  heading: React.ReactNode
  headingId?: string
  onClose?: () => void
  additionalActions?: Array<{
    label: string
    onClick: () => void
    icon?: IconDefinition
  }>
  className?: string
  closeButtonRef?: React.RefObject<HTMLButtonElement | null>
}

const DSTableDetailPanelHeader = ({
  heading,
  headingId,
  onClose,
  additionalActions = [],
  className,
  closeButtonRef,
}: DSTableDetailPanelHeaderProps) => {
  return (
    <div className={`${styles.panelHeader}${className ? ` ${className}` : ''}`}>
      <div id={headingId} className={styles.headerHeading}>
        {heading}
      </div>
      <div className={styles.headerActions}>
        {additionalActions.map(action => (
          <DSButton
            key={action.label}
            variant={{
              style: 'secondary',
              size: 'small',
              ...(action.icon
                ? {icon: {icon: action.icon, side: 'left' as const}}
                : {}),
            }}
            onClick={action.onClick}
            aria-label={action.label}
          >
            {action.label}
          </DSButton>
        ))}
        <DSButton
          ref={closeButtonRef}
          variant={{
            style: 'tertiary',
            size: 'small',
            icon: {icon: faXmark, side: 'center'},
          }}
          aria-label="Close detail panel"
          onClick={onClose}
        >
          Close
        </DSButton>
      </div>
    </div>
  )
}

DSTableDetailPanelHeader.displayName = 'DSTableDetailPanelHeader'

export default DSTableDetailPanelHeader
