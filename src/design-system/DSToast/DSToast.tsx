/**
 * Design System — Toast
 * Migrated from mercury-web/src/design-system/DSToast/
 *
 * Uses createPortal + ToastContainerContext for proper
 * stacking-context rendering.
 */
import DSUnstyledButton from '@/design-system/DSButton/Subcomponents/DSUnstyledButton'
import DSText from '@/design-system/DSText/DSText'
import {ToastContainerContext} from '@/utils/ToastContainerProvider/containerContext'
import {faSpinnerThird} from '@fortawesome/pro-duotone-svg-icons'
import {faCircleCheck, faTriangleExclamation} from '@fortawesome/pro-solid-svg-icons'
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import classnames from 'classnames'
import React from 'react'
import {createPortal} from 'react-dom'
import styles from './DSToast.module.css'

const TRANSITION_DURATION_MS = 500
const DEFAULT_DISPLAY_DURATION_MS = 3000

export type TToastIconType = 'greenCheck' | 'redError' | 'whiteSpin'

export type TToastActionButtonProps = {
  onClick: () => void
  text: string
}

export interface IDSToastProps {
  message: string | React.ReactNode
  actionButtonProps?: TToastActionButtonProps
  icon?: TToastIconType
  onHidden?: () => void
  toastDurationMs?: number | 'infinite'
  className?: string
}

type TToastDisplayType = 'fadeIn' | 'persist' | 'fadeOut' | 'none'

const DSToast = ({
  message,
  icon,
  actionButtonProps,
  onHidden,
  toastDurationMs = DEFAULT_DISPLAY_DURATION_MS,
  className,
}: IDSToastProps) => {
  const container = React.useContext(ToastContainerContext)

  const [currentDisplayType, setCurrentDisplayType] =
    React.useState<TToastDisplayType>('none')

  const fadeInTimeout = React.useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  )
  const displayTimeout = React.useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  )
  const fadeOutTimeout = React.useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  )

  const getAnimationCssName = () => {
    if (currentDisplayType === 'fadeIn') {
      return styles.fadeIn
    }
    if (currentDisplayType === 'fadeOut') {
      return styles.fadeOut
    }
    return 'none'
  }

  const getAnimationDurationMs = () => {
    if (currentDisplayType === 'fadeIn' || currentDisplayType === 'fadeOut') {
      return TRANSITION_DURATION_MS
    }
    if (currentDisplayType === 'persist') {
      return toastDurationMs !== 'infinite' ? toastDurationMs : 0
    }
    return 0
  }

  const clearAllTimeouts = React.useCallback(() => {
    clearTimeout(fadeInTimeout.current)
    clearTimeout(displayTimeout.current)
    clearTimeout(fadeOutTimeout.current)
  }, [])

  const startFadeOut = React.useCallback(() => {
    setCurrentDisplayType('fadeOut')
    fadeOutTimeout.current = setTimeout(() => {
      handleToastHideRef.current?.()
      clearTimeout(fadeOutTimeout.current)
    }, TRANSITION_DURATION_MS)
  }, [])

  const handleToastHide = () => {
    setCurrentDisplayType('none')
    onHidden?.()
  }

  const startDisplay = () => {
    setCurrentDisplayType('persist')
    if (toastDurationMs !== 'infinite') {
      displayTimeout.current = setTimeout(() => {
        startFadeOut()
        clearTimeout(displayTimeout.current)
      }, toastDurationMs)
    }
  }

  const handleToastHideRef = React.useRef(handleToastHide)
  handleToastHideRef.current = handleToastHide

  const startDisplayRef = React.useRef(startDisplay)
  startDisplayRef.current = startDisplay

  const startFadeIn = () => {
    setCurrentDisplayType('fadeIn')
    fadeInTimeout.current = setTimeout(() => {
      startDisplayRef.current?.()
      clearTimeout(fadeInTimeout.current)
    }, TRANSITION_DURATION_MS)
  }

  React.useEffect(() => {
    startFadeIn()
    return clearAllTimeouts
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const [prevMessage, setPrevMessage] = React.useState<string | React.ReactNode>(
    message,
  )
  if (message !== prevMessage) {
    setPrevMessage(message)
    clearAllTimeouts()
    startDisplay()
  }

  if (currentDisplayType === 'none') {
    return null
  }

  const toast = (
    <div
      className={classnames(
        styles.toastContainer,
        className ? className : styles.default,
      )}
      style={{
        animationName: getAnimationCssName(),
        animationDuration: `${getAnimationDurationMs()}ms`,
        animationFillMode: 'forwards',
      }}
    >
      {icon === 'greenCheck' && (
        <FontAwesomeIcon
          icon={faCircleCheck}
          className={styles.successDefaultGreen}
        />
      )}
      {icon === 'redError' && (
        <FontAwesomeIcon
          icon={faTriangleExclamation}
          className={styles.errorDefaultRed}
        />
      )}
      {icon === 'whiteSpin' && (
        <FontAwesomeIcon icon={faSpinnerThird} className={styles.spinIcon} />
      )}

      <DSText tag="p" size="body-default">
        {message}
      </DSText>

      {actionButtonProps && (
        <DSUnstyledButton
          className={styles.actionButton}
          onClick={() => {
            startFadeOut()
            actionButtonProps.onClick()
          }}
        >
          {actionButtonProps.text}
        </DSUnstyledButton>
      )}
    </div>
  )

  if (container) {
    return createPortal(toast, container)
  }

  return toast
}

DSToast.displayName = 'DSToast'

export {DEFAULT_DISPLAY_DURATION_MS}
export default DSToast
