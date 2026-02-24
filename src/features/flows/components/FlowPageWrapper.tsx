import type React from 'react'

interface FlowPageWrapperProps {
  title: string
  subtitle?: string
  size?: 'standard' | 'wide' | 'entry'
  children: React.ReactNode
}

export function FlowPageWrapper({
  title,
  subtitle,
  size = 'standard',
  children,
}: FlowPageWrapperProps) {
  return (
    <div className={`flow-page-wrapper ${size}`}>
      <h2
        className={
          size === 'entry'
            ? 'text-title-hero flow-page-title'
            : 'text-title-main flow-page-title'
        }
      >
        {title}
      </h2>
      {subtitle && <p className="text-body flow-page-subtitle">{subtitle}</p>}
      {children}
    </div>
  )
}
