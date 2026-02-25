import DSBadge from '@/design-system/DSBadge/DSBadge'
import DSText from '@/design-system/DSText/DSText'
import DSTooltip from '@/design-system/DSTooltip/DSTooltip'
import type {TDSTextColorName} from '@/design-system/tokens/colors/semantic'
import {colorNameToVar} from '@/design-system/tokens/colors/utils'
import {faFile} from '@fortawesome/pro-regular-svg-icons'
import {
  faCircleCheck,
  faSpinner,
  faTrashCan,
  faXmark,
} from '@fortawesome/pro-solid-svg-icons'
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import classnames from 'classnames'
import React from 'react'
import type {TAttachmentListPosition, TDSFileUploadFile} from '../../types'
import styles from '../../DSFileUpload.module.css'

export interface IDSFileUploadAttachmentProps {
  file: TDSFileUploadFile
  listPosition?: TAttachmentListPosition
  onFileHoveredOrFocused?: (file: TDSFileUploadFile) => void
  onFileRemoved?: (file: TDSFileUploadFile) => Promise<void>
  onFileRetryUpload?: (file: TDSFileUploadFile) => Promise<void>
  isSingleAttachmentUi?: boolean
  viewOnly?: boolean
  showRemoveConfirmationDialog?: boolean
  onClick?: (event: React.MouseEvent<HTMLDivElement>) => void
  downloadIcon?: React.ReactNode
  classNames?: {
    fileUploadAttachment?: string
  }
  successIconStyle?: 'default' | 'muted'
}

const DSFileUploadAttachment = ({
  file,
  listPosition = 'only',
  onFileHoveredOrFocused,
  onFileRemoved,
  onFileRetryUpload,
  isSingleAttachmentUi = false,
  viewOnly = false,
  onClick,
  classNames: classNamesProp,
  successIconStyle = 'default',
}: IDSFileUploadAttachmentProps) => {
  const isCurrentSessionFile = file.uploaded === 'currentSession'
  const isSuccessful = file.uploadStatus === 'success'
  const isFailed = file.uploadStatus === 'failed'
  const isUploading = file.uploadStatus === 'uploading'
  const isNotUploadingOrFailed = !isUploading && !isFailed
  const showSuccessOrRemove = !isUploading && !viewOnly
  const textColor: TDSTextColorName = isFailed
    ? 'text-error'
    : isUploading
      ? 'text-tertiary'
      : 'text-emphasized'

  const openFile = () => {
    if (isUploading || isFailed) {
      return
    }
    if (file.uploaded === 'previousSession' && file.url) {
      window.open(file.url, '_blank')
    } else if (file.uploaded === 'currentSession') {
      const url = URL.createObjectURL(file.fileObj)
      window.open(url, '_blank')
    }
  }

  const handleRemove = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation()
    await onFileRemoved?.(file)
  }

  const handleRetry = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation()
    await onFileRetryUpload?.(file)
  }

  const handleMouseOver = () => {
    onFileHoveredOrFocused?.(file)
  }

  return (
    <div
      className={classnames(
        isSingleAttachmentUi && styles.singleAttachmentContainer,
      )}
    >
      <div
        className={classnames(
          styles.fileUploadAttachment,
          styles[listPosition],
          isSingleAttachmentUi && styles.singleAttachment,
          isSingleAttachmentUi &&
            showSuccessOrRemove &&
            styles.singleWithEndAdornment,
          classNamesProp?.fileUploadAttachment,
        )}
        onClick={onClick ?? openFile}
        onFocus={handleMouseOver}
        onMouseOver={handleMouseOver}
        tabIndex={0}
        role="button"
      >
        {isUploading && (
          <div className={styles.attachmentLeftSlot}>
            <FontAwesomeIcon icon={faSpinner} className={styles.spinnerIcon} />
          </div>
        )}

        {isFailed && (
          <div className={styles.attachmentLeftSlot}>
            <FontAwesomeIcon
              icon={faXmark}
              className={styles.errorIcon}
              color={colorNameToVar('icon-error')}
            />
          </div>
        )}

        {isNotUploadingOrFailed && (
          <div className={styles.attachmentLeftSlot}>
            <FontAwesomeIcon icon={faFile} className={styles.fileIcon} />
          </div>
        )}

        <DSText
          size="body-default"
          color={textColor}
          className={styles.fileName}
          title={file.name}
          ellipsis
        >
          {file.name}
        </DSText>

        <div
          className={classnames(styles.attachmentRightSlot, styles.includeMinWidth)}
        >
          {isUploading && (
            <DSText size="label" color="text-secondary">
              {file.uploadPercent}%
            </DSText>
          )}

          {isFailed && (
            <>
              <DSBadge
                badgeType="error"
                className={classnames(
                  onFileRetryUpload !== undefined && styles.hideOnHover,
                )}
                label={file.errorBadgeLabel ?? 'Failed'}
              />
              {onFileRetryUpload !== undefined && (
                <button
                  className={classnames(styles.retryButton, styles.showOnHover)}
                  onClick={handleRetry}
                  type="button"
                >
                  <DSText color="text-secondary" size="label">
                    Retry
                  </DSText>
                </button>
              )}
            </>
          )}

          {isSuccessful && isCurrentSessionFile && !isSingleAttachmentUi && (
            <FontAwesomeIcon
              className={classnames(
                successIconStyle === 'muted'
                  ? styles.successIconMuted
                  : styles.successIcon,
                showSuccessOrRemove && styles.hideOnHover,
              )}
              icon={faCircleCheck}
            />
          )}
          {showSuccessOrRemove && !isSingleAttachmentUi && (
            <button
              className={classnames(styles.removeButton, styles.showOnHover)}
              onClick={handleRemove}
              type="button"
            >
              <FontAwesomeIcon icon={faXmark} className={styles.removeIcon} />
            </button>
          )}
        </div>
      </div>

      {showSuccessOrRemove && isSingleAttachmentUi && (
        <DSTooltip tooltipText="Delete file">
          <button
            className={classnames(
              styles.endAdornmentRemoveButton,
              styles[listPosition],
            )}
            onClick={handleRemove}
            type="button"
          >
            <FontAwesomeIcon icon={faTrashCan} className={styles.removeIcon} />
          </button>
        </DSTooltip>
      )}
    </div>
  )
}

DSFileUploadAttachment.displayName = 'DSFileUploadAttachment'

export default DSFileUploadAttachment
