import classnames from 'classnames'
import type {DSTableCellBaseProps} from '../index'
import DSTableCell from '../index'
import styles from '../DSTableCell.module.css'

interface LoadingCellProps extends Omit<
  DSTableCellBaseProps,
  'children' | 'loading'
> {
  pulse?: boolean
}

const LoadingCell = ({pulse = true, ...baseCellProps}: LoadingCellProps) => {
  return (
    <DSTableCell {...baseCellProps}>
      <div
        className={classnames(
          styles.loadingCell,
          pulse && styles.loadingCellPulsing,
        )}
      >
        <span className={styles.visuallyHidden}>Loading</span>
      </div>
    </DSTableCell>
  )
}

LoadingCell.displayName = 'DSTableCell.Loading'

export default LoadingCell
