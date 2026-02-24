import classnames from 'classnames'
import React from 'react'
import styles from './DSTableHead.module.css'

interface DSTableHeadProps {
  className?: string
  children: React.ReactNode
}

const DSTableHead = ({className, children}: DSTableHeadProps) => {
  return (
    <thead className={classnames(styles.tableHead, className)}>
      <tr>{children}</tr>
    </thead>
  )
}

DSTableHead.displayName = 'DSTableHead'

export default DSTableHead
