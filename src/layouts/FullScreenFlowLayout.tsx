import DSButton from '@/design-system/DSButton/DSButton'
import DSMercuryLogo from '@/design-system/DSMercuryLogo/DSMercuryLogo'
import {faXmark} from '@fortawesome/pro-solid-svg-icons'
import type React from 'react'

interface FullScreenFlowLayoutProps {
  sidebar: React.ReactNode
  onClose: () => void
  children: React.ReactNode
}

export function FullScreenFlowLayout({
  sidebar,
  onClose,
  children,
}: FullScreenFlowLayoutProps) {
  const hasSidebar = sidebar !== null

  return (
    <div className="flow-overlay" role="dialog" aria-modal="true">
      {!hasSidebar && (
        <div className="flow-layout-logo-bar">
          <DSMercuryLogo variant="icon" className="flow-sidebar-logo" />
          <div className="flow-sidebar-logo-divider" />
          <span className="text-body-demi flow-sidebar-org-name">MTS LLC</span>
        </div>
      )}
      <div className={hasSidebar ? 'flow-layout-standard' : 'flow-layout-no-chrome'}>
        {hasSidebar ? (
          <div className="flow-layout-sidebar-column">{sidebar}</div>
        ) : (
          <div />
        )}
        <div className="flow-layout-content-column">{children}</div>
        <div className="flow-layout-close-column" />
      </div>
      <DSButton
        variant={{
          style: 'tertiary',
          size: 'small',
          icon: {icon: faXmark, side: 'center'},
        }}
        className="flow-layout-close-button"
        onClick={onClose}
        aria-label="Close flow"
      >
        Close flow
      </DSButton>
    </div>
  )
}
