import {
  faArrowDown,
  faArrowUp,
  faArrowUpArrowDown,
} from '@fortawesome/pro-solid-svg-icons'
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import classnames from 'classnames'
import React from 'react'
import type {DSTableHeadCellProps} from './index'
import DSTableHeadCell from './index'
import sortableStyles from './DSTableHeadCellSortable.module.css'

export interface DSTableHeadCellSortableProps extends Omit<
  DSTableHeadCellProps,
  'children' | 'onClick'
> {
  children: string
  sorted?: 'asc' | 'desc' | false
  onSort?: (sortMode: 'asc' | 'desc' | false) => void
}

const DSTableHeadCellSortable = React.forwardRef<
  HTMLButtonElement,
  DSTableHeadCellSortableProps
>(
  (
    {children, sorted = false, onSort, alignment = 'start', ...headCellProps},
    ref,
  ) => {
    const isAsc = sorted === 'asc'
    const isDesc = sorted === 'desc'
    const isRightAligned = alignment === 'end'
    const ariaSortValue: 'ascending' | 'descending' | 'none' = isAsc
      ? 'ascending'
      : isDesc
        ? 'descending'
        : 'none'

    const handleClick = () => {
      if (!onSort) {
        return
      }
      if (sorted === false) {
        onSort('asc')
      } else if (sorted === 'asc') {
        onSort('desc')
      } else {
        onSort(false)
      }
    }

    const sortIcon = (
      <span
        className={classnames(
          sortableStyles.sortIcon,
          sorted !== false && sortableStyles.sortIconVisible,
        )}
      >
        <FontAwesomeIcon
          icon={isAsc ? faArrowUp : isDesc ? faArrowDown : faArrowUpArrowDown}
        />
      </span>
    )

    return (
      <DSTableHeadCell
        {...headCellProps}
        alignment={alignment}
        aria-sort={ariaSortValue}
      >
        <button
          ref={ref}
          type="button"
          className={sortableStyles.sortableHeader}
          onClick={handleClick}
        >
          {isRightAligned && sortIcon}
          {children}
          {!isRightAligned && sortIcon}
          <span className={sortableStyles.visuallyHidden}>Click to sort</span>
        </button>
      </DSTableHeadCell>
    )
  },
)

DSTableHeadCellSortable.displayName = 'DSTableHeadCellSortable'

export default DSTableHeadCellSortable
