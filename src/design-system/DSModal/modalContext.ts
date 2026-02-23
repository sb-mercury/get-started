import {createContext} from 'react'

/**
 * ModalContext informs children they are inside a DSModal so they can
 * handle z-index appropriately (e.g. DSTooltip, DSInputPopoverError).
 */
export const DSModalContext = createContext(false)
