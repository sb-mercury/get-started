import type {DSTableCellBaseProps} from '../index'
import DSTableCell from '../index'

type EmptyCellProps = Omit<DSTableCellBaseProps, 'children'>

const EmptyCell = (baseCellProps: EmptyCellProps) => {
  return <DSTableCell {...baseCellProps} />
}

EmptyCell.displayName = 'DSTableCell.Empty'

export default EmptyCell
