/**
 * Design System — DSAccordionItem
 * Migrated from mercury-web/src/design-system/DSAccordion/Subcomponents/DSAccordionItem/
 *
 * Stripped: generateUniqueId → React.useId().
 */

import React, {useContext, useId} from 'react'
import {DSAccordionContext, DSAccordionItemContext} from '../../contexts'

interface IDSAccordionItemChildrenRenderProps {
  isOpen: boolean
  isDisabled: boolean
  itemId: string
}

export interface IDSAccordionItemProps {
  itemKey: string
  isDisabled?: boolean
  stayOpenWhenReselected?: boolean
  children:
    | React.ReactNode
    | ((renderProps: IDSAccordionItemChildrenRenderProps) => React.ReactNode)
}

const DSAccordionItem = ({
  itemKey,
  isDisabled = false,
  stayOpenWhenReselected = false,
  children,
}: IDSAccordionItemProps) => {
  const {openItemKey, setOpenItemKey} = useContext(DSAccordionContext)
  const isOpen = openItemKey === itemKey
  const uniqueId = useId()

  return (
    <DSAccordionItemContext.Provider
      value={{
        isOpen,
        toggleOpen: () => {
          if (!isDisabled) {
            setOpenItemKey(
              openItemKey === itemKey && !stayOpenWhenReselected
                ? undefined
                : itemKey,
            )
          }
        },
        itemId: uniqueId,
      }}
    >
      {typeof children === 'function'
        ? children({isOpen, isDisabled, itemId: uniqueId})
        : children}
    </DSAccordionItemContext.Provider>
  )
}

export default DSAccordionItem
