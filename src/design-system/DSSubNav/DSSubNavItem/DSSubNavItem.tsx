/**
 * Design System — Sub Nav Item
 * Migrated from mercury-web/src/design-system/DSSubNav/DSSubNavItem/index.tsx
 *
 * A single option in a DSSubNav. Renders as a link or disabled anchor
 * depending on the item's disabled state.
 *
 * Removed: analyticsClickType, useAnalytics, dataTestId, LocationDescriptor.
 * Replaced NoStyleNavLink with react-router-dom NavLink.
 */
import DSText from '@/design-system/DSText/DSText'
import classnames from 'classnames'
import React from 'react'
import {NavLink} from 'react-router-dom'
import styles from './DSSubNavItem.module.css'

export interface IDSSubNavItem<EnumType extends string> {
  /**
   * The nav item's unique identifier.
   */
  id: EnumType

  /**
   * The URL to navigate to when this nav item is clicked.
   */
  url: string

  /**
   * Label visible in the nav item.
   */
  label: string

  /**
   * Number displayed on the right side of the nav item.
   * If omitted, the count badge is hidden.
   */
  count?: number

  /**
   * When `true`, disables the nav item.
   * Disabled items cannot be selected or hovered, and appear slightly faded.
   *
   * @default false
   */
  disabled?: boolean
}

interface IDSSubNavLinkWrapperProps<EnumType extends string> {
  /**
   * Data object used to populate the nav item.
   */
  item: IDSSubNavItem<EnumType>

  /**
   * Callback fired when an active nav item is clicked.
   */
  onClick: () => void

  /**
   * When true, the nav item is selected.
   */
  selected: boolean

  /**
   * Child elements rendered inside the wrapper.
   */
  children: React.ReactNode
}

/**
 * Wraps each nav item with either a NavLink (when active) or a
 * disabled anchor (when the item is disabled). The disabled-link
 * technique follows Scott O'Hara's accessible pattern.
 */
function DSSubNavLinkWrapper<EnumType extends string>({
  item,
  selected,
  onClick,
  children,
}: IDSSubNavLinkWrapperProps<EnumType>) {
  if (item.disabled) {
    return (
      <li>
        {/* Disabled Hyperlink method by Scott O'Hara: */}
        {/* https://www.scottohara.me/blog/2021/05/28/disabled-links.html */}
        <a
          role="link"
          aria-disabled
          className={classnames(styles.subNavItem, styles.disabled)}
        >
          {children}
        </a>
      </li>
    )
  } else {
    return (
      <li>
        <NavLink
          to={item.url}
          className={classnames(styles.subNavItem, selected && styles.selected)}
          onClick={onClick}
          style={{textDecoration: 'none'}}
        >
          {children}
        </NavLink>
      </li>
    )
  }
}

export interface IDSSubNavItemProps<EnumType extends string> {
  /**
   * Data object containing details for the nav item.
   */
  item: IDSSubNavItem<EnumType>

  /**
   * When `true`, the item is selected.
   *
   * @default false
   */
  isSelected?: boolean
}

/**
 * A single option in a `DSSubNav`.
 */
const DSSubNavItem = <EnumType extends string>({
  item,
  isSelected = false,
}: IDSSubNavItemProps<EnumType>) => {
  return (
    <DSSubNavLinkWrapper<EnumType>
      item={item}
      selected={isSelected}
      onClick={() => {}}
    >
      <DSText
        tag="div"
        size={
          isSelected && !item.disabled ? 'body-secondary-demi' : 'body-secondary'
        }
        ellipsis
      >
        {item.label}
      </DSText>

      {item.count !== undefined && (
        <div
          className={classnames(
            styles.subNavItemCount,
            item.disabled && styles.disabled,
            isSelected && styles.selected,
          )}
          role="status"
        >
          <DSText size="label">{item.count}</DSText>
        </div>
      )}
    </DSSubNavLinkWrapper>
  )
}

export default DSSubNavItem
