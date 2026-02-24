/**
 * Design System - DSTableToolbarQuickFilter
 *
 * A quick-filter chip that opens a dropdown with
 * page-provided filter content.
 */
import {DSDropdownChip} from '@/design-system/DSChip/Variants/DSDropdownChip/DSDropdownChip'
import {
  Menu,
  MenuButton,
  MenuProvider,
  useMenuStore,
  useStoreState,
} from '@ariakit/react'
import type React from 'react'
import styles from './DSTableToolbarQuickFilter.module.css'

export interface DSTableToolbarQuickFilterProps {
  /** Chip label text. */
  name: string
  /** Dropdown content (page provides this). */
  filter: React.ReactNode
  /** Whether the filter is currently active. */
  selected?: boolean
  /** Callback when the filter is removed/cleared. */
  onRemove: () => void
  /** Additional CSS class for the root element. */
  className?: string
}

const DSTableToolbarQuickFilter = ({
  name,
  filter,
  selected = false,
  onRemove,
  className,
}: DSTableToolbarQuickFilterProps) => {
  const menuStore = useMenuStore({placement: 'bottom-start'})
  const isOpen = useStoreState(menuStore, 'open')

  return (
    <MenuProvider store={menuStore}>
      <div className={className}>
        <MenuButton
          render={
            <DSDropdownChip
              label={name}
              active={selected}
              open={isOpen}
              onRemove={selected ? onRemove : undefined}
            />
          }
        />
        <Menu className={styles.menu} gutter={4} portal>
          {filter}
        </Menu>
      </div>
    </MenuProvider>
  )
}

DSTableToolbarQuickFilter.displayName = 'DSTableToolbarQuickFilter'

export default DSTableToolbarQuickFilter
