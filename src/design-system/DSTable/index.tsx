import classnames from 'classnames'
import type {CSSProperties, ReactNode} from 'react'
import {useId} from 'react'
import DSTableBody from './Subcomponents/DSTableBody'
import DSTableCell from './Subcomponents/DSTableCell'
import DSTableDetailPanel from './Subcomponents/DSTableDetailPanel'
import DSTableHead from './Subcomponents/DSTableHead'
import DSTableHeadCell from './Subcomponents/DSTableHead/DSTableHeadCell'
import DSTableRow, {LINK_IDENTIFIER_ID_PREFIX} from './Subcomponents/DSTableRow'
import DSTableStatusOverlay from './Subcomponents/DSTableStatusOverlay'
import DSTableToolbar from './Subcomponents/DSTableToolbar'
import {DSTableContext} from './tableContext'
import type {TDSTableStatus, TDSTableStatusAndMessage} from './types'
import styles from './DSTable.module.css'

export const LINK_IDENTIFIER_TEXT =
  'This table row is also a link. Click on the row with your cursor or press the Enter key to activate the link.'

interface DSTableProps {
  classNames?: {
    tableWrapper?: string
    table?: string
    overlay?: string
  }
  caption: string
  children: ReactNode
  status?: TDSTableStatus | TDSTableStatusAndMessage
  isCondensed?: boolean
  condensedWidth?: number
}

interface DSTableCSSVariables extends CSSProperties {
  '--DSTable-condensed-width': string | undefined
}

function getTableStatus(
  statusFromProps: TDSTableStatus | TDSTableStatusAndMessage,
): TDSTableStatus {
  if (typeof statusFromProps === 'object') {
    return statusFromProps.status
  }
  return statusFromProps
}

const DSTable = ({
  classNames: classNamesProp,
  caption,
  children,
  status: statusFromProps = 'success',
  isCondensed,
  condensedWidth,
}: DSTableProps) => {
  const tableId = useId()
  const linkIdentifierId = `${LINK_IDENTIFIER_ID_PREFIX}-${tableId}`

  const status = getTableStatus(statusFromProps)
  const statusMessage =
    typeof statusFromProps === 'object' ? statusFromProps.statusMessage : undefined
  const overlayVisible = status === 'error' || status === 'noData'

  const cssVariableDef: DSTableCSSVariables | undefined =
    isCondensed && condensedWidth
      ? {
          '--DSTable-condensed-width': `${condensedWidth}px`,
        }
      : undefined

  return (
    <DSTableContext.Provider value={{tableId}}>
      <div
        className={classnames(
          styles.tableWrapper,
          isCondensed && styles.isCondensed,
          classNamesProp?.tableWrapper,
        )}
        style={cssVariableDef}
      >
        <table
          className={classnames(styles.table, classNamesProp?.table)}
          aria-live="polite"
          aria-busy={status === 'pending'}
          id={tableId}
        >
          <caption className={styles.tableCaption}>{caption}</caption>
          {children}
        </table>

        <span className={styles.linkIdentifier} id={linkIdentifierId}>
          {LINK_IDENTIFIER_TEXT}
        </span>

        {overlayVisible && (
          <DSTableStatusOverlay
            status={status}
            statusMessage={statusMessage}
            className={classNamesProp?.overlay}
          />
        )}
      </div>
    </DSTableContext.Provider>
  )
}

DSTable.displayName = 'DSTable'
DSTable.Head = DSTableHead
DSTable.Body = DSTableBody
DSTable.Row = DSTableRow
DSTable.Cell = DSTableCell
DSTable.HeadCell = DSTableHeadCell
DSTable.StatusOverlay = DSTableStatusOverlay
DSTable.DetailPanel = DSTableDetailPanel
DSTable.Toolbar = DSTableToolbar

export default DSTable
