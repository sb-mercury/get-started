import DSFileUpload from '@/design-system/DSFileUpload/DSFileUpload'
import type {TDSFileUploadFile} from '@/design-system/DSFileUpload/types'
import {FlowPageNavigation, FlowPageWrapper} from '@/features/flows/components'
import type {FlowStepProps} from '@/features/flows/types'
import {useCallback, useEffect, useRef, useState} from 'react'

export function BillUpload({payload, onBack, onNext, previewPanel}: FlowStepProps) {
  const [files, setFiles] = useState<TDSFileUploadFile[]>(() => {
    if (typeof payload.billFileName === 'string' && payload.billFileName) {
      return [
        {
          name: payload.billFileName,
          uuid: 'restored',
          uploaded: 'previousSession',
          url: '',
          uploadStatus: 'success',
        },
      ]
    }
    return []
  })
  const blobUrlRef = useRef<string | null>(null)

  useEffect(() => {
    return () => {
      if (blobUrlRef.current) {
        URL.revokeObjectURL(blobUrlRef.current)
      }
    }
  }, [])

  const handleFilesAccepted = useCallback(
    (accepted: File[]) => {
      const file = accepted[0]
      if (!file) {
        return
      }

      if (blobUrlRef.current) {
        URL.revokeObjectURL(blobUrlRef.current)
      }
      const previewUrl = URL.createObjectURL(file)
      blobUrlRef.current = previewUrl
      previewPanel?.setContent(previewUrl)

      const uuid = crypto.randomUUID()

      const uploadingFile: TDSFileUploadFile = {
        name: file.name,
        uuid,
        uploaded: 'currentSession',
        fileObj: file,
        uploadStatus: 'uploading',
        uploadPercent: 0,
      }
      setFiles([uploadingFile])

      window.setTimeout(() => {
        setFiles([
          {
            name: file.name,
            uuid,
            uploaded: 'currentSession',
            fileObj: file,
            uploadStatus: 'success',
          },
        ])
      }, 700)
    },
    [previewPanel],
  )

  const handleFileRemoved = useCallback(async () => {
    setFiles([])
    if (blobUrlRef.current) {
      URL.revokeObjectURL(blobUrlRef.current)
      blobUrlRef.current = null
    }
    previewPanel?.setContent(null)
  }, [previewPanel])

  const fileName = files[0]?.name ?? ''
  const isProcessing = files[0]?.uploadStatus === 'uploading'

  return (
    <FlowPageWrapper
      size="wide"
      title="Upload bill"
      subtitle="Add the bill you want to pay. OCR is not enabled yet."
    >
      <DSFileUpload
        files={files}
        accept={['.pdf', '.png', '.jpg', '.jpeg']}
        onFilesAccepted={handleFilesAccepted}
        onFileRemoved={handleFileRemoved}
        uploadText="Upload invoice"
        uploadHelpText="PDF, JPG, or PNG"
        width="100%"
      />
      <FlowPageNavigation
        onBack={onBack}
        onContinue={() => onNext({billFileName: fileName})}
        continueDisabled={!fileName || isProcessing}
      />
    </FlowPageWrapper>
  )
}
