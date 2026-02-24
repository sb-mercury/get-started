/**
 * Design System — Sub Nav
 * Migrated from mercury-web/src/design-system/DSSubNav/index.tsx
 *
 * Navigational element for switching between sections within a page.
 * Renders a list of DSSubNavItem links with an accessible label.
 *
 * Removed: analyticsClickType, TClickType.
 */
import DSText from '@/design-system/DSText/DSText'
import classnames from 'classnames'
import {useId} from 'react'
import type {IDSSubNavItem} from './DSSubNavItem/DSSubNavItem'
import DSSubNavItem from './DSSubNavItem/DSSubNavItem'
import styles from './DSSubNav.module.css'

export type {IDSSubNavItem}

export interface IDSSubNavProps<EnumType extends string> {
  /**
   * List of navigation items to display.
   */
  navItems: IDSSubNavItem<EnumType>[]

  /**
   * Accessible label for the sub-navigation.
   * This text is not visible, but is announced by screen readers.
   */
  navLabel: string

  /**
   * Id of the selected nav item.
   */
  selectedNavItem: EnumType

  classNames?: {
    /**
     * Optional CSS class for wrapping the component.
     */
    wrapper?: string
  }
}

/**
 * The DSSubNav component is a navigational element that allows users
 * to switch between different sections within a page.
 */
const DSSubNav = <EnumType extends string>({
  navItems,
  selectedNavItem,
  navLabel,
  classNames,
}: IDSSubNavProps<EnumType>) => {
  const labelId = useId()
  return (
    <nav
      className={classnames(styles.subNavWrapper, classNames?.wrapper)}
      aria-labelledby={labelId}
    >
      <DSText size="label" className={styles.subNavLabel} id={labelId}>
        {navLabel}
      </DSText>
      <ul>
        {navItems.map(item => {
          const isSelected = selectedNavItem === item.id

          return <DSSubNavItem key={item.id} item={item} isSelected={isSelected} />
        })}
      </ul>
    </nav>
  )
}

export default DSSubNav
