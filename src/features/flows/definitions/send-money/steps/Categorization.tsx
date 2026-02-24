import DSCombobox from '@/design-system/DSCombobox/DSCombobox'
import DSSegmentedControl from '@/design-system/DSSegmentedControl/DSSegmentedControl'
import type {IDSSegmentedControlSegment} from '@/design-system/DSSegmentedControl/DSSegmentedControl'
import {FlowPageNavigation, FlowPageWrapper} from '@/features/flows/components'
import type {FlowStepProps} from '@/features/flows/types'
import {useState} from 'react'

const GL_CODE_OPTIONS = [
  {value: '4000', label: '4000 — Revenue'},
  {value: '5000', label: '5000 — Cost of Goods Sold'},
  {value: '6000', label: '6000 — Operating Expenses'},
  {value: '6100', label: '6100 — Salaries & Wages'},
  {value: '6200', label: '6200 — Rent Expense'},
  {value: '6300', label: '6300 — Utilities'},
  {value: '6400', label: '6400 — Office Supplies'},
  {value: '7000', label: '7000 — Professional Services'},
  {value: '7100', label: '7100 — Legal Fees'},
  {value: '7200', label: '7200 — Accounting Fees'},
]

type GlMode = 'single' | 'multiple'

export function Categorization({payload, onBack, onNext}: FlowStepProps) {
  const [glMode, setGlMode] = useState<GlMode>(
    typeof payload.glMode === 'string' ? (payload.glMode as GlMode) : 'single',
  )
  const [glCode, setGlCode] = useState(
    typeof payload.glCode === 'string' ? payload.glCode : '',
  )

  const singleSegment: IDSSegmentedControlSegment = {
    content: 'Single GL Code',
    onClick: () => setGlMode('single'),
  }
  const multipleSegment: IDSSegmentedControlSegment = {
    content: 'Multiple GL Codes',
    onClick: () => setGlMode('multiple'),
  }
  const segments = [singleSegment, multipleSegment]
  const selectedSegment = glMode === 'single' ? singleSegment : multipleSegment

  return (
    <FlowPageWrapper title="Categorization">
      <div className="flow-form-stack">
        <DSSegmentedControl
          label="GL Code mode"
          labelHidden
          segments={segments}
          selectedSegment={selectedSegment}
        />

        <DSCombobox
          label="GL Code"
          value={glCode}
          placeholder="Select a GL Code"
          options={GL_CODE_OPTIONS}
          onChange={(value: string) => setGlCode(value)}
        />
      </div>

      <FlowPageNavigation
        onBack={onBack}
        onContinue={() => onNext({glMode, glCode})}
        continueText="Next"
      />
    </FlowPageWrapper>
  )
}
