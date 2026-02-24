import DSLink from '@/design-system/DSLink/DSLink'
import type {DSLinkProps} from '@/design-system/DSLink/DSLink'
import {useContext} from 'react'
import {RowHoveredContext} from '../../DSTableRow/rowContext'
import type {DSTableCellBaseProps} from '../index'
import DSTableCell from '../index'
import styles from '../DSTableCell.module.css'

interface LinkCellProps extends DSTableCellBaseProps {
  linkProps?: Omit<DSLinkProps, 'children'>
}

const LinkCell = ({linkProps, children, ...baseCellProps}: LinkCellProps) => {
  const hovered = useContext(RowHoveredContext)

  return (
    <DSTableCell {...baseCellProps}>
      <DSLink
        variant="primary"
        className={styles.linkCell}
        hover={hovered}
        {...linkProps}
      >
        {children}
      </DSLink>
    </DSTableCell>
  )
}

LinkCell.displayName = 'DSTableCell.Link'

export default LinkCell
