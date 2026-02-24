import DSButton from '@/design-system/DSButton/DSButton'
import type {DSButtonProps} from '@/design-system/DSButton/DSButton'
import {useContext} from 'react'
import {RowHoveredContext} from '../../DSTableRow/rowContext'
import type {DSTableCellBaseProps} from '../index'
import DSTableCell from '../index'

interface ButtonCellProps extends DSTableCellBaseProps {
  buttonProps?: Omit<DSButtonProps, 'children' | 'variant'>
}

const ButtonCell = ({buttonProps, children, ...baseCellProps}: ButtonCellProps) => {
  const hovered = useContext(RowHoveredContext)

  return (
    <DSTableCell {...baseCellProps}>
      <DSButton
        variant={{style: 'secondary', size: 'small'}}
        appearHovered={hovered}
        {...buttonProps}
      >
        {children}
      </DSButton>
    </DSTableCell>
  )
}

ButtonCell.displayName = 'DSTableCell.Button'

export default ButtonCell
