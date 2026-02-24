import DSBadge from '@/design-system/DSBadge/DSBadge'
import type {DSBadgeProps} from '@/design-system/DSBadge/DSBadge'
import DSText from '@/design-system/DSText/DSText'
import type {DSTextProps} from '@/design-system/DSText/DSText'
import type {ReactNode} from 'react'
import {useContext} from 'react'
import {RowHoveredContext} from '../../DSTableRow/rowContext'
import type {DSTableCellBaseProps} from '../index'
import DSTableCell from '../index'
import styles from '../DSTableCell.module.css'

interface TextCellProps extends DSTableCellBaseProps {
  textProps?: Omit<DSTextProps, 'children'>
  subLabel?: ReactNode
  badgeProps?: DSBadgeProps
}

const TextCell = ({
  textProps,
  badgeProps,
  subLabel,
  children,
  ...baseCellProps
}: TextCellProps) => {
  const hovered = useContext(RowHoveredContext)

  return (
    <DSTableCell {...baseCellProps}>
      <div className={styles.textCell}>
        <div className={styles.label}>
          <DSText size="body-default" {...textProps}>
            {children}
          </DSText>
          {badgeProps && <DSBadge {...badgeProps} hovered={hovered} />}
        </div>
        {subLabel && (
          <div className={styles.subLabel}>
            <DSText
              size="tiny"
              color="text-secondary"
              ellipsis={textProps?.ellipsis}
            >
              {subLabel}
            </DSText>
          </div>
        )}
      </div>
    </DSTableCell>
  )
}

TextCell.displayName = 'DSTableCell.Text'

export default TextCell
