import type {DSTableCellBaseProps} from '../index'
import DSTableCell from '../index'

const CustomCell = ({children, ...baseCellProps}: DSTableCellBaseProps) => {
  return <DSTableCell {...baseCellProps}>{children}</DSTableCell>
}

CustomCell.displayName = 'DSTableCell.Custom'

export default CustomCell
