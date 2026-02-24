import DSCheckbox from '@/design-system/DSCheckbox/DSCheckbox'
import type {TChecked} from '@/design-system/DSCheckbox/DSCheckbox'
import classnames from 'classnames'
import React from 'react'
import type {DSTableHeadCellProps} from './index'
import DSTableHeadCell from './index'
import styles from './DSTableHeadCell.module.css'

export interface DSTableHeadCellCheckboxProps extends Omit<
  DSTableHeadCellProps,
  'alignment' | 'children' | 'onClick' | 'onChange'
> {
  checked: TChecked
  onChange?: (
    event:
      | React.MouseEvent<HTMLInputElement>
      | React.KeyboardEvent<HTMLInputElement>,
  ) => void
}

const DSTableHeadCellCheckbox = React.forwardRef<
  HTMLInputElement,
  DSTableHeadCellCheckboxProps
>(({checked, onChange, className, ...baseCellProps}, ref) => {
  return (
    <DSTableHeadCell
      {...baseCellProps}
      alignment="center"
      className={classnames(className, styles.checkboxCell)}
    >
      <DSCheckbox ref={ref} checked={checked} onClick={onChange} inTable />
    </DSTableHeadCell>
  )
})

DSTableHeadCellCheckbox.displayName = 'DSTableHeadCellCheckbox'

export default DSTableHeadCellCheckbox
