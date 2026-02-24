import DSCheckbox from '@/design-system/DSCheckbox/DSCheckbox'
import type {DSCheckboxProps} from '@/design-system/DSCheckbox/DSCheckbox'
import classnames from 'classnames'
import type {DSTableCellBaseProps} from '../index'
import DSTableCell from '../index'
import styles from '../DSTableCell.module.css'

interface CheckboxCellProps extends Omit<DSTableCellBaseProps, 'children'> {
  checkboxProps: DSCheckboxProps
}

const CheckboxCell = ({
  checkboxProps,
  className,
  ...baseCellProps
}: CheckboxCellProps) => {
  return (
    <DSTableCell
      {...baseCellProps}
      alignment="center"
      className={classnames(className, styles.checkboxCell)}
    >
      <DSCheckbox {...checkboxProps} inTable />
    </DSTableCell>
  )
}

CheckboxCell.displayName = 'DSTableCell.Checkbox'

export default CheckboxCell
