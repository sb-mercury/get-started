import DSMercuryLogo from '@/design-system/DSMercuryLogo/DSMercuryLogo'
import DSTabBar from '@/design-system/DSTabBar/DSTabBar'

interface FlowSidebarProps {
  steps: Array<{id: string; label: string}>
  selectedStepId: string | undefined
}

const ORG_NAME = 'MTS LLC'

export function FlowSidebar({steps, selectedStepId}: FlowSidebarProps) {
  const orderedHumanChoices = steps.reduce<Record<string, string>>((acc, step) => {
    acc[step.id] = step.label
    return acc
  }, {})

  return (
    <div className="flow-sidebar">
      <div className="flow-sidebar-logo-row">
        <DSMercuryLogo variant="icon" className="flow-sidebar-logo" />
        <div className="flow-sidebar-logo-divider" />
        <span className="text-body-demi flow-sidebar-org-name">{ORG_NAME}</span>
      </div>
      <div className="flow-sidebar-progress">
        <DSTabBar
          orderedHumanChoices={orderedHumanChoices}
          selected={selectedStepId}
          vertical
          sequential
        />
      </div>
    </div>
  )
}
