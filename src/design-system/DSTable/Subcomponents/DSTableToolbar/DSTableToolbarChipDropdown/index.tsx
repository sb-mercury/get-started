/**
 * Design System - DSTableToolbarChipDropdown
 *
 * A chip trigger that opens a dropdown menu of selectable items.
 * Used for Data Views, saved filters, and similar list selections.
 */
import {DSDropdownChip} from '@/design-system/DSChip/Variants/DSDropdownChip/DSDropdownChip'
import {
  Menu,
  MenuButton,
  MenuItem,
  MenuProvider,
  useMenuStore,
  useStoreState,
} from '@ariakit/react'
import {faPencil, faXmark} from '@fortawesome/pro-regular-svg-icons'
import {faBookmark as faBookmarkSolid} from '@fortawesome/pro-solid-svg-icons'
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import classnames from 'classnames'
import styles from './DSTableToolbarChipDropdown.module.css'

// ----------------------------------------------------------------
// Types
// ----------------------------------------------------------------

export interface ChipDropdownItem {
  /** Unique item identifier. */
  id: string
  /** Display label. */
  label: string
  /** Handler when the item is selected. */
  onClick: () => void
}

export interface DSTableToolbarChipDropdownProps {
  /** Chip label text. */
  name: string
  /** List of selectable items in the dropdown menu. */
  menuItems: ChipDropdownItem[]
  /** ID of the currently selected item. */
  selectedId?: string
  /** Whether an item is in editing/rename mode. */
  editing?: boolean
  /** Callback when the chip is cleared/removed. */
  onRemove: () => void
  /** Callback to rename an item. */
  onRename?: (id: string) => void
  /** Callback to delete an item. */
  onDelete?: (id: string) => void
}

// ----------------------------------------------------------------
// Component
// ----------------------------------------------------------------

const DSTableToolbarChipDropdown = ({
  name,
  menuItems,
  selectedId,
  editing = false,
  onRemove,
  onRename,
  onDelete,
}: DSTableToolbarChipDropdownProps) => {
  const menuStore = useMenuStore({placement: 'bottom-start'})
  const isOpen = useStoreState(menuStore, 'open')

  const hasSelection = selectedId !== undefined

  return (
    <MenuProvider store={menuStore}>
      <div className={styles.wrapper}>
        <MenuButton
          render={
            <DSDropdownChip
              label={name}
              active={hasSelection || editing}
              open={isOpen}
              onRemove={hasSelection ? onRemove : undefined}
            />
          }
        />

        <Menu className={styles.menu} gutter={4} portal>
          {menuItems.map(item => {
            const isSelected = item.id === selectedId
            return (
              <MenuItem
                key={item.id}
                className={classnames(
                  styles.menuItem,
                  isSelected && styles.menuItemSelected,
                )}
                onClick={() => {
                  item.onClick()
                  menuStore.setOpen(false)
                }}
              >
                {isSelected && (
                  <span className={styles.menuItemIcon}>
                    <FontAwesomeIcon icon={faBookmarkSolid} />
                  </span>
                )}
                <span className={styles.menuItemLabel}>{item.label}</span>
                {(onRename || onDelete) && (
                  <span className={styles.menuItemActions}>
                    {onRename && (
                      <button
                        type="button"
                        className={styles.actionButton}
                        onClick={e => {
                          e.stopPropagation()
                          onRename(item.id)
                        }}
                        aria-label={`Rename ${item.label}`}
                      >
                        <FontAwesomeIcon icon={faPencil} />
                      </button>
                    )}
                    {onDelete && (
                      <button
                        type="button"
                        className={classnames(
                          styles.actionButton,
                          styles.actionButtonDangerous,
                        )}
                        onClick={e => {
                          e.stopPropagation()
                          onDelete(item.id)
                        }}
                        aria-label={`Delete ${item.label}`}
                      >
                        <FontAwesomeIcon icon={faXmark} />
                      </button>
                    )}
                  </span>
                )}
              </MenuItem>
            )
          })}
        </Menu>
      </div>
    </MenuProvider>
  )
}

DSTableToolbarChipDropdown.displayName = 'DSTableToolbarChipDropdown'

export default DSTableToolbarChipDropdown
