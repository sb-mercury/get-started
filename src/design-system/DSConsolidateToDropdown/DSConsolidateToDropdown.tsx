/**
 * Design System -- Consolidate To Dropdown Component
 * Migrated from mercury-web/src/design-system/DSConsolidateToDropdown/
 *
 * Dynamically displays menu items inline or collapses them into
 * a "More" dropdown when container space is limited.
 */
import type {
  TDSButtonSize,
  TDSButtonVariantStyle,
} from '@/design-system/DSButton/DSButton'
import DSDropdown from '@/design-system/DSDropdown/DSDropdown'
import type {TDSDropdownProps} from '@/design-system/DSDropdown/DSDropdown'
import type {IDSDropdownMenuItemProps} from '@/design-system/DSDropdown/DSDropdownMenuItem/DSDropdownMenuItem'
import classnames from 'classnames'
import React, {useEffect, useRef, useState} from 'react'
import styles from './DSConsolidateToDropdown.module.css'

type TDSConsolidateToDropdownMenuItemProps = {
  /**
   * Menu Item to be displayed in the container when not
   * consolidated.
   */
  menuItem: React.ReactNode

  /**
   * Dropdown Menu Item to be displayed when consolidated.
   */
  dropdownMenuItem: IDSDropdownMenuItemProps<string>
}

interface TDSConsolidateToDropdownProps {
  /**
   * Classnames applied to the outermost `div` of the
   * component.
   */
  classNames?: string

  /**
   * Props for the dropdown component. The `dropdownMenuItems`,
   * `menuButtonProps`, and `placement` props are managed
   * internally and cannot be overridden.
   */
  dropdownProps?: Omit<
    TDSDropdownProps,
    'dropdownMenuItems' | 'menuButtonProps' | 'placement'
  > & {
    variant: {
      style: TDSButtonVariantStyle
      size: TDSButtonSize
    }
  }

  /**
   * Menu Items to be displayed in the container.
   */
  menuItems: TDSConsolidateToDropdownMenuItemProps[]
}

const GAP_BETWEEN_ITEMS = 10
// width of the dropdown button in pixels
const DROPDOWN_WIDTH_SMALL = 89
const DROPDOWN_WIDTH_LARGE = 125

/**
 * Returns the index of the first Menu Item that will go in
 * the dropdown.
 */
const calculateMenuItemIndexFromIncrements = (
  itemIncrementWidths: number[],
  containerWidth: number,
  dropdownSize: 'small' | 'large',
) => {
  const dropdownWidth =
    dropdownSize === 'small' ? DROPDOWN_WIDTH_SMALL : DROPDOWN_WIDTH_LARGE
  const index = itemIncrementWidths.findIndex(
    itemIncrementWidth => itemIncrementWidth > containerWidth - dropdownWidth,
  )
  return index === -1 ? undefined : index
}

const calculateMenuItemIncrements = (menuItemNodes: Element[]): number[] => {
  let sum = 0
  return menuItemNodes
    .map((child, i) =>
      i === menuItemNodes.length - 1
        ? (child as HTMLElement).offsetWidth
        : (child as HTMLElement).offsetWidth + GAP_BETWEEN_ITEMS,
    )
    .map(value => (sum += value))
}

/**
 * A component that dynamically displays Menu Items as buttons
 * or within a Dropdown Menu, depending on the available space.
 *
 * On the initial render, the component will display all Menu
 * Items on the screen to measure their widths:
 * - The first Menu Item is rendered with visibility: hidden.
 * - The remaining items are rendered in a hidden, absolutely
 *   positioned div to measure their widths.
 *
 * Afterward, the component calculates the container width and
 * determines the index of the first Menu Item that should be
 * moved into the dropdown.
 */
