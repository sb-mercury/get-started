/**
 * Toast context — lightweight replacement for the old toast.tsx provider.
 * Wraps ToastContainerProvider (portal root) and manages toast state
 * via React context instead of Redux.
 */
import DSToast from '@/design-system/DSToast/DSToast'
import type {TToastActionButtonProps} from '@/design-system/DSToast/DSToast'
import {ToastContainerProvider} from '@/utils/ToastContainerProvider'
import React from 'react'

export interface ShowToastOptions {
  message: string
  /** Replaces [Category] / [Value] placeholders in message */
  interpolateValue?: string
  action?: {
    label: string
    onClick: () => void
  }
  duration?: number
}

interface ToastContextValue {
  showToast: (options: ShowToastOptions) => void
  dismissToast: () => void
}

const ToastContext = React.createContext<ToastContextValue | null>(null)

export function useToast() {
  const context = React.useContext(ToastContext)
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider')
  }
  return context
}

interface ToastState {
  key: number
  message: string
  actionButtonProps?: TToastActionButtonProps
  duration?: number
}

export function ToastProvider({children}: {children: React.ReactNode}) {
  const [toast, setToast] = React.useState<ToastState | null>(null)

  const showToast = React.useCallback((options: ShowToastOptions) => {
    const displayMessage = options.interpolateValue
      ? options.message.replace(/\[Category\]|\[Value\]/g, options.interpolateValue)
      : options.message

    setToast({
      key: Date.now(),
      message: displayMessage,
      actionButtonProps: options.action
        ? {text: options.action.label, onClick: options.action.onClick}
        : undefined,
      duration: options.duration,
    })
  }, [])

  const dismissToast = React.useCallback(() => {
    setToast(null)
  }, [])

  const value = React.useMemo(
    () => ({showToast, dismissToast}),
    [showToast, dismissToast],
  )

  return (
    <ToastContainerProvider>
      <ToastContext.Provider value={value}>
        {children}
        {toast && (
          <DSToast
            key={toast.key}
            message={toast.message}
            actionButtonProps={toast.actionButtonProps}
            toastDurationMs={toast.duration}
            onHidden={() => setToast(null)}
          />
        )}
      </ToastContext.Provider>
    </ToastContainerProvider>
  )
}
