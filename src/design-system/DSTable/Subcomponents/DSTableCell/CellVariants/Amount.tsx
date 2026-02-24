import DSMoneyAmount from '@/design-system/DSMoneyAmount/DSMoneyAmount'
import type {DSMoneyAmountProps} from '@/design-system/DSMoneyAmount/DSMoneyAmount'
import type {DSTableCellBaseProps} from '../index'
import DSTableCell from '../index'

interface AmountCellProps extends Omit<DSTableCellBaseProps, 'children'> {
  dollars: number
  makePositiveGreen?: boolean
  moneyAmountProps?: Omit<DSMoneyAmountProps, 'dollars'>
}

const AmountCell = ({
  dollars,
  makePositiveGreen,
  moneyAmountProps,
  ...baseCellProps
}: AmountCellProps) => {
  return (
    <DSTableCell {...baseCellProps}>
      <DSMoneyAmount
        dollars={dollars}
        makePositiveGreen={makePositiveGreen}
        size="body-default"
        {...moneyAmountProps}
      />
    </DSTableCell>
  )
}

AmountCell.displayName = 'DSTableCell.Amount'

export default AmountCell
