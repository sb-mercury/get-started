import DSToggleSwitch from '@/design-system/DSToggleSwitch/DSToggleSwitch'
import React from 'react'

function ToggleSwitchExample({
  label,
  defaultChecked = false,
  ...props
}: {
  label: string
  defaultChecked?: boolean
  disabled?: boolean
  hideLabel?: boolean
  labelPosition?: 'left' | 'right'
}) {
  const [checked, setChecked] = React.useState(defaultChecked)
  return (
    <DSToggleSwitch
      label={label}
      checked={checked}
      onChange={() => setChecked(!checked)}
      {...props}
    />
  )
}

export function DSToggleSwitchDefaultDemo() {
  return (
    <div className="flex flex-col gap-6 p-4">
      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Unchecked
        </span>
        <ToggleSwitchExample label="Enable notifications" />
      </div>

      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Checked
        </span>
        <ToggleSwitchExample label="Dark mode" defaultChecked />
      </div>

      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Disabled (off)
        </span>
        <DSToggleSwitch label="Locked setting" checked={false} disabled />
      </div>

      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Disabled (on)
        </span>
        <DSToggleSwitch label="Always enabled" checked disabled />
      </div>

      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Hidden Label
        </span>
        <ToggleSwitchExample label="Screen reader only" hideLabel />
      </div>

      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Label on Left
        </span>
        <ToggleSwitchExample label="Auto-save" labelPosition="left" />
      </div>
    </div>
  )
}
