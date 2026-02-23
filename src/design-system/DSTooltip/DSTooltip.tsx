/**
 * Design System — Tooltip Component
 * Migrated from mercury-web/src/design-system/DSTooltip/
 *
 * Direct Ariakit port. Stripped: analyticsEvent, dataTestId.
 */
import DSText from '@/design-system/DSText/DSText'
import type {IDSTooltipProps} from '@/design-system/DSTooltip/types'
import {
  Tooltip,
  TooltipAnchor,
  TooltipArrow,
  useStoreState,
  useTooltipStore,
} from '@ariakit/react'
import classnames from 'classnames'
import {useCallback, useEffect, useRef} from 'react'
import styles from './DSTooltip.module.css'

export type {IDSTooltipProps} from './types'
export type {TDSTooltipPlacement} from './types'

const DSTooltip = ({
  id,
  classNames = {},
  anchorRef,
  children,
  maxWidth,
  tooltipText,
  tooltipPlacement = 'top',
  disableTooltip = false,
  defaultOpen = false,
  tooltipArrowHidden = false,
  isChildFocusable = false,
  tooltipGutter,
  onTooltipOpen,
  onTooltipClose,
  anchorRect,
  open,
  unmountOnHide = true,
  ...divProps
}: IDSTooltipProps) => {
  const tooltipStore = useTooltipStore({
    placement: tooltipPlacement,
    defaultOpen,
    timeout: 0,
  })

  const openState = useStoreState(tooltipStore, 'open')
  const anchorElement = useStoreState(tooltipStore, 'anchorElement')

  const prevOpenRef = useRef(openState)

  useEffect(() => {
    if (openState && onTooltipOpen) {
      onTooltipOpen()
    }
    if (prevOpenRef.current && !openState && onTooltipClose) {
      onTooltipClose()
    }
    prevOpenRef.current = openState
  }, [openState, onTooltipOpen, onTooltipClose])

  const getAnchorRect = useCallback(() => {
    if (anchorRect) {
      return anchorRect
    }
    const resolved = anchorRef?.current ?? anchorElement
    return resolved ? resolved.getBoundingClientRect() : null
  }, [anchorRect, anchorElement, anchorRef])

  const renderableProp =
    typeof children === 'string'
      ? {children}
      : isChildFocusable
        ? {render: children}
        : {children}

  return (
    <>
      {children && (
        <TooltipAnchor
          store={tooltipStore}
          className={classnames(styles['tooltip-anchor'], classNames.tooltipAnchor)}
          {...renderableProp}
          {...divProps}
        />
      )}
      {!disableTooltip && (
        <Tooltip
          id={id}
          store={tooltipStore}
          gutter={tooltipGutter ?? (tooltipArrowHidden ? 15 : 0)}
          disabled={disableTooltip}
          accessibleWhenDisabled={false}
          className={classnames(styles['tooltip-bubble'], classNames.tooltipBubble)}
          style={maxWidth ? {maxWidth} : undefined}
          getAnchorRect={getAnchorRect}
          open={open}
          unmountOnHide={unmountOnHide}
          portal
        >
          {!tooltipArrowHidden && <TooltipArrow size={30} />}
          {typeof tooltipText === 'string' ? (
            <DSText tag="div" size="label">
              {tooltipText}
            </DSText>
          ) : (
            tooltipText
          )}
        </Tooltip>
      )}
    </>
  )
}

export default DSTooltip
