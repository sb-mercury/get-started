import DSText from '@/design-system/DSText/DSText'
import type {IconDefinition} from '@fortawesome/fontawesome-svg-core'
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import type {DSTableCellBaseProps} from '../index'
import DSTableCell from '../index'
import styles from '../DSTableCell.module.css'

interface IconTextCellProps extends DSTableCellBaseProps {
  icon: IconDefinition
  iconClassName?: string
}

const IconTextCell = ({
  icon,
  iconClassName,
  children,
  ...baseCellProps
}: IconTextCellProps) => {
  return (
    <DSTableCell {...baseCellProps}>
      <div className={styles.flexContainer}>
        <div className={styles.iconContainer}>
          <FontAwesomeIcon icon={icon} className={iconClassName} />
        </div>
        <DSText size="body-default">{children}</DSText>
      </div>
    </DSTableCell>
  )
}

IconTextCell.displayName = 'DSTableCell.IconText'

export default IconTextCell
