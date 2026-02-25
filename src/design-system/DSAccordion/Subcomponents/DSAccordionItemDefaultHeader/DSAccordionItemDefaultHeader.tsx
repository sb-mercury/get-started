/**
 * Design System — DSAccordionItemDefaultHeader
 * Migrated from mercury-web/src/design-system/DSAccordion/Subcomponents/DSAccordionItemDefaultHeader/
 */

import DSText from '@/design-system/DSText/DSText'
import type {IconDefinition} from '@fortawesome/fontawesome-svg-core'
import {faChevronDown, faChevronUp} from '@fortawesome/pro-regular-svg-icons'
import {faCircleCheck} from '@fortawesome/pro-solid-svg-icons'
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import classnames from 'classnames'
import React, {useContext} from 'react'
import {DSAccordionItemContext} from '../../contexts'
import type {THeadingLevel} from '../DSAccordionItemCustomHeader/DSAccordionItemCustomHeader'
import DSAccordionItemCustomHeader from '../DSAccordionItemCustomHeader/DSAccordionItemCustomHeader'
import styles from './DSAccordionItemDefaultHeader.module.css'

export interface IDSDefaultAccordionItemHeaderProps {
  title: React.ReactNode
  headingLevel?: THeadingLevel
  variant:
    | {style: 'numbered'; number: number}
    | {style: 'icon'; icon: IconDefinition}
  complete?: boolean
  rightSideIcon?: React.ReactNode
}

const DSAccordionItemDefaultHeader = ({
  title,
  variant,
  complete,
  rightSideIcon,
  headingLevel = 'h2',
}: IDSDefaultAccordionItemHeaderProps) => {
  const {isOpen} = useContext(DSAccordionItemContext)

  const identifyingIcon = complete ? (
    <FontAwesomeIcon icon={faCircleCheck} />
  ) : variant.style === 'icon' ? (
    <FontAwesomeIcon icon={variant.icon} />
  ) : (
    variant.number
  )

  return (
    <DSAccordionItemCustomHeader
      classNames={{header: styles.headerButton}}
      headingLevel={headingLevel}
    >
      <div className={styles.iconAndTitle}>
        <div
          className={classnames(
            styles.identifyingIconContainer,
            isOpen && styles.open,
            complete && styles.complete,
          )}
        >
          {identifyingIcon}
        </div>
        <DSText
          size="body-default"
          color={isOpen ? 'text-emphasized' : 'text-tertiary'}
        >
          {title}
        </DSText>
      </div>
      {rightSideIcon !== undefined ? (
        rightSideIcon
      ) : (
        <FontAwesomeIcon icon={isOpen ? faChevronUp : faChevronDown} />
      )}
    </DSAccordionItemCustomHeader>
  )
}

export default DSAccordionItemDefaultHeader
