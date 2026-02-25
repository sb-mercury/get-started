import {useToast} from '@/context/ToastContext'
import DSFullScreenModal from '@/design-system/DSFullScreenModal/DSFullScreenModal'
import DSFullScreenModalSidebar from '@/design-system/DSFullScreenModal/DSFullScreenModalSidebar'
import DSFullScreenModalSuccess from '@/design-system/DSFullScreenModal/DSFullScreenModalSuccess'
import DSTabBar from '@/design-system/DSTabBar/DSTabBar'
import {flowRegistry} from '@/features/flows/definitions'
import type {
  FlowDefinition,
  FlowPreviewState,
  FlowStep,
  FlowStepChrome,
} from '@/features/flows/types'
import {SplitPreviewFlowLayout} from '@/layouts/SplitPreviewFlowLayout'
import React, {createContext, useContext, useState} from 'react'
import {useNavigate} from 'react-router-dom'

interface FlowContextValue {
  activeFlow: FlowDefinition | null
  currentStep: FlowStep | null
  currentStepIndex: number
  payload: Record<string, unknown>
  open: (flowId: string, initialPayload?: Record<string, unknown>) => void
  close: () => void
  goNext: (output: Record<string, unknown>) => void
  goBack: () => void
  setPreviewContent: (url: string | null) => void
  togglePreview: () => void
  previewUrl: string | null
  previewState: FlowPreviewState
}

const FlowContext = createContext<FlowContextValue | undefined>(undefined)

function getStepChrome(step: FlowStep | null): FlowStepChrome {
  return step?.chrome ?? 'standard'
}

export function FlowProvider({children}: {children: React.ReactNode}) {
  const {showToast} = useToast()
  const navigate = useNavigate()
  const [activeFlow, setActiveFlow] = useState<FlowDefinition | null>(null)
  const [currentStepIndex, setCurrentStepIndex] = useState(0)
  const [payload, setPayload] = useState<Record<string, unknown>>({})
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [previewState, setPreviewState] = useState<FlowPreviewState>('dropzone-open')

  const currentStep = activeFlow?.steps[currentStepIndex] ?? null

  const close = () => {
    setActiveFlow(null)
    setCurrentStepIndex(0)
    setPayload({})
    setPreviewUrl(null)
    setPreviewState('dropzone-open')
  }

  const open = (flowId: string, initialPayload: Record<string, unknown> = {}) => {
    const nextFlow = flowRegistry.get(flowId)
    if (!nextFlow) {
      return
    }

    setActiveFlow(nextFlow)
    setCurrentStepIndex(0)
    setPayload(initialPayload)
    setPreviewUrl(null)
    setPreviewState(
      nextFlow.layout === 'split-with-preview' ? 'dropzone-open' : 'closed',
    )
  }

  const goNext = (output: Record<string, unknown>) => {
    if (!activeFlow) {
      return
    }

    const nextPayload = {...payload, ...output}
    const isLastStep = currentStepIndex >= activeFlow.steps.length - 1

    if (isLastStep) {
      activeFlow.onComplete(nextPayload, {showToast, navigate})
      if (output.action === 'restart') {
        open(activeFlow.id)
      } else {
        close()
      }
      return
    }

    setPayload(nextPayload)
    setCurrentStepIndex(currentStepIndex + 1)
  }

  const goBack = () => {
    if (!activeFlow) {
      return
    }

    if (currentStepIndex <= 0) {
      close()
      return
    }

    setCurrentStepIndex(currentStepIndex - 1)
  }

  const setPreviewContent = (url: string | null) => {
    setPreviewUrl(url)
    if (url) {
      setPreviewState('preview-open')
    }
  }

  const togglePreview = () => {
    setPreviewState(current =>
      current === 'preview-open' ? 'closed' : 'preview-open',
    )
  }

  const value: FlowContextValue = {
    activeFlow,
    currentStep,
    currentStepIndex,
    payload,
    open,
    close,
    goNext,
    goBack,
    setPreviewContent,
    togglePreview,
    previewUrl,
    previewState,
  }

  const progressSteps = activeFlow?.steps.filter(s => !s.hideFromProgress) ?? []

  const chrome = getStepChrome(currentStep)

  return (
    <FlowContext.Provider value={value}>
      {children}
      {activeFlow && currentStep ? (
        activeFlow.layout === 'split-with-preview' ? (
          <SplitPreviewFlowLayout
            steps={activeFlow.steps}
            selectedStepId={currentStep.id}
            previewUrl={previewUrl}
            previewState={previewState}
            onTogglePreview={togglePreview}
            onClose={close}
          >
            <currentStep.component
              payload={payload}
              onBack={goBack}
              onNext={goNext}
              previewPanel={{
                isOpen: previewState === 'preview-open',
                setContent: setPreviewContent,
              }}
            />
          </SplitPreviewFlowLayout>
        ) : chrome === 'none' ? (
          <DSFullScreenModal onRequestClose={close}>
            <currentStep.component
              payload={payload}
              onBack={goBack}
              onNext={goNext}
            />
          </DSFullScreenModal>
        ) : chrome === 'success' ? (
          <DSFullScreenModalSuccess onRequestClose={close}>
            <currentStep.component
              payload={payload}
              onBack={goBack}
              onNext={goNext}
            />
          </DSFullScreenModalSuccess>
        ) : (
          <DSFullScreenModal
            onRequestClose={close}
            sidebar={
              <DSFullScreenModalSidebar>
                <DSTabBar
                  orderedHumanChoices={progressSteps.reduce<Record<string, string>>(
                    (acc, step) => {
                      acc[step.id] = step.label
                      return acc
                    },
                    {},
                  )}
                  selected={currentStep.id}
                  vertical
                  sequential
                />
              </DSFullScreenModalSidebar>
            }
          >
            <currentStep.component
              payload={payload}
              onBack={goBack}
              onNext={goNext}
            />
          </DSFullScreenModal>
        )
      ) : null}
    </FlowContext.Provider>
  )
}

export function useFlow() {
  const context = useContext(FlowContext)
  if (!context) {
    throw new Error('useFlow must be used within a FlowProvider')
  }
  return context
}
