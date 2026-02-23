/**
 * Design System — DSAccordion
 * Migrated from mercury-web/src/design-system/DSAccordion/
 *
 * Stripped: noop from ramda-adjunct.
 */

import classnames from 'classnames'
import React, {useState} from 'react'
import {DSAccordionContext} from './contexts'
import styles from './DSAccordion.module.css'

export interface IAccordionProps {
  children: React.ReactNode
  initiallyOpenItemKey?: string
  removeBorder?: boolean
  onAccordionItemSelected?: (itemKey: string | undefined) => void
  className?: string
}

export interface IControlledAccordionProps {
  itemKeySelectedForControlledAccordion?: string
}

const DSAccordion = (props: IAccordionProps & IControlledAccordionProps) => {
  const {
    initiallyOpenItemKey,
    itemKeySelectedForControlledAccordion,
    onAccordionItemSelected,
    children,
    removeBorder = false,
    className,
  } = props

  const [openItemKey, setOpenItemKey] = useState<string | undefined>(
    initiallyOpenItemKey,
  )
  const isControlled = 'itemKeySelectedForControlledAccordion' in props

  return (
    <DSAccordionContext.Provider
      value={{
        openItemKey: isControlled
          ? itemKeySelectedForControlledAccordion
          : openItemKey,
        setOpenItemKey: newItem => {
          onAccordionItemSelected?.(newItem)

          if (!isControlled) {
            setOpenItemKey(newItem)
          }
        },
      }}
    >
      <div
        className={classnames(
          styles.accordionWrapper,
          !removeBorder && styles.accordionBorder,
          className,
        )}
      >
        {children}
      </div>
    </DSAccordionContext.Provider>
  )
}

export default DSAccordion
