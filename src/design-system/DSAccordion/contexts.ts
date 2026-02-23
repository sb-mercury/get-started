import React from 'react'

interface IDSAccordionContext {
  openItemKey: string | undefined
  setOpenItemKey: (itemKey: string | undefined) => void
}

export const DSAccordionContext = React.createContext<IDSAccordionContext>({
  openItemKey: undefined,
  setOpenItemKey: () => {},
})

interface IDSAccordionItemContext {
  isOpen: boolean
  toggleOpen: () => void
  /** NB: this is an internal UUID - it is **not** related to the `itemKey`. */
  itemId: string
}

export const DSAccordionItemContext = React.createContext<IDSAccordionItemContext>({
  isOpen: false,
  toggleOpen: () => {},
  itemId: '',
})
