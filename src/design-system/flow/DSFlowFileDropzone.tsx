import DSButton from '@/design-system/DSButton/DSButton'
import DSText from '@/design-system/DSText/DSText'
import {faFile} from '@/icons'
import React from 'react'

interface DSFlowFileDropzoneProps {
  title?: string
  helpText?: string
  onFileSelected: (file: File) => void
}

export function DSFlowFileDropzone({
  title = 'Upload invoice',
  helpText = 'PDF, JPG, or PNG',
  onFileSelected,
}: DSFlowFileDropzoneProps) {
  const inputRef = React.useRef<HTMLInputElement | null>(null)

  const onChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const nextFile = event.target.files?.[0]
    if (!nextFile) {
      return
    }

    onFileSelected(nextFile)
  }

  return (
    <div className="flow-dropzone">
      <DSText tag="h3" size="title-secondary">
        {title}
      </DSText>
      <DSText tag="p" size="body-secondary" color="text-secondary">
        {helpText}
      </DSText>
      <div className="flow-dropzone-actions">
        <DSButton
          variant={{
            style: 'secondary',
            size: 'large',
            icon: {icon: faFile, side: 'left'},
          }}
          type="button"
          onClick={() => inputRef.current?.click()}
        >
          Choose File
        </DSButton>
        <DSText tag="span" size="body-secondary" color="text-secondary">
          or drag and drop
        </DSText>
      </div>
      <input
        ref={inputRef}
        className="flow-file-input"
        type="file"
        accept=".pdf,.png,.jpg,.jpeg"
        onChange={onChange}
      />
    </div>
  )
}
