import {DSModalContext} from '@/design-system/DSModal/modalContext'
import DSText from '@/design-system/DSText/DSText'
import {colorNameToVar} from '@/design-system/tokens/colors/utils'
import {
  Popover,
  PopoverAnchor,
  PopoverArrow,
  PopoverDescription,
  PopoverHeading,
  usePopoverStore,
} from '@ariakit/react'
import {faTriangleExclamation} from '@fortawesome/pro-solid-svg-icons'
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import classnames from 'classnames'
import React, {useContext, useState} from 'react'
import styles from './DSInputPopoverError.module.css'

export type TDSInputPopoverErrorPopoverPosition = 'top' | 'right' | 'bottom'

export interface IDSInputPopoverErrorProps {
  errorMessage: React.ReactNode
  classNames?: {
    errorIcon?: string
    popoverBubble?: string
    wrapper?: string
  }
  popoverPosition?: TDSInputPopoverErrorPopoverPosition
  id: string
}

const DSInputPopoverError = ({
  errorMessage,
  classNames,
  popoverPosition = 'top',
  id,
}: IDSInputPopoverErrorProps) => {
  const isInsideModal = useContext(DSModalContext)
  const [isOpen, setIsOpen] = useState(true)

  const popoverStore = usePopoverStore({
    open: isOpen,
    setOpen: setIsOpen,
    placement: popoverPosition,
  })

  return (
    <div className={classnames(styles.popoverErrorWrapper, classNames?.wrapper)}>
      <PopoverAnchor store={popoverStore}>
        <FontAwesomeIcon
          icon={faTriangleExclamation}
          className={classnames(styles.popoverErrorIcon, classNames?.errorIcon)}
          color={colorNameToVar('icon-error')}
        />
      </PopoverAnchor>
      <Popover
        className={classnames(styles.popoverErrorBubble, classNames?.popoverBubble)}
        store={popoverStore}
        alwaysVisible
        focusable={false}
        portal
        style={isInsideModal ? {zIndex: 'var(--ds-z-index-tooltip)'} : undefined}
      >
        <PopoverArrow />
        <PopoverHeading className={styles.popoverErrorHeading}>Error</PopoverHeading>
        <PopoverDescription
          render={
            <DSText tag="p" size="label" id={id}>
              {errorMessage}
            </DSText>
          }
        />
      </Popover>
    </div>
  )
}

export default DSInputPopoverError
