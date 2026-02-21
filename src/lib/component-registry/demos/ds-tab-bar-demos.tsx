import DSTabBar from '@/design-system/DSTabBar/DSTabBar'
import React from 'react'

export function DSTabBarDefaultDemo() {
  const [selected, setSelected] = React.useState<string>('overview')

  return (
    <div className="flex flex-col gap-4 p-4">
      <DSTabBar
        orderedHumanChoices={{
          overview: 'Overview',
          transactions: 'Transactions',
          statements: 'Statements',
          settings: 'Settings',
        }}
        selected={selected}
        onSelect={setSelected}
      />
      <span className="text-body" style={{color: 'var(--ds-text-secondary)'}}>
        Selected: {selected}
      </span>
    </div>
  )
}

export function DSTabBarVerticalDemo() {
  const [selected, setSelected] = React.useState<string>('step1')

  return (
    <div className="flex gap-8 p-4">
      <DSTabBar
        orderedHumanChoices={{
          step1: 'Account Details',
          step2: 'Verification',
          step3: 'Funding',
          step4: 'Review',
        }}
        selected={selected}
        onSelect={setSelected}
        vertical
      />
      <span className="text-body" style={{color: 'var(--ds-text-secondary)'}}>
        Selected: {selected}
      </span>
    </div>
  )
}

export function DSTabBarSequentialDemo() {
  const [selected, setSelected] = React.useState<string>('step1')

  return (
    <div className="flex gap-8 p-4">
      <DSTabBar
        orderedHumanChoices={{
          step1: 'Step 1',
          step2: 'Step 2',
          step3: 'Step 3',
          step4: 'Step 4',
        }}
        selected={selected}
        onSelect={setSelected}
        vertical
        sequential
      />
      <span className="text-body" style={{color: 'var(--ds-text-secondary)'}}>
        Selected: {selected} (tabs after this are disabled)
      </span>
    </div>
  )
}

export function DSTabBarDisabledDemo() {
  const [selected, setSelected] = React.useState<string>('active')

  return (
    <div className="flex flex-col gap-4 p-4">
      <DSTabBar
        orderedHumanChoices={{
          active: 'Active',
          pending: 'Pending',
          archived: 'Archived',
          deleted: 'Deleted',
        }}
        selected={selected}
        onSelect={setSelected}
        disabledChoices={['archived', 'deleted']}
      />
    </div>
  )
}

export const dsTabBarVariantComponents: Record<string, React.ComponentType> = {
  Default: DSTabBarDefaultDemo,
  Vertical: DSTabBarVerticalDemo,
  Sequential: DSTabBarSequentialDemo,
  'Disabled Tabs': DSTabBarDisabledDemo,
}
