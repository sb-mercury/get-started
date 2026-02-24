import classnames from 'classnames'
import React from 'react'
import styles from './DSTableBody.module.css'

interface DSTableBodyProps {
  className?: string
  style?: React.CSSProperties
  children: React.ReactNode
}

const DSTableBody = React.forwardRef<HTMLTableSectionElement, DSTableBodyProps>(
  ({className, style, children}, ref) => {
    return (
      <tbody
        ref={ref}
        className={classnames(styles.tableBody, className)}
        style={style}
      >
        {children}
      </tbody>
    )
  },
)

DSTableBody.displayName = 'DSTableBody'

export default DSTableBody
