import DSButton from '@/design-system/DSButton/DSButton'
import DSText from '@/design-system/DSText/DSText'
import DSInputLabel from '@/design-system/shared/DSInputLabel/DSInputLabel'
import {colorNameToVar} from '@/design-system/tokens/colors/utils'
import {faFileUpload as faFileUploadLight} from '@fortawesome/pro-light-svg-icons'
import {faArrowUpFromLine} from '@fortawesome/pro-regular-svg-icons'
import {faTriangleExclamation} from '@fortawesome/pro-solid-svg-icons'
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import classnames from 'classnames'
import React, {useCallback, useId, useRef, useState} from 'react'
import DSFileUploadAttachment from './Subcomponents/DSFileUploadAttachment/DSFileUploadAttachment'
import type {TAttachmentListPosition, TDSFileUploadFile} from './types'
import styles from './DSFileUpload.module.css'

export interface IDSFileUploadProps<
  T extends TDSFileUploadFile = TDSFileUploadFile,
> {
  /** Controlled array of files. */
  files: T[]
  /** Accepted MIME types (e.g. 'image/png') or 'any'. */
  accept?: string | string[] | 'any'
  /** Called when user adds files. */
  onFilesAccepted?: (files: File[]) => void
  /** Called when user removes a file. */
  onFileRemoved?: (file: T) => Promise<void>
  /** Called when user retries a failed upload. */
  onRetry?: (file: T) => Promise<void>
  /** @default 'default' */
  variant?: 'default' | 'compact'
  /** @default false */
  viewOnly?: boolean
  /** @default false */
  multiple?: boolean
  label?: string
  /** @default false */
  hideLabel?: boolean
  helpText?: React.ReactNode
  uploadText?: string
  uploadHelpText?: React.ReactNode
  hasErrors?: boolean
  /** @default '400px' */
  width?: React.CSSProperties['width']
  dropzoneHeight?: React.CSSProperties['height']
  hideDropzone?: boolean
  alwaysShowDropzone?: boolean
  successIconStyle?: 'default' | 'muted'
  classNames?: {
    wrapper?: string
    filePreview?: string
    fileUploadAttachment?: string
    dropzone?: string
  }
  /** Custom compact button props. */
  buttonTriggerProps?: {
    children?: React.ReactNode
    loading?: boolean
  }
}

