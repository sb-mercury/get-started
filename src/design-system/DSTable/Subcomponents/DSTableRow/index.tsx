import classnames from 'classnames'
import React, {useContext, useState} from 'react'
import {DSTableContext} from '../../tableContext'
import {RowHoveredContext} from './rowContext'
import styles from './DSTableRow.module.css'

export type TDSTableRowType = 'readOnly' | 'link' | 'dialog'

export const LINK_IDENTIFIER_ID_PREFIX = 'link-identifier'

export interface DSTableRowProps {
  className?: string
  children: React.ReactNode
  id: string
  type?: TDSTableRowType
  size?: 'default' | 'large'
  selected?: boolean
  onClick?: (
    event:
      | React.MouseEvent<HTMLTableRowElement>
      | React.KeyboardEvent<HTMLTableRowElement>,
  ) => void
  style?: React.CSSProperties
}

const DSTableRow = React.forwardRef<HTMLTableRowElement, DSTableRowProps>(
  (
    {
      className,
      children,
      id,
      onClick,
      type = 'readOnly',
      size = 'default',
      selected = false,
      style,
    },
    ref,
  ) => {
    const [rowHovered, setRowHovered] = useState(false)
    const tableContext = useContext(DSTableContext)
    const linkIdentifierId = tableContext
      ? `${LINK_IDENTIFIER_ID_PREFIX}-${tableContext.tableId}`
      : undefined

    const interactiveRows = type !== 'readOnly'
    const dialogRow = type === 'dialog'
    const linkRow = type === 'link'

    const handleClick = (event: React.MouseEvent<HTMLTableRowElement>) => {
      if (type === 'readOnly') {
        return
      }
      if (onClick) {
        onClick(event)
      }
    }

    const handleKeyDown = (event: React.KeyboardEvent<HTMLTableRowElement>) => {
      if (type === 'readOnly') {
        return
      }

      if (dialogRow) {
        if (event.key === ' ' || event.key === 'Enter') {
          event.preventDefault()
          if (onClick) {
            onClick(event)
          }
        }
      }

      if (linkRow) {
        if (event.key === 'Enter') {
          if (onClick) {
            onClick(event)
          }
        }
      }
    }

    return (
      <tr
        ref={ref}
        id={id}
        className={classnames(
          styles.tableRow,
          interactiveRows && styles.interactiveRows,
          selected && styles.selectedRow,
          size === 'large' && styles.large,
          className,
        )}
        style={style}
        aria-haspopup={dialogRow ? 'dialog' : undefined}
        aria-describedby={linkRow ? linkIdentifierId : undefined}
        tabIndex={interactiveRows ? 0 : undefined}
        onMouseEnter={() => interactiveRows && setRowHovered(true)}
        onMouseLeave={() => interactiveRows && setRowHovered(false)}
        onClick={event => handleClick(event)}
        onKeyDown={event => handleKeyDown(event)}
      >
        <RowHoveredContext.Provider value={rowHovered}>
          {children}
        </RowHoveredContext.Provider>
      </tr>
    )
  },
)

DSTableRow.displayName = 'DSTableRow'

export default DSTableRow