const DSConsolidateToDropdown = ({
  classNames,
  dropdownProps,
  menuItems,
}: TDSConsolidateToDropdownProps) => {
  const {variant: _variant, ...restDropdownProps} = dropdownProps ?? {}

  const [isFirstRender, setIsFirstRender] = useState(true)
  const [consolidatedMenuItemIndex, setConsolidatedMenuItemIndex] = useState<
    number | undefined
  >(undefined)
  const [itemIncrementWidths, setItemIncrementWidths] = useState<number[]>([])

  const containerRef = useRef<HTMLDivElement>(null)
  const menuItemsWrapperRef = useRef<HTMLDivElement>(null)
  const measurementsContainerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (
      isFirstRender &&
      measurementsContainerRef.current &&
      menuItemsWrapperRef.current &&
      menuItemsWrapperRef.current.children[0] &&
      containerRef.current
    ) {
      const calculatedItemIncrements = calculateMenuItemIncrements([
        menuItemsWrapperRef.current.children[0],
        ...Array.from(measurementsContainerRef.current.children),
      ])
      setItemIncrementWidths(calculatedItemIncrements)
      const containerWidth = containerRef.current.offsetWidth
      const index = calculateMenuItemIndexFromIncrements(
        calculatedItemIncrements,
        containerWidth,
        dropdownProps?.variant?.size ?? 'small',
      )
      setConsolidatedMenuItemIndex(index)
      setIsFirstRender(false)
    }
  }, [
    menuItems.length,
    isFirstRender,
    consolidatedMenuItemIndex,
    dropdownProps?.variant.size,
  ])

  useEffect(() => {
    if (!containerRef.current || itemIncrementWidths.length === 0) {
      return
    }
    const myObserver = new ResizeObserver(() => {
      if (containerRef.current) {
        const containerWidth = containerRef.current.offsetWidth
        const newConsolidatedMenuItemIndex = calculateMenuItemIndexFromIncrements(
          itemIncrementWidths,
          containerWidth,
          dropdownProps?.variant.size ?? 'small',
        )
        setConsolidatedMenuItemIndex(newConsolidatedMenuItemIndex)
      }
    })
    myObserver.observe(containerRef.current)
    return () => {
      myObserver.disconnect()
    }
  }, [itemIncrementWidths, dropdownProps?.variant.size])

  // Ensure there is at least one menu item to render
  const firstMenuItem = menuItems[0]
  if (firstMenuItem == null) {
    return null
  }

  const menuItemsToRender =
    consolidatedMenuItemIndex === undefined
      ? menuItems
      : menuItems.slice(0, consolidatedMenuItemIndex)

  return (
    <div className={classnames(styles.container, classNames)} ref={containerRef}>
      <div
        style={isFirstRender ? {visibility: 'hidden'} : {}}
        className={styles.menuItemsWrapper}
        ref={menuItemsWrapperRef}
      >
        {isFirstRender ? (
          <>
            {firstMenuItem.menuItem}
            <div
              className={styles.measurementsContainer}
              ref={measurementsContainerRef}
            >
              {menuItems.slice(1).map(menuItem => (
                <React.Fragment key={menuItem.dropdownMenuItem.uniqueId}>
                  {menuItem.menuItem}
                </React.Fragment>
              ))}
            </div>
          </>
        ) : (
          <>
            {menuItemsToRender.map(item => (
              <React.Fragment key={item.dropdownMenuItem.uniqueId}>
                {item.menuItem}
              </React.Fragment>
            ))}
            {consolidatedMenuItemIndex !== undefined &&
              consolidatedMenuItemIndex < menuItems.length && (
                <DSDropdown
                  menuButtonProps={{
                    variant: {
                      size: 'small',
                      style: 'tertiary',
                      ...dropdownProps?.variant,
                    },
                    children: (
                      <>
                        <span aria-hidden="true">More</span>
                        <span className={styles.visuallyHidden}>
                          Expand for more options
                        </span>
                      </>
                    ),
                  }}
                  placement="bottom-end"
                  dropdownMenuItems={menuItems
                    .slice(consolidatedMenuItemIndex)
                    .map(menuItem => menuItem.dropdownMenuItem)}
                  {...restDropdownProps}
                />
              )}
          </>
        )}
      </div>
    </div>
  )
}

export default DSConsolidateToDropdown