const DSFileUpload = <T extends TDSFileUploadFile = TDSFileUploadFile>({
  files,
  accept = 'any',
  onFilesAccepted,
  onFileRemoved: propsOnFileRemoved,
  onRetry,
  variant = 'default',
  viewOnly = false,
  multiple = false,
  label,
  hideLabel = false,
  helpText,
  uploadText,
  uploadHelpText,
  hasErrors,
  width = '400px',
  dropzoneHeight,
  hideDropzone,
  alwaysShowDropzone = false,
  successIconStyle = 'default',
  classNames,
  buttonTriggerProps,
}: IDSFileUploadProps<T>) => {
  const [isDragOver, setIsDragOver] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const uniqueId = useId()

  const isDefault = variant === 'default'
  const isCompact = variant === 'compact'
  const hasFiles = files.length > 0
  const isMultiFile = multiple
  const disableUpload = viewOnly || (!alwaysShowDropzone && !isMultiFile && hasFiles)

  const noDropzone = (isCompact && viewOnly) || hideDropzone
  const showUpload =
    alwaysShowDropzone || (!noDropzone && (isMultiFile || !hasFiles))

  const acceptString =
    accept === 'any' ? undefined : Array.isArray(accept) ? accept.join(',') : accept

  const handleFiles = useCallback(
    (fileList: FileList) => {
      const accepted = Array.from(fileList)
      if (accepted.length > 0 && onFilesAccepted) {
        onFilesAccepted(isMultiFile ? accepted : accepted.slice(0, 1))
      }
    },
    [isMultiFile, onFilesAccepted],
  )

  const onDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragOver(false)
    if (!disableUpload && e.dataTransfer.files.length > 0) {
      handleFiles(e.dataTransfer.files)
    }
  }

  const onDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    if (!disableUpload) {
      setIsDragOver(true)
    }
  }

  const onDragLeave = () => setIsDragOver(false)

  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      handleFiles(e.target.files)
    }
    // Reset input so the same file can be re-selected
    e.target.value = ''
  }

  const openFilePicker = () => {
    if (!disableUpload) {
      inputRef.current?.click()
    }
  }

  const onFileRemoved = async (file: TDSFileUploadFile) => {
    await propsOnFileRemoved?.(file as T)
  }

  const isSingleAttachmentUi = files.length === 1 && !viewOnly

  const attachmentsList =
    files.length > 0 ? (
      <div
        className={classnames(styles.attachmentsList, hasErrors && styles.hasErrors)}
      >
        {files.map((file, index) => {
          let listPosition: TAttachmentListPosition = 'middle'
          if (index === 0 && (!isDefault || hideDropzone)) {
            listPosition = 'first'
          }
          if (index === files.length - 1) {
            listPosition = 'last'
          }
          if (
            index === 0 &&
            files.length === 1 &&
            (!isDefault || !isMultiFile) &&
            !alwaysShowDropzone
          ) {
            listPosition = 'only'
          }

          return (
            <DSFileUploadAttachment
              key={file.uuid}
              file={file as TDSFileUploadFile}
              listPosition={listPosition}
              onFileRemoved={onFileRemoved}
              onFileRetryUpload={onRetry ? f => onRetry(f as T) : undefined}
              viewOnly={viewOnly}
              isSingleAttachmentUi={isSingleAttachmentUi}
              successIconStyle={successIconStyle}
              classNames={{
                fileUploadAttachment: classNames?.fileUploadAttachment,
              }}
            />
          )
        })}
      </div>
    ) : null

  const uploadHelpTextCopy =
    uploadHelpText ??
    (accept === 'any'
      ? `You may upload ${multiple ? 'one or more files of any type' : 'one file of any type'}`
      : undefined)

  return (
    <div
      style={{width}}
      className={classnames(styles.outerWrapper, classNames?.wrapper)}
    >
      {label && (
        <DSInputLabel
          htmlFor={uniqueId}
          label={label}
          error={hasErrors}
          className={classnames(hideLabel && styles.hiddenLabel)}
        />
      )}

      {/* Hidden file input */}
      <input
        ref={inputRef}
        id={uniqueId}
        type="file"
        accept={acceptString}
        multiple={isMultiFile}
        onChange={onInputChange}
        style={{display: 'none'}}
        disabled={disableUpload}
      />

      {hasFiles && isCompact && attachmentsList}

      {showUpload && isDefault && (
        <div
          className={classnames(
            styles.dropzoneDefault,
            isDragOver && styles.dropzoneStyleActive,
            hasErrors && styles.hasErrors,
            hasFiles && styles.hasFiles,
            disableUpload && styles.disabled,
            classNames?.dropzone,
          )}
          style={{height: dropzoneHeight}}
          onDrop={onDrop}
          onDragOver={onDragOver}
          onDragLeave={onDragLeave}
          onClick={openFilePicker}
          onKeyDown={e => {
            if ((e.key === 'Enter' || e.key === ' ') && !disableUpload) {
              e.preventDefault()
              openFilePicker()
            }
          }}
          role="button"
          tabIndex={0}
        >
          <div className={styles.uploadPrompt}>
            <FontAwesomeIcon
              icon={faFileUploadLight}
              className={styles.uploadIcon}
            />
            <div className={styles.uploadHelpText}>
              <DSText tag="div" size="body-default">
                {uploadText ?? 'Drag and drop here or click to upload'}
              </DSText>
              {uploadHelpTextCopy && (
                <DSText tag="div" size="tiny" color="text-tertiary">
                  {uploadHelpTextCopy}
                </DSText>
              )}
            </div>
          </div>
        </div>
      )}

      {showUpload && isCompact && (
        <div
          className={classnames(
            styles.dropzoneCompact,
            hasFiles && styles.hasFiles,
            classNames?.dropzone,
          )}
          onClick={openFilePicker}
        >
          {buttonTriggerProps ? (
            <DSButton
              variant={{style: 'secondary', size: 'small'}}
              loading={buttonTriggerProps.loading}
              disabled={disableUpload}
            >
              {buttonTriggerProps.children}
            </DSButton>
          ) : (
            <button
              className={styles.uploadButton}
              type="button"
              disabled={disableUpload}
            >
              <DSText size="label">Upload attachment</DSText>
              <FontAwesomeIcon
                icon={faArrowUpFromLine}
                className={styles.uploadIcon}
              />
            </button>
          )}
        </div>
      )}

      {!isCompact && attachmentsList}

      {helpText && (
        <div className={styles.helpText}>
          {hasErrors && (
            <FontAwesomeIcon
              icon={faTriangleExclamation}
              className={styles.helpErrorIcon}
              color={colorNameToVar('icon-error')}
            />
          )}
          <DSText
            tag="p"
            size="tiny"
            color={hasErrors ? 'text-error' : 'text-tertiary'}
          >
            {helpText}
          </DSText>
        </div>
      )}
    </div>
  )
}

DSFileUpload.displayName = 'DSFileUpload'

export default DSFileUpload
