import DSAvatar from '@/design-system/DSAvatar/DSAvatar'
import type {DSAvatarProps} from '@/design-system/DSAvatar/DSAvatar'
import DSBadge from '@/design-system/DSBadge/DSBadge'
import type {DSBadgeProps} from '@/design-system/DSBadge/DSBadge'
import DSText from '@/design-system/DSText/DSText'
import classnames from 'classnames'
import {useContext} from 'react'
import {RowHoveredContext} from '../../DSTableRow/rowContext'
import type {DSTableCellBaseProps} from '../index'
import DSTableCell from '../index'
import styles from '../DSTableCell.module.css'

interface AvatarTextCellProps extends DSTableCellBaseProps {
  avatarProps: DSAvatarProps
  badgeProps?: DSBadgeProps
}

const AvatarTextCell = ({
  avatarProps,
  badgeProps,
  children,
  ...baseCellProps
}: AvatarTextCellProps) => {
  const hovered = useContext(RowHoveredContext)

  return (
    <DSTableCell {...baseCellProps}>
      <div className={styles.flexContainer}>
        <DSAvatar
          {...avatarProps}
          size="small"
          forceHover={hovered}
          classNames={{
            wrapper: classnames(styles.avatar, avatarProps.classNames?.wrapper),
            hoveredWrapper: avatarProps.classNames?.hoveredWrapper,
          }}
        />
        <DSText size="body-default">{children}</DSText>
        {badgeProps && (
          <DSBadge
            {...badgeProps}
            hovered={hovered}
            className={classnames(styles.badge, badgeProps.className)}
          />
        )}
      </div>
    </DSTableCell>
  )
}

AvatarTextCell.displayName = 'DSTableCell.AvatarText'

export default AvatarTextCell
