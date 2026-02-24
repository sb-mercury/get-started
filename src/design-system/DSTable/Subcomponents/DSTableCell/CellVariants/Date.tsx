import DSText from '@/design-system/DSText/DSText'
import {format as formatDate} from 'date-fns'
import type {DSTableCellBaseProps} from '../index'
import DSTableCell from '../index'

interface DateCellProps extends Omit<DSTableCellBaseProps, 'children'> {
  children: string | Date
  format?: string
}

const DateCell = ({
  children,
  format: dateFormat = 'MMM d, yyyy',
  ...baseCellProps
}: DateCellProps) => {
  const dateValue = typeof children === 'string' ? new Date(children) : children

  const formatted = formatDate(dateValue, dateFormat)

  return (
    <DSTableCell {...baseCellProps}>
      <DSText size="body-default" color="text-default">
        {formatted}
      </DSText>
    </DSTableCell>
  )
}

DateCell.displayName = 'DSTableCell.Date'

export default DateCell
