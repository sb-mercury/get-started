import DSBadge from '@/design-system/DSBadge/DSBadge'
import DSText from '@/design-system/DSText/DSText'
import type {ReactNode} from 'react'
import {useContext} from 'react'
import {RowHoveredContext} from '../../DSTableRow/rowContext'
import type {DSTableCellBaseProps} from '../index'
import DSTableCell from '../index'
import styles from '../DSTableCell.module.css'

export const NAME_CELL_BADGE_LABEL = 'You'

interface NameCellProps extends Omit<DSTableCellBaseProps, 'children'> {
  children: ReactNode
  isCurrentUser?: boolean
}

const NameCell = ({
  children,
  isCurrentUser = false,
  ...baseCellProps
}: NameCellProps) => {
  const hovered = useContext(RowHoveredContext)

  return (
    <DSTableCell {...baseCellProps}>
      <div className={styles.nameCell}>
        <DSText size="body-default" color="text-default">
          {children}
        </DSText>
        {isCurrentUser && (
          <DSBadge
            badgeType="pearl"
            label={NAME_CELL_BADGE_LABEL}
            hovered={hovered}
          />
        )}
      </div>
    </DSTableCell>
  )
}

NameCell.displayName = 'DSTableCell.Name'

export default NameCell
