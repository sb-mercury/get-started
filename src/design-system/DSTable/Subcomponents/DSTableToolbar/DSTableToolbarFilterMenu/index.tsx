/**
 * Design System - DSTableToolbarFilterMenu
 *
 * A tabbed filter menu popover. The left panel shows a
 * vertical tab list; the right panel shows the selected
 * tab's page-provided filter content.
 */
import {DSChip} from '@/design-system/DSChip/DSChip'
import {
  Menu,
  MenuButton,
  MenuProvider,
  Tab,
  TabList,
  TabPanel,
  TabProvider,
  useMenuStore,
  useStoreState,
  useTabStore,
} from '@ariakit/react'
import type {IconDefinition} from '@fortawesome/fontawesome-svg-core'
import {faBarsFilter} from '@fortawesome/pro-regular-svg-icons'
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import classnames from 'classnames'
import {useCallback, useRef} from 'react'
import {FilterMenuContext} from './filterMenuContext'
import styles from './DSTableToolbarFilterMenu.module.css'

// ----------------------------------------------------------------
// Types
// ----------------------------------------------------------------

export interface FilterTab {
  /** Unique tab identifier. */
  type: string
  /** Label rendered in the tab list. */
  tabLabel: React.ReactNode
  /** Optional icon to show before the tab label. */
  tabIcon?: IconDefinition
  /** When true, shows a small blue dot indicating the filter is active. */
  isFilterApplied?: boolean
  /** Page-provided filter UI rendered in the tab panel. */
  tabPanelContent: React.ReactNode
}

export interface DSTableToolbarFilterMenuProps {
  /** Array of filter tabs to render. */
  tabs: FilterTab[]
  /** Maximum height of the menu popover in px. @default 565 */
  maxHeight?: number
  /** Optional content rendered above the tab panels. */
  topContent?: React.ReactNode
  /** Configuration for the trigger chip button. */
  menuButton?: {
    disabled?: boolean
    label?: string
  }
}

// ----------------------------------------------------------------
// Component
// ----------------------------------------------------------------

const DSTableToolbarFilterMenu = ({
  tabs,
  maxHeight = 565,
  topContent,
  menuButton,
}: DSTableToolbarFilterMenuProps) => {
  const menuStore = useMenuStore({placement: 'bottom-start'})
  const isOpen = useStoreState(menuStore, 'open')

  const defaultTabId = tabs.length > 0 ? tabs[0].type : undefined
  const tabStore = useTabStore({defaultSelectedId: defaultTabId})

  const scrollRef = useRef<HTMLDivElement>(null)

  const handleTabChange = useCallback(
    (id: string | null | undefined) => {
      tabStore.setSelectedId(id)
      if (scrollRef.current) {
        scrollRef.current.scrollTop = 0
      }
    },
    [tabStore],
  )

  const chipLabel = menuButton?.label ?? 'Filters'
  const appliedCount = tabs.filter(t => t.isFilterApplied).length

  return (
    <MenuProvider store={menuStore}>
      <div className={styles.filterMenuChip}>
        <MenuButton
          render={
            <DSChip
              as="button"
              decorativeIcon={faBarsFilter}
              label={appliedCount > 0 ? `${chipLabel} (${appliedCount})` : chipLabel}
              active={isOpen || appliedCount > 0}
              disabled={menuButton?.disabled}
            />
          }
        />
      </div>

      <Menu className={styles.filterMenu} style={{maxHeight}} gutter={4} portal>
        <FilterMenuContext.Provider value={{scrollRef}}>
          <TabProvider store={tabStore}>
            {/* Left: Tab list */}
            <TabList className={styles.filterMenuLeftContent}>
              {tabs.map(tab => (
                <Tab
                  key={tab.type}
                  id={tab.type}
                  className={classnames(
                    styles.filterMenuTab,
                    tabStore.getState().selectedId === tab.type &&
                      styles.filterMenuTabActive,
                  )}
                  onClick={() => handleTabChange(tab.type)}
                >
                  {tab.tabIcon && (
                    <span className={styles.filterMenuTabIcon}>
                      <FontAwesomeIcon icon={tab.tabIcon} />
                    </span>
                  )}
                  <span className={styles.filterMenuTabLabel}>{tab.tabLabel}</span>
                  {tab.isFilterApplied && (
                    <span
                      className={styles.appliedDot}
                      aria-label="Filter applied"
                    />
                  )}
                </Tab>
              ))}
            </TabList>

            {/* Right: Tab panels */}
            <div ref={scrollRef} className={styles.filterTabPanelContainer}>
              {topContent}
              {tabs.map(tab => (
                <TabPanel key={tab.type} tabId={tab.type}>
                  {tab.tabPanelContent}
                </TabPanel>
              ))}
            </div>
          </TabProvider>
        </FilterMenuContext.Provider>
      </Menu>
    </MenuProvider>
  )
}

DSTableToolbarFilterMenu.displayName = 'DSTableToolbarFilterMenu'

export default DSTableToolbarFilterMenu
