import DSFileUpload from '@/design-system/DSFileUpload/DSFileUpload'
import type {TDSFileUploadFile} from '@/design-system/DSFileUpload/types'
import {useState} from 'react'

/** Simulate an upload: immediately succeed after 1.5s */
function createFileEntry(file: File): TDSFileUploadFile {
  return {
    name: file.name,
    uuid: crypto.randomUUID(),
    uploaded: 'currentSession',
    fileObj: file,
    uploadStatus: 'success',
  }
}

export function DSFileUploadDefaultDemo() {
  const [files, setFiles] = useState<TDSFileUploadFile[]>([])

  return (
    <div className="flex flex-col gap-8 p-6" style={{maxWidth: 480}}>
      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Single File
        </span>
        <DSFileUpload
          label="Attachment"
          files={files}
          onFilesAccepted={accepted => {
            setFiles(accepted.map(createFileEntry))
          }}
          onFileRemoved={async file => {
            setFiles(prev => prev.filter(f => f.uuid !== file.uuid))
          }}
        />
      </div>

      <DSFileUploadMultiDemo />

      <DSFileUploadCompactDemo />

      <DSFileUploadStatesDemo />
    </div>
  )
}

function DSFileUploadMultiDemo() {
  const [files, setFiles] = useState<TDSFileUploadFile[]>([])

  return (
    <div className="flex flex-col gap-2">
      <span className="text-label-demi" style={{color: 'var(--ds-text-secondary)'}}>
        Multiple Files
      </span>
      <DSFileUpload
        label="Documents"
        files={files}
        multiple
        onFilesAccepted={accepted => {
          setFiles(prev => [...prev, ...accepted.map(createFileEntry)])
        }}
        onFileRemoved={async file => {
          setFiles(prev => prev.filter(f => f.uuid !== file.uuid))
        }}
      />
    </div>
  )
}

function DSFileUploadCompactDemo() {
  const [files, setFiles] = useState<TDSFileUploadFile[]>([])

  return (
    <div className="flex flex-col gap-2">
      <span className="text-label-demi" style={{color: 'var(--ds-text-secondary)'}}>
        Compact Variant
      </span>
      <DSFileUpload
        label="Receipt"
        variant="compact"
        files={files}
        onFilesAccepted={accepted => {
          setFiles(accepted.map(createFileEntry))
        }}
        onFileRemoved={async file => {
          setFiles(prev => prev.filter(f => f.uuid !== file.uuid))
        }}
      />
    </div>
  )
}

function DSFileUploadStatesDemo() {
  const uploadingFile: TDSFileUploadFile = {
    name: 'uploading-document.pdf',
    uuid: 'upload-1',
    uploaded: 'currentSession',
    fileObj: new File([], 'uploading-document.pdf'),
    uploadStatus: 'uploading',
    uploadPercent: 65,
  }

  const failedFile: TDSFileUploadFile = {
    name: 'failed-image.png',
    uuid: 'failed-1',
    uploaded: 'currentSession',
    fileObj: new File([], 'failed-image.png'),
    uploadStatus: 'failed',
    errorBadgeLabel: 'Failed',
  }

  const successFile: TDSFileUploadFile = {
    name: 'completed-report.pdf',
    uuid: 'success-1',
    uploaded: 'currentSession',
    fileObj: new File([], 'completed-report.pdf'),
    uploadStatus: 'success',
  }

  return (
    <div className="flex flex-col gap-2">
      <span className="text-label-demi" style={{color: 'var(--ds-text-secondary)'}}>
        Upload States
      </span>
      <DSFileUpload
        label="Upload States"
        hideLabel
        files={[uploadingFile, failedFile, successFile]}
        multiple
        alwaysShowDropzone
        hideDropzone
        onFileRemoved={async () => {}}
        onRetry={async () => {}}
      />
    </div>
  )
}
