import DSText from '@/design-system/DSText/DSText'
import classnames from 'classnames'
import React from 'react'
import type {TDSTableStatus} from '../../types'
import styles from './DSTableStatusOverlay.module.css'

export const NO_DATA_MESSAGE = 'No data to display.'
export const ERROR_MESSAGE = 'Something went wrong loading this data.'

interface DSTableStatusOverlayProps {
  className?: string
  status: TDSTableStatus
  statusMessage?: React.ReactNode
}

const DSTableStatusOverlay = ({
  className,
  status,
  statusMessage,
}: DSTableStatusOverlayProps) => {
  const defaultMessage = () => {
    switch (status) {
      case 'error':
        return (
          <div>
            <DSText size="title-secondary" tag="h2">
              {ERROR_MESSAGE}
            </DSText>
          </div>
        )
      case 'noData':
        return (
          <div>
            <DSText size="title-secondary" tag="h2">
              {NO_DATA_MESSAGE}
            </DSText>
          </div>
        )
      default:
        return null
    }
  }

  return (
    <div className={classnames(styles.statusOverlay, className)}>
      <div className={styles.statusMessage}>
        {statusMessage !== undefined ? statusMessage : defaultMessage()}
      </div>
    </div>
  )
}

DSTableStatusOverlay.displayName = 'DSTableStatusOverlay'

export default DSTableStatusOverlay
