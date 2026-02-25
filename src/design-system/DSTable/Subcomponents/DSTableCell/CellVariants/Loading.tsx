import classnames from 'classnames'
import type {DSTableCellBaseProps} from '../index'
import DSTableCell from '../index'
import styles from '../DSTableCell.module.css'

interface LoadingCellProps extends Omit<
  DSTableCellBaseProps,
  'children' | 'loading'
> {
  pulse?: boolean
  /** Width of the skeleton bar (e.g. '60%', '80%'). Defaults to '100%'. */
  width?: string
}

const LoadingCell = ({
  pulse = true,
  width = '100%',
  ...baseCellProps
}: LoadingCellProps) => {
  return (
    <DSTableCell {...baseCellProps}>
      <div
        className={classnames(
          styles.loadingCell,
          pulse && styles.loadingCellPulsing,
        )}
        style={{width}}
      >
        <span className={styles.visuallyHidden}>Loading</span>
      </div>
    </DSTableCell>
  )
}

LoadingCell.displayName = 'DSTableCell.Loading'

export default LoadingCell
