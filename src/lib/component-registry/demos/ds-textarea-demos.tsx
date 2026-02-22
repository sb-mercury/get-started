import DSTextArea from '@/design-system/DSTextArea/DSTextArea'
import {useState} from 'react'

const DEMO_WIDTH = 320

export function DSTextAreaDefaultDemo() {
  return (
    <div style={{width: DEMO_WIDTH}}>
      <DSTextArea label="Description" placeholder="Enter a description..." />
    </div>
  )
}

export function DSTextAreaWithValueDemo() {
  return (
    <div style={{width: DEMO_WIDTH}}>
      <DSTextArea
        label="Description"
        value="Mercury is the god of financial gain, commerce, eloquence, messages, communication, travellers, boundaries, luck, trickery, and thieves."
      />
    </div>
  )
}

export function DSTextAreaErrorDemo() {
  return (
    <div style={{width: DEMO_WIDTH}}>
      <DSTextArea
        label="Description"
        value="Too short"
        errorMessage="Description must be at least 50 characters."
      />
    </div>
  )
}

export function DSTextAreaDisabledDemo() {
  return (
    <div style={{width: DEMO_WIDTH}}>
      <DSTextArea
        label="Description"
        placeholder="Enter a description..."
        disabled
      />
    </div>
  )
}

export function DSTextAreaHelpTextDemo() {
  return (
    <div style={{width: DEMO_WIDTH}}>
      <DSTextArea
        label="Description"
        placeholder="Enter a description..."
        helpText="Please provide a brief description (max 500 characters)."
      />
    </div>
  )
}

export function DSTextAreaProgressBarDemo() {
  const [value, setValue] = useState(
    'Mercury is the god of financial gain and commerce.',
  )
  return (
    <div style={{width: DEMO_WIDTH}}>
      <DSTextArea
        label="Short Bio"
        value={value}
        onChange={e => setValue(e.target.value)}
        progressBarProps={{enabled: true, characterLimit: 100}}
      />
    </div>
  )
}

export function DSTextAreaFillHeightDemo() {
  return (
    <div style={{width: DEMO_WIDTH, height: 200}}>
      <DSTextArea
        label="Notes"
        placeholder="This textarea fills its container height..."
        sizingOptions={{sizing: 'fill-height'}}
      />
    </div>
  )
}

export function DSTextAreaCustomRowsDemo() {
  return (
    <div style={{width: DEMO_WIDTH}}>
      <DSTextArea
        label="Detailed Notes"
        placeholder="This textarea has 5-10 rows..."
        sizingOptions={{sizing: 'row', minRows: 5, maxRows: 10}}
      />
    </div>
  )
}

export const dsTextAreaVariantComponents: Record<string, React.ComponentType> = {
  Default: DSTextAreaDefaultDemo,
  'With Value': DSTextAreaWithValueDemo,
  'Error State': DSTextAreaErrorDemo,
  Disabled: DSTextAreaDisabledDemo,
  'With Help Text': DSTextAreaHelpTextDemo,
  'Progress Bar': DSTextAreaProgressBarDemo,
  'Fill Height': DSTextAreaFillHeightDemo,
  'Custom Rows': DSTextAreaCustomRowsDemo,
}
