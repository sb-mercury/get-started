import classnames from 'classnames'
import type {ReactNode} from 'react'

interface PageContainerProps {
  children: ReactNode
  fullWidth?: boolean
  className?: string
}

export function PageContainer({
  children,
  fullWidth = false,
  className = '',
}: PageContainerProps) {
  if (fullWidth) {
    return <div className={className}>{children}</div>
  }

  return <div className={classnames('ds-page-container', className)}>{children}</div>
}
