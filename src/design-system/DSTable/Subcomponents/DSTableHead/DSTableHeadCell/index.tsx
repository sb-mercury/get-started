import classnames from 'classnames'
import React from 'react'
import type {TDSTableCellWidthProp} from '../../../types'
import DSTableHeadCellCheckbox from './DSTableHeadCellCheckbox'
import DSTableHeadCellSortable from './DSTableHeadCellSortable'
import styles from './DSTableHeadCell.module.css'

export interface DSTableHeadCellProps extends Omit<
  React.ThHTMLAttributes<HTMLTableCellElement>,
  'className' | 'children' | 'style' | 'onClick'
> {
  className?: string
  alignment?: 'start' | 'center' | 'end'
  ellipsize?: boolean
  children?: React.ReactNode
  minWidth?: TDSTableCellWidthProp
  width?: TDSTableCellWidthProp
  onClick?: (event: React.MouseEvent<HTMLTableCellElement, MouseEvent>) => void
}

const DSTableHeadCell = ({
  className,
  alignment = 'start',
  children,
  minWidth,
  width,
  ellipsize,
  onClick,
  ...rest
}: DSTableHeadCellProps) => {
  const alignmentStyles = {
    start: styles.alignmentStart,
    center: styles.alignmentCenter,
    end: styles.alignmentEnd,
  }

  return (
    <th
      scope="col"
      {...rest}
      className={classnames(
        styles.tableHead,
        alignmentStyles[alignment],
        ellipsize && styles.ellipsize,
        className,
      )}
      style={{
        minWidth: typeof minWidth === 'number' ? `${minWidth}px` : minWidth,
        width: typeof width === 'number' ? `${width}px` : width,
      }}
      onClick={onClick}
    >
      {children}
    </th>
  )
}

DSTableHeadCell.displayName = 'DSTableHeadCell'
DSTableHeadCell.Sortable = DSTableHeadCellSortable
DSTableHeadCell.Checkbox = DSTableHeadCellCheckbox

export default DSTableHeadCell
