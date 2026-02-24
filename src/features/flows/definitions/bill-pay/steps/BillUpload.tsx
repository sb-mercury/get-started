import DSText from '@/design-system/DSText/DSText'
import {DSFlowFileDropzone} from '@/design-system/flow'
import {FlowPageNavigation, FlowPageWrapper} from '@/features/flows/components'
import type {FlowStepProps} from '@/features/flows/types'
import {useState} from 'react'

export function BillUpload({payload, onBack, onNext, previewPanel}: FlowStepProps) {
  const [fileName, setFileName] = useState(
    typeof payload.billFileName === 'string' ? payload.billFileName : '',
  )
  const [isProcessing, setIsProcessing] = useState(false)

  const handleFileSelected = (file: File) => {
    const previewUrl = URL.createObjectURL(file)
    previewPanel?.setContent(previewUrl)
    setFileName(file.name)
    setIsProcessing(true)

    window.setTimeout(() => {
      setIsProcessing(false)
    }, 700)
  }

  return (
    <FlowPageWrapper
      size="wide"
      title="Upload bill"
      subtitle="Add the bill you want to pay. OCR is not enabled yet."
    >
      <DSFlowFileDropzone onFileSelected={handleFileSelected} />
      {fileName ? (
        <div className="flow-upload-meta">
          <DSText tag="p" size="body-default">
            File: {fileName}
          </DSText>
          {isProcessing ? (
            <DSText tag="p" size="body-secondary" color="text-secondary">
              Processing document...
            </DSText>
          ) : null}
        </div>
      ) : null}
      <FlowPageNavigation
        onBack={onBack}
        onContinue={() => onNext({billFileName: fileName})}
        continueDisabled={!fileName || isProcessing}
      />
    </FlowPageWrapper>
  )
}
