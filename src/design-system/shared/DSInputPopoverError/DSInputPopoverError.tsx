import {Icon} from '@/components/ui/icon'
import DSText from '@/design-system/DSText/DSText'
import {colorNameToVar} from '@/design-system/tokens/colors/utils'
import {faTriangleExclamation} from '@/icons'
import {cn} from '@/lib/utils'
import {
  Popover,
  PopoverAnchor,
  PopoverArrow,
  PopoverDescription,
  PopoverHeading,
  usePopoverStore,
} from '@ariakit/react'
import React, {useState} from 'react'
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
  const [isOpen, setIsOpen] = useState(true)

  const popoverStore = usePopoverStore({
    open: isOpen,
    setOpen: setIsOpen,
    placement: popoverPosition,
  })

  return (
    <div className={cn(styles.popoverErrorWrapper, classNames?.wrapper)}>
      <PopoverAnchor store={popoverStore}>
        <Icon
          icon={faTriangleExclamation}
          className={cn(styles.popoverErrorIcon, classNames?.errorIcon)}
          style={{color: colorNameToVar('icon-error')}}
        />
      </PopoverAnchor>
      <Popover
        className={cn(styles.popoverErrorBubble, classNames?.popoverBubble)}
        store={popoverStore}
        alwaysVisible
        focusable={false}
        portal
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
