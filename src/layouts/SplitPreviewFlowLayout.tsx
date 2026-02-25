import DSButton from '@/design-system/DSButton/DSButton'
import DSTabBar from '@/design-system/DSTabBar/DSTabBar'
import {DSFlowPreviewPanel} from '@/design-system/flow'
import {faXmark} from '@fortawesome/pro-solid-svg-icons'

interface SplitPreviewFlowLayoutProps {
  steps: Array<{id: string; label: string}>
  selectedStepId: string | undefined
  previewUrl: string | null
  previewState: 'preview-open' | 'dropzone-open' | 'closed'
  onTogglePreview: () => void
  onClose: () => void
  children: React.ReactNode
}

export function SplitPreviewFlowLayout({
  steps,
  selectedStepId,
  previewUrl,
  previewState,
  onTogglePreview,
  onClose,
  children,
}: SplitPreviewFlowLayoutProps) {
  const orderedHumanChoices = steps.reduce<Record<string, string>>((acc, step) => {
    acc[step.id] = step.label
    return acc
  }, {})

  return (
    <div className="flow-overlay" role="dialog" aria-modal="true">
      <div className={`flow-layout-split ${previewState}`}>
        <div className="flow-layout-split-labels">
          <DSTabBar
            orderedHumanChoices={orderedHumanChoices}
            selected={selectedStepId}
            vertical
            sequential
          />
        </div>
        <div className="flow-layout-split-content">
          <div className="flow-layout-split-topbar" />
          {children}
        </div>
        <DSFlowPreviewPanel
          contentUrl={previewUrl}
          state={previewState}
          onToggle={onTogglePreview}
        />
      </div>
      <DSButton
        variant={{
          style: 'tertiary',
          size: 'small',
          icon: {icon: faXmark, side: 'center'},
        }}
        className="flow-layout-close-button"
        onClick={onClose}
        aria-label="Close flow"
      >
        Close flow
      </DSButton>
    </div>
  )
}
