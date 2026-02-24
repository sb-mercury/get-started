import DSBadge from '@/design-system/DSBadge/DSBadge'
import type {DSBadgeProps} from '@/design-system/DSBadge/DSBadge'
import {useContext} from 'react'
import {RowHoveredContext} from '../../DSTableRow/rowContext'
import type {DSTableCellBaseProps} from '../index'
import DSTableCell from '../index'

interface BadgeCellProps extends Omit<DSTableCellBaseProps, 'children'> {
  badgeProps: DSBadgeProps
}

const BadgeCell = ({badgeProps, ...baseCellProps}: BadgeCellProps) => {
  const hovered = useContext(RowHoveredContext)

  return (
    <DSTableCell {...baseCellProps}>
      <DSBadge {...badgeProps} hovered={hovered} />
    </DSTableCell>
  )
}

BadgeCell.displayName = 'DSTableCell.Badge'

export default BadgeCell
