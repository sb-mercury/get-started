/**
 * Design System — DSAccordionItemCustomHeader
 * Migrated from mercury-web/src/design-system/DSAccordion/Subcomponents/DSAccordionItemCustomHeader/
 *
 * Stripped: analyticsEvent, dataTestId.
 */

import {DSUnstyledButton} from '@/design-system/DSButton/Subcomponents/DSUnstyledButton'
import DSText from '@/design-system/DSText/DSText'
import classnames from 'classnames'
import React, {useContext} from 'react'
import {DSAccordionItemContext} from '../../contexts'
import styles from '../../DSAccordion.module.css'

export type THeadingLevel = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'

export interface IDSAccordionItemCustomHeaderProps {
  classNames?: {
    wrapper?: string
    header?: string
  }
  children: React.ReactNode
  headingLevel?: THeadingLevel
}

const DSAccordionItemCustomHeader = ({
  children,
  classNames,
  headingLevel = 'h2',
}: IDSAccordionItemCustomHeaderProps) => {
  const {isOpen, itemId, toggleOpen} = useContext(DSAccordionItemContext)

  return (
    <DSText className={classNames?.wrapper} size="body-default" tag={headingLevel}>
      <DSUnstyledButton
        aria-expanded={isOpen}
        aria-controls={`accordion-body-${itemId}`}
        className={classnames(styles.accordionItemHeader, classNames?.header)}
        id={`accordion-heading-${itemId}`}
        onClick={toggleOpen}
      >
        {children}
      </DSUnstyledButton>
    </DSText>
  )
}

export default DSAccordionItemCustomHeader
