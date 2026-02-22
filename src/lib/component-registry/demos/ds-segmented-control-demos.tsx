import DSSegmentedControl from '@/design-system/DSSegmentedControl/DSSegmentedControl'
import type {IDSSegmentedControlSegment} from '@/design-system/DSSegmentedControl/DSSegmentedControl'
import {useState} from 'react'

const DEMO_WIDTH = 320

function makeSegments(
  labels: string[],
  onSelect: (label: string) => void,
): IDSSegmentedControlSegment[] {
  return labels.map(label => ({
    content: label,
    onClick: () => onSelect(label),
  }))
}

export function DSSegmentedControlDefaultDemo() {
  const [selected, setSelected] = useState('Monthly')
  const segments = makeSegments(['Monthly', 'Quarterly', 'Yearly'], setSelected)
  const selectedSegment = segments.find(s => s.content === selected)!

  return (
    <div style={{width: DEMO_WIDTH}}>
      <DSSegmentedControl
        label="Billing Period"
        segments={segments}
        selectedSegment={selectedSegment}
      />
    </div>
  )
}

export function DSSegmentedControlSmallDemo() {
  const [selected, setSelected] = useState('List')
  const segments = makeSegments(['List', 'Grid'], setSelected)
  const selectedSegment = segments.find(s => s.content === selected)!

  return (
    <div style={{width: 200}}>
      <DSSegmentedControl
        label="View"
        segments={segments}
        selectedSegment={selectedSegment}
        size="small"
      />
    </div>
  )
}

export function DSSegmentedControlHiddenLabelDemo() {
  const [selected, setSelected] = useState('All')
  const segments = makeSegments(['All', 'Active', 'Closed'], setSelected)
  const selectedSegment = segments.find(s => s.content === selected)!

  return (
    <div style={{width: DEMO_WIDTH}}>
      <DSSegmentedControl
        label="Filter status"
        labelHidden
        segments={segments}
        selectedSegment={selectedSegment}
      />
    </div>
  )
}

export function DSSegmentedControlDisabledDemo() {
  const segments = makeSegments(['Option A', 'Option B'], () => {})
  return (
    <div style={{width: DEMO_WIDTH}}>
      <DSSegmentedControl
        label="Disabled Control"
        segments={segments}
        selectedSegment={segments[0]}
        disabled
      />
    </div>
  )
}

export const dsSegmentedControlVariantComponents: Record<
  string,
  React.ComponentType
> = {
  Default: DSSegmentedControlDefaultDemo,
  Small: DSSegmentedControlSmallDemo,
  'Hidden Label': DSSegmentedControlHiddenLabelDemo,
  Disabled: DSSegmentedControlDisabledDemo,
}
