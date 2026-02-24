import {createContext, useContext} from 'react'

interface IDSTableContext {
  tableId: string
}

export const DSTableContext = createContext<IDSTableContext | null>(null)

export const useDSTableContext = () => {
  const context = useContext(DSTableContext)
  if (!context) {
    throw new Error('useDSTableContext must be used within a DSTable component')
  }
  return context
}
