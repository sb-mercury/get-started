import DSCheckbox from '@/design-system/DSCheckbox/DSCheckbox'
import DSCombobox from '@/design-system/DSCombobox/DSCombobox'
import DSExpandable from '@/design-system/DSExpandable/DSExpandable'
import DSFileUpload from '@/design-system/DSFileUpload/DSFileUpload'
import type {TDSFileUploadFile} from '@/design-system/DSFileUpload/types'
import DSTagInput from '@/design-system/DSTagInput/DSTagInput'
import DSText from '@/design-system/DSText/DSText'
import DSTextArea from '@/design-system/DSTextArea/DSTextArea'
import DSTextInput from '@/design-system/DSTextInput/DSTextInput'
import {FlowPageNavigation, FlowPageWrapper} from '@/features/flows/components'
import type {FlowStepProps} from '@/features/flows/types'
import {useState} from 'react'

const DISPLAY_NAME_OPTIONS = [
  {
    value: 'mercury-demo',
    label: 'Mercury Demo, Incorporated',
  },
  {value: 'mercury-ops', label: 'Mercury Ops LLC'},
  {value: 'mercury-hq', label: 'Mercury HQ Inc.'},
]

const DEPARTMENT_OPTIONS = [
  {value: 'engineering', label: 'Engineering'},
  {value: 'marketing', label: 'Marketing'},
  {value: 'finance', label: 'Finance'},
  {value: 'operations', label: 'Operations'},
  {value: 'sales', label: 'Sales'},
  {value: 'hr', label: 'Human Resources'},
  {value: 'legal', label: 'Legal'},
]

export function Details({payload, onBack, onNext}: FlowStepProps) {
  const [displayName, setDisplayName] = useState(
    typeof payload.displayName === 'string' ? payload.displayName : 'mercury-demo',
  )
  const [memo, setMemo] = useState(
    typeof payload.memo === 'string'
      ? payload.memo
      : 'From Mercury Demo, Incorporated via mercury.com',
  )
  const [emailReceipts, setEmailReceipts] = useState<string[]>(
    Array.isArray(payload.emailReceipts)
      ? (payload.emailReceipts as string[])
      : ['jason@jason.com', 'groanjason@stanford.edu', 'somethingelse@email.com'],
  )
  const [includeAttachments, setIncludeAttachments] = useState(
    typeof payload.includeAttachments === 'boolean'
      ? payload.includeAttachments
      : false,
  )
  const [department, setDepartment] = useState(
    typeof payload.department === 'string' ? payload.department : '',
  )
  const [internalNote, setInternalNote] = useState(
    typeof payload.internalNote === 'string' ? payload.internalNote : '',
  )
  const [files, setFiles] = useState<TDSFileUploadFile[]>([])

  const handleFilesAccepted = (accepted: File[]) => {
    const newFiles: TDSFileUploadFile[] = accepted.map(file => ({
      name: file.name,
      uuid: `${file.name}-${Date.now()}`,
      fileObj: file,
      uploaded: 'currentSession' as const,
      uploadStatus: 'success' as const,
    }))
    setFiles(prev => [...prev, ...newFiles])
  }

  const handleFileRemoved = async (file: TDSFileUploadFile) => {
    setFiles(prev => prev.filter(f => f.uuid !== file.uuid))
  }

  return (
    <FlowPageWrapper title="Details">
      <div className="flow-form-stack">
        <DSCombobox
          label="Name to display on the payment"
          value={displayName}
          placeholder="Select a name"
          options={DISPLAY_NAME_OPTIONS}
          onChange={(value: string) => setDisplayName(value)}
        />

        <DSTextInput
          label="Memo (optional)"
          value={memo}
          onChange={e => setMemo(e.target.value)}
          helpText="Sent to the recipient (e.g., For Further Credit, For Benefit Of, or a custom message)."
        />

        <DSTagInput
          label="Email receipt to (optional)"
          selectedTags={emailReceipts}
          onSelectedTagsChange={setEmailReceipts}
          placeholder="Add email address"
          enableCommaSeparatedPaste
        />

        <DSCheckbox
          checked={includeAttachments}
          label={{content: 'Include attachments'}}
          onChange={() => setIncludeAttachments(!includeAttachments)}
        />

        <DSExpandable
          label="Bill details"
          labelSize="body-default"
          iconProps={{placement: 'right'}}
        >
          <DSText
            tag="p"
            size="label"
            color="text-tertiary"
            style={{
              paddingTop: 4,
              paddingBottom: 8,
            }}
          >
            Add an invoice number or due date to your payment.
          </DSText>
        </DSExpandable>

        <DSCombobox
          label="Department (optional)"
          value={department}
          placeholder="Select a department"
          options={DEPARTMENT_OPTIONS}
          onChange={(value: string) => setDepartment(value)}
          helpText="Used for transaction filtering"
        />

        <DSTextArea
          label="Internal note (optional)"
          value={internalNote}
          onChange={e => setInternalNote(e.target.value)}
          placeholder=""
          sizingOptions={{
            sizing: 'row',
            minRows: 3,
            maxRows: 5,
          }}
        />

        <DSFileUpload
          label="Attachments (optional)"
          files={files}
          onFilesAccepted={handleFilesAccepted}
          onFileRemoved={handleFileRemoved}
          multiple
          width="100%"
        />
      </div>

      <FlowPageNavigation
        onBack={onBack}
        onContinue={() =>
          onNext({
            displayName,
            memo,
            emailReceipts,
            includeAttachments,
            department,
            internalNote,
          })
        }
        continueText="Next"
      />
    </FlowPageWrapper>
  )
}
