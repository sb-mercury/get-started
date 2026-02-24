/**
 * Context for the filter menu's scrollable content area.
 * Used to reset scroll position when switching tabs.
 */
import {createContext, useContext} from 'react'
import type {RefObject} from 'react'

export interface FilterMenuContextValue {
  scrollRef: RefObject<HTMLDivElement | null>
}

export const FilterMenuContext = createContext<FilterMenuContextValue>({
  scrollRef: {current: null},
})

export const useFilterMenuContext = () => useContext(FilterMenuContext)
