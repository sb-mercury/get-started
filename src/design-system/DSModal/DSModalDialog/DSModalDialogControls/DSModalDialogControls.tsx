import DSButton from '@/design-system/DSButton/DSButton'
import type {TDSButtonVariantStyle} from '@/design-system/DSButton/DSButton'
import DSModalButtonContainer from '@/design-system/DSModal/DSModalButtonContainer/DSModalButtonContainer'
import type {ModalButtonLayoutStyle} from '@/design-system/DSModal/DSModalButtonContainer/DSModalButtonContainer'

export interface IModalDialogControlsProps {
  buttonLayoutStyle?: ModalButtonLayoutStyle
  showCancelButton?: boolean
  cancelText?: string
  onCancel?: () => void
  cancelVariantStyle?: TDSButtonVariantStyle
  showConfirmButton?: boolean
  confirmButtonDisabled?: boolean
  confirmButtonLoading?: boolean
  confirmText?: string
  confirmVariantStyle?: TDSButtonVariantStyle
  destructive?: boolean
  onRequestClose: () => void
  onConfirm?: () => void
}

const DSModalDialogControls = ({
  buttonLayoutStyle = 'right-align',
  cancelText = 'Cancel',
  cancelVariantStyle = 'secondary',
  confirmButtonLoading,
  confirmButtonDisabled,
  confirmText = 'OK',
  confirmVariantStyle,
  destructive,
  onRequestClose,
  onCancel,
  onConfirm,
  showCancelButton = true,
  showConfirmButton = true,
}: IModalDialogControlsProps) => {
  return (
    <DSModalButtonContainer layoutStyle={buttonLayoutStyle}>
      {showCancelButton && (
        <DSButton
          variant={{
            size: 'large',
            style: cancelVariantStyle,
          }}
          onClick={onCancel ?? onRequestClose}
          disabled={confirmButtonLoading}
        >
          {cancelText}
        </DSButton>
      )}
      {showConfirmButton && (
        <DSButton
          variant={{
            size: 'large',
            style: destructive ? 'destructive' : (confirmVariantStyle ?? 'primary'),
          }}
          disabled={confirmButtonDisabled}
          loading={confirmButtonLoading}
          onClick={onConfirm}
        >
          {confirmText}
        </DSButton>
      )}
    </DSModalButtonContainer>
  )
}

export default DSModalDialogControls
