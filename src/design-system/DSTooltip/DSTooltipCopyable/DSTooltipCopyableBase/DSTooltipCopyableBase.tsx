/**
 * Design System — DSTooltipCopyableBase
 * Headless render-prop component that wraps children in a DSTooltip,
 * manages copy status (idle/success/error), and resets on tooltip close.
 */
import DSTooltip from '@/design-system/DSTooltip/DSTooltip'
import type {IDSTooltipProps} from '@/design-system/DSTooltip/types'
import {copyAsyncTextToClipboard} from '@/design-system/shared/utils/copyTextToClipboard'
import classnames from 'classnames'
import {useCallback, useRef, useState} from 'react'
import type React from 'react'
import styles from './DSTooltipCopyableBase.module.css'

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

export const DEFAULT_COPY_MESSAGE = 'Copy'
export const DEFAULT_COPY_SUCCESS_MESSAGE = 'Copied!'
export const DEFAULT_COPY_ERROR_MESSAGE = 'Failed to copy'

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

type CopyStatus = 'idle' | 'success' | 'error'

export interface IDSTooltipCopyableSharedProps {
  /** The text to copy, or a function returning a promise of the text. */
  copyText: string | (() => Promise<string>)
  /** Tooltip message shown in idle state. */
  copyMessage?: string
  /** Tooltip message shown on successful copy. */
  copySuccessMessage?: string
  /** Tooltip message shown on copy error. */
  copyErrorMessage?: string
  /** When true, disables the copy interaction. */
  disabled?: boolean
}

export interface IDSTooltipCopyableBaseProps extends IDSTooltipCopyableSharedProps {
  tooltipProps?: Partial<IDSTooltipProps>
  children: (renderProps: {performCopy: () => Promise<void>}) => React.ReactElement
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export const DSTooltipCopyableBase = ({
  copyText,
  copyMessage = DEFAULT_COPY_MESSAGE,
  copySuccessMessage = DEFAULT_COPY_SUCCESS_MESSAGE,
  copyErrorMessage = DEFAULT_COPY_ERROR_MESSAGE,
  disabled = false,
  tooltipProps,
  children,
}: IDSTooltipCopyableBaseProps) => {
  const [status, setStatus] = useState<CopyStatus>('idle')
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const tooltipText =
    status === 'success'
      ? copySuccessMessage
      : status === 'error'
        ? copyErrorMessage
        : copyMessage

  const clearResetTimer = useCallback(() => {
    if (resetTimerRef.current) {
      clearTimeout(resetTimerRef.current)
      resetTimerRef.current = null
    }
  }, [])

  const performCopy = useCallback(async () => {
    if (disabled) {
      return
    }

    clearResetTimer()

    try {
      const textPromise =
        typeof copyText === 'function' ? copyText() : Promise.resolve(copyText)

      await copyAsyncTextToClipboard(textPromise)
      setStatus('success')
    } catch {
      setStatus('error')
    }

    resetTimerRef.current = setTimeout(() => {
      setStatus('idle')
    }, 2000)
  }, [copyText, disabled, clearResetTimer])

  const handleTooltipClose = useCallback(() => {
    clearResetTimer()
    setStatus('idle')
    tooltipProps?.onTooltipClose?.()
  }, [clearResetTimer, tooltipProps])

  return (
    <DSTooltip
      {...tooltipProps}
      tooltipText={tooltipText}
      onTooltipClose={handleTooltipClose}
    >
      <div className={classnames(styles.wrapper, disabled && styles.disabled)}>
        {children({performCopy})}
      </div>
    </DSTooltip>
  )
}
