import classnames from 'classnames'
import React, {useContext} from 'react'
import type {TDSTableCellWidthProp} from '../../types'
import {RowHoveredContext} from '../DSTableRow/rowContext'
import AmountCell from './CellVariants/Amount'
import AvatarTextCell from './CellVariants/AvatarText'
import BadgeCell from './CellVariants/Badge'
import ButtonCell from './CellVariants/Button'
import CheckboxCell from './CellVariants/Checkbox'
import CustomCell from './CellVariants/Custom'
import DateCell from './CellVariants/Date'
import EmptyCell from './CellVariants/Empty'
import IconTextCell from './CellVariants/IconText'
import LinkCell from './CellVariants/Link'
import LoadingCell from './CellVariants/Loading'
import NameCell from './CellVariants/Name'
import TextCell from './CellVariants/Text'
import styles from './DSTableCell.module.css'

export interface DSTableCellBaseProps {
  className?: string
  alignment?: 'start' | 'center' | 'end'
  children?: React.ReactNode
  minWidth?: TDSTableCellWidthProp
  width?: TDSTableCellWidthProp
  loading?: boolean
  /** Width of the loading skeleton bar (e.g. '60%'). Only used when loading=true. */
  loadingWidth?: string
  pulse?: boolean
  onClick?: (event: React.MouseEvent<HTMLTableCellElement>) => void
}

const DSTableCell = ({
  className,
  alignment = 'start',
  children,
  minWidth,
  width,
  loading = false,
  loadingWidth,
  pulse = true,
  onClick,
}: DSTableCellBaseProps) => {
  const hovered = useContext(RowHoveredContext)

  const alignmentStyles = {
    start: styles.alignmentStart,
    center: styles.alignmentCenter,
    end: styles.alignmentEnd,
  }

  return (
    <td
      className={classnames(styles.tableData, alignmentStyles[alignment], className)}
      style={{
        minWidth: typeof minWidth === 'number' ? `${minWidth}px` : minWidth,
        width: typeof width === 'number' ? `${width}px` : width,
      }}
      data-ds-table-row-hovered={hovered}
      onClick={onClick}
    >
      {loading ? (
        <InternalLoadingCell pulse={pulse} width={loadingWidth} />
      ) : (
        children
      )}
    </td>
  )
}

const InternalLoadingCell = ({
  pulse = true,
  width: skeletonWidth = '100%',
}: {
  pulse?: boolean
  width?: string
}) => {
  return (
    <div
      className={classnames(styles.loadingCell, pulse && styles.loadingCellPulsing)}
      style={{width: skeletonWidth}}
    >
      <span className={styles.visuallyHidden}>Loading</span>
    </div>
  )
}

DSTableCell.displayName = 'DSTableCell'
DSTableCell.Text = TextCell
DSTableCell.Amount = AmountCell
DSTableCell.Date = DateCell
DSTableCell.Badge = BadgeCell
DSTableCell.Checkbox = CheckboxCell
DSTableCell.AvatarText = AvatarTextCell
DSTableCell.IconText = IconTextCell
DSTableCell.Link = LinkCell
DSTableCell.Button = ButtonCell
DSTableCell.Name = NameCell
DSTableCell.Custom = CustomCell
DSTableCell.Empty = EmptyCell
DSTableCell.Loading = LoadingCell

export default DSTableCell
