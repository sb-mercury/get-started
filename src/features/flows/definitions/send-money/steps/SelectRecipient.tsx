import {Icon} from '@/components/ui/icon'
import DSAvatar from '@/design-system/DSAvatar/DSAvatar'
import DSButton from '@/design-system/DSButton/DSButton'
import DSCombobox from '@/design-system/DSCombobox/DSCombobox'
import DSFileUpload from '@/design-system/DSFileUpload/DSFileUpload'
import type {TDSFileUploadFile} from '@/design-system/DSFileUpload/types'
import {FlowPageWrapper} from '@/features/flows/components'
import type {FlowStepProps} from '@/features/flows/types'
import {useRecipients} from '@/hooks'
import {faChevronRight, faEnvelope, faPlus} from '@/icons'
import {useState} from 'react'

function createFileEntry(file: File): TDSFileUploadFile {
  return {
    name: file.name,
    uuid: crypto.randomUUID(),
    uploaded: 'currentSession',
    fileObj: file,
    uploadStatus: 'success',
  }
}

export function SelectRecipient({payload, onNext}: FlowStepProps) {
  const {recipients, isLoading} = useRecipients()
  const [files, setFiles] = useState<TDSFileUploadFile[]>([])

  const recentRecipients = recipients.slice(0, 3)

  const handleFilesAccepted = (accepted: File[]) => {
    setFiles(accepted.map(createFileEntry))
  }

  const handleFileRemoved = async (file: TDSFileUploadFile) => {
    setFiles(prev => prev.filter(f => f.uuid !== file.uuid))
  }

  const handleSelect = (recipientId: string) => {
    const selected = recipients.find(r => r.id === recipientId)
    if (!selected) {
      return
    }
    onNext({
      recipientId: selected.id,
      recipientName: selected.name,
      billFileName: files[0]?.name,
    })
  }

  return (
    <FlowPageWrapper title="How would you like to start?" size="entry">
      <div className="flow-start-sections">
        <div className="flow-start-section">
          <div className="flow-start-section-header">
            <h3 className="text-title-minor">Upload a bill</h3>
            <p className="text-tiny" style={{color: 'var(--ds-text-tertiary)'}}>
              Use this to automatically pre-fill your recipient's payment details.
            </p>
          </div>
          <DSFileUpload
            hideLabel
            uploadText="Drag and drop here or click to upload"
            uploadHelpText="Upload images, PDFs, or spreadsheets"
            files={files}
            onFilesAccepted={handleFilesAccepted}
            onFileRemoved={handleFileRemoved}
            accept=".pdf,.png,.jpg,.jpeg,.xlsx,.xls,.csv"
            width="100%"
          />
        </div>

        <div className="flow-start-divider">
          <span className="flow-start-divider-text">OR</span>
        </div>

        <div className="flow-start-section">
          <div className="flow-start-section-header">
            <h3 className="text-title-minor">Select a recipient</h3>
          </div>
          <div className="flow-start-recipient-inputs">
            <DSCombobox
              label="Search"
              value={
                typeof payload.recipientId === 'string' ? payload.recipientId : ''
              }
              placeholder={isLoading ? 'Loading recipients...' : 'Search recipients'}
              options={recipients.map(r => ({
                value: r.id,
                label: r.name,
              }))}
              onChange={handleSelect}
            />
            <div className="flow-start-recipient-actions">
              <DSButton
                variant={{
                  style: 'secondary',
                  size: 'small',
                  icon: {icon: faPlus, side: 'left'},
                }}
              >
                Create Recipient
              </DSButton>
              <DSButton
                variant={{
                  style: 'secondary',
                  size: 'small',
                  icon: {icon: faEnvelope, side: 'left'},
                }}
              >
                Invite Recipient
              </DSButton>
            </div>

            {recentRecipients.length > 0 && (
              <div className="flow-recent-recipients">
                <div className="flow-recent-recipients-title text-tiny">
                  Recently paid
                </div>
                {recentRecipients.map(recipient => (
                  <button
                    key={recipient.id}
                    type="button"
                    className="flow-recipient-row"
                    onClick={() => handleSelect(recipient.id)}
                  >
                    <div className="flow-recipient-row-left">
                      <DSAvatar size="large" name={recipient.name} />
                      <div className="flow-recipient-row-info">
                        <span
                          className="text-body"
                          style={{
                            color: 'var(--ds-text-default)',
                          }}
                        >
                          {recipient.name}
                        </span>
                        <span
                          className="text-label"
                          style={{
                            color: 'var(--ds-text-secondary)',
                          }}
                        >
                          Last paid {recipient.lastPaid ?? 'N/A'}
                        </span>
                      </div>
                    </div>
                    <Icon
                      icon={faChevronRight}
                      size="default"
                      style={{
                        color: 'var(--ds-icon-default)',
                      }}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </FlowPageWrapper>
  )
}
