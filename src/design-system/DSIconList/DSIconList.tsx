import DSText from '@/design-system/DSText/DSText'
import {cn} from '@/lib/utils'
import type {IconDefinition} from '@fortawesome/fontawesome-svg-core'
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import styles from './DSIconList.module.css'

export type TDSIconListItemProps = {
  id: string
  icon: IconDefinition
  content: React.ReactNode
  color?: string
}

export interface IDSIconListProps {
  classNames?: {
    list?: string
    listItem?: string
    listIcon?: string
  }
  size?: 'small' | 'large'
  listItems: TDSIconListItemProps[]
}

const DSIconList = ({listItems, size = 'small', classNames}: IDSIconListProps) => {
  return (
    <ul className={classNames?.list}>
      {listItems.map(listItem => (
        <li className={cn(styles.listItem, classNames?.listItem)} key={listItem.id}>
          <div className={styles.iconWrapper}>
            <FontAwesomeIcon
              icon={listItem.icon}
              color={
                listItem.color
                  ? `var(--ds-${listItem.color})`
                  : 'var(--ds-icon-primary)'
              }
              className={cn(
                styles.listItemIcon,
                classNames?.listIcon,
                size === 'large' && styles.marginTop,
              )}
            />
          </div>
          <DSText
            size={size === 'large' ? 'title-secondary' : 'body-default'}
            color="text-default"
          >
            {listItem.content}
          </DSText>
        </li>
      ))}
    </ul>
  )
}

DSIconList.displayName = 'DSIconList'

export default DSIconList
