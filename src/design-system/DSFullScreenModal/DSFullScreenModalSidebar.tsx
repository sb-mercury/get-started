/**
 * Design System — Full Screen Modal Sidebar
 *
 * Standard sidebar for DSFullScreenModal with Mercury logo,
 * organization name, and a progress content slot.
 */
import DSMercuryLogo from '@/design-system/DSMercuryLogo/DSMercuryLogo'
import classnames from 'classnames'
import type React from 'react'
import styles from './DSFullScreenModalSidebar.module.css'

export interface DSFullScreenModalSidebarProps {
  /** Organization name displayed next to the logo */
  orgName?: string
  /** Progress content (e.g. DSTabBar with vertical + sequential) */
  children: React.ReactNode
  /** Additional className */
  className?: string
}

const DSFullScreenModalSidebar = ({
  orgName = 'MTS LLC',
  children,
  className,
}: DSFullScreenModalSidebarProps) => {
  return (
    <div className={classnames(styles.sidebar, className)}>
      <div className={styles.logoRow}>
        <DSMercuryLogo variant="icon" className={styles.logo} />
        <div className={styles.logoDivider} />
        <span className={classnames('text-body-demi', styles.orgName)}>
          {orgName}
        </span>
      </div>
      <div className={styles.progress}>{children}</div>
    </div>
  )
}

DSFullScreenModalSidebar.displayName = 'DSFullScreenModalSidebar'

export default DSFullScreenModalSidebar
