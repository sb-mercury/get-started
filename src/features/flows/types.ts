import type {ShowToastOptions} from '@/context/ToastContext'
import type React from 'react'

export type FlowLayout = 'standard' | 'split-with-preview'

export type FlowPreviewState = 'preview-open' | 'dropzone-open' | 'closed'

export type FlowStepChrome = 'none' | 'standard' | 'success'

export interface FlowPreviewPanelApi {
  isOpen: boolean
  setContent: (url: string | null) => void
}

export interface FlowStepProps {
  payload: Record<string, unknown>
  onNext: (output: Record<string, unknown>) => void
  onBack: () => void
  previewPanel?: FlowPreviewPanelApi
}

export interface FlowStep {
  id: string
  label: string
  component: React.ComponentType<FlowStepProps>
  hideFromProgress?: boolean
  chrome?: FlowStepChrome
}

export interface FlowCompleteHelpers {
  showToast: (options: ShowToastOptions) => void
  navigate: (path: string) => void
}

export interface FlowDefinition {
  id: string
  title: string
  layout: FlowLayout
  steps: FlowStep[]
  onComplete: (
    payload: Record<string, unknown>,
    helpers: FlowCompleteHelpers,
  ) => void
}
