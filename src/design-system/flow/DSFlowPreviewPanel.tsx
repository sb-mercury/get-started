import {Icon} from '@/components/ui/icon'
import DSButton from '@/design-system/DSButton/DSButton'
import DSText from '@/design-system/DSText/DSText'
import {faFile} from '@fortawesome/pro-regular-svg-icons'
import {faChevronLeft, faChevronRight} from '@fortawesome/pro-solid-svg-icons'

interface DSFlowPreviewPanelProps {
  contentUrl: string | null
  state: 'preview-open' | 'dropzone-open' | 'closed'
  onToggle: () => void
}

export function DSFlowPreviewPanel({
  contentUrl,
  state,
  onToggle,
}: DSFlowPreviewPanelProps) {
  const isOpen = state === 'preview-open'

  return (
    <aside className="flow-preview-panel">
      <button
        type="button"
        className="flow-preview-toggle"
        onClick={onToggle}
        aria-label={isOpen ? 'Collapse preview' : 'Expand preview'}
      >
        <Icon icon={isOpen ? faChevronRight : faChevronLeft} size="small" />
      </button>

      <div className="flow-preview-body">
        {contentUrl ? (
          <img
            className="flow-preview-image"
            src={contentUrl}
            alt="Uploaded file preview"
          />
        ) : (
          <div className="flow-preview-empty">
            <Icon icon={faFile} size="default" />
            <DSText tag="p" size="body-secondary" color="text-secondary">
              Upload a file to preview it here.
            </DSText>
          </div>
        )}
      </div>

      <div className="flow-preview-footer">
        <DSButton
          variant={{style: 'tertiary', size: 'small'}}
          type="button"
          onClick={onToggle}
        >
          {isOpen ? 'Collapse' : 'Expand'}
        </DSButton>
      </div>
    </aside>
  )
}
