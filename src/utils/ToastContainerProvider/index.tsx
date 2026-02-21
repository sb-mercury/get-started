import React from 'react'
import {ToastContainerContext} from './containerContext'

const TOAST_CONTAINER_ID = 'toast-container'

export const ToastContainerProvider: React.FC<React.PropsWithChildren> = ({
  children,
}) => {
  const [element, setElement] = React.useState<HTMLElement | null>(null)

  React.useEffect(() => {
    let toastContainer = document.getElementById(TOAST_CONTAINER_ID)
    if (!toastContainer) {
      toastContainer = document.createElement('div')
      toastContainer.setAttribute('role', 'alert')
      toastContainer.id = TOAST_CONTAINER_ID
      document.body.append(toastContainer)
    }
    setElement(toastContainer)
    return () => {
      setElement(null)
    }
  }, [])

  return (
    <ToastContainerContext.Provider value={element}>
      {children}
    </ToastContainerContext.Provider>
  )
}
