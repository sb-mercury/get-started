/**
 * Design System — DSAccordionItemBody
 * Migrated from mercury-web/src/design-system/DSAccordion/Subcomponents/DSAccordionItemBody/
 */

import classnames from 'classnames'
import React, {useContext, useEffect, useLayoutEffect, useRef, useState} from 'react'
import {DSAccordionItemContext} from '../../contexts'
import styles from '../../DSAccordion.module.css'

const EXPANDABLE_ANIMATION_DURATION = 350
const EXPANDABLE_ANIMATION_DURATION_MS = `${EXPANDABLE_ANIMATION_DURATION}ms`

export interface IDSAccordionItemBodyProps {
  classNames?: {
    wrapper?: string
    itemBody?: string
  }
  children: React.ReactNode
}

const DSAccordionItemBody = ({children, classNames}: IDSAccordionItemBodyProps) => {
  const {isOpen, itemId} = useContext(DSAccordionItemContext)

  const shouldAnimateRef = useRef<boolean>(false)
  const contentRef = useRef<HTMLDivElement>(null)
  const maxHeightRef = useRef<number>(0)

  const [isOpenAnimationComplete, setIsOpenAnimationComplete] = useState(
    () => isOpen,
  )
  const [animating, setAnimating] = useState(false)

  useEffect(() => {
    shouldAnimateRef.current = true
  }, [])

  useEffect(() => {
    if (isOpen) {
      setIsOpenAnimationComplete(true)
    } else {
      setIsOpenAnimationComplete(false)
    }
  }, [isOpen])

  useLayoutEffect(() => {
    const node = contentRef.current
    if (node) {
      node.style.animationDuration = '0s'
      const {height} = node.getBoundingClientRect()
      maxHeightRef.current = height

      if (shouldAnimateRef.current) {
        node.style.animationDuration = EXPANDABLE_ANIMATION_DURATION_MS
      }
    }
  }, [isOpen])

  return (
    <div
      id={`accordion-body-${itemId}`}
      role="region"
      aria-labelledby={`accordion-heading-${itemId}`}
      onAnimationStart={() => {
        setAnimating(true)
      }}
      onAnimationEnd={() => {
        setAnimating(false)
      }}
      className={classnames(
        styles.expandable,
        shouldAnimateRef.current && styles.animated,
        isOpen && styles.open,
        isOpenAnimationComplete && styles.open,
        animating && styles.animating,
        classNames?.wrapper,
      )}
    >
      <div
        ref={contentRef}
        className={classnames(styles.content)}
        style={
          {
            '--expandable-content-height': `${maxHeightRef.current}px`,
            '--expandable-animation-duration': EXPANDABLE_ANIMATION_DURATION_MS,
            animationDuration: EXPANDABLE_ANIMATION_DURATION_MS,
          } as React.CSSProperties
        }
      >
        <div className={classnames(styles.accordionItemBody, classNames?.itemBody)}>
          {children}
        </div>
      </div>
    </div>
  )
}
export default DSAccordionItemBody
