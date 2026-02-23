import DSModal from '@/design-system/DSModal/DSModal'
import type {IModalBaseProps} from '@/design-system/DSModal/DSModal'
import DSModalDialogControls from '@/design-system/DSModal/DSModalDialog/DSModalDialogControls/DSModalDialogControls'
import type {IModalDialogControlsProps} from '@/design-system/DSModal/DSModalDialog/DSModalDialogControls/DSModalDialogControls'
import DSText from '@/design-system/DSText/DSText'
import classnames from 'classnames'
import {useCallback, useState} from 'react'
import type React from 'react'
import styles from './DSModalDialog.module.css'

export interface IModalDialogProps extends IModalBaseProps {
  title: React.ReactNode
  controlsProps: Omit<IModalDialogControlsProps, 'onRequestClose' | 'onConfirm'> & {
    onConfirm: () => Promise<unknown>
    onConfirmSuccess?: (res: unknown) => void
  }
}

const DSModalDialog = ({
  classNames,
  title,
  children,
  controlsProps,
  ...modalBaseProps
}: IModalDialogProps) => {
  const [loading, setLoading] = useState(false)

  const handleConfirm = useCallback(async () => {
    setLoading(true)
    try {
      const res = await controlsProps.onConfirm()
      if (controlsProps.onConfirmSuccess) {
        controlsProps.onConfirmSuccess(res)
      } else {
        modalBaseProps.onRequestClose()
      }
    } finally {
      setLoading(false)
    }
  }, [controlsProps, modalBaseProps])

  return (
    <DSModal {...modalBaseProps} classNames={{container: classNames?.container}}>
      <div className={styles.content}>
        <DSText
          tag="h2"
          size="title-secondary"
          color="text-title"
          className={classnames(!!children && styles.titleWithChildren)}
        >
          {title}
        </DSText>
        {children}
      </div>
      <DSModalDialogControls
        {...controlsProps}
        onRequestClose={modalBaseProps.onRequestClose}
        onConfirm={handleConfirm}
        confirmButtonLoading={controlsProps.confirmButtonLoading ?? loading}
      />
    </DSModal>
  )
}

export default DSModalDialog
