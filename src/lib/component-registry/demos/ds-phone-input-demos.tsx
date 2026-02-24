import {DSPhoneInput} from '@/design-system/DSPhoneInput/DSPhoneInput'
import DSText from '@/design-system/DSText/DSText'
import {useState} from 'react'

function PhoneInputDemo({
  label = 'Phone number',
  initialValue = '',
  errorMessage,
  disabled,
}: {
  label?: string
  initialValue?: string
  errorMessage?: string
  disabled?: boolean
}) {
  const [value, setValue] = useState(initialValue)
  return (
    <div style={{maxWidth: 360}}>
      <DSPhoneInput
        label={label}
        value={value}
        onChange={setValue}
        errorMessage={errorMessage}
        disabled={disabled}
      />
      <DSText tag="div" size="tiny" color="text-tertiary" style={{marginTop: 4}}>
        Value: {value || '(empty)'}
      </DSText>
    </div>
  )
}

export function DSPhoneInputDefaultDemo() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <DSText size="label-demi" color="text-secondary">
          Default
        </DSText>
        <PhoneInputDemo />
      </div>

      <div className="flex flex-col gap-2">
        <DSText size="label-demi" color="text-secondary">
          With prefilled value
        </DSText>
        <PhoneInputDemo initialValue="+14155551234" />
      </div>

      <div className="flex flex-col gap-2">
        <DSText size="label-demi" color="text-secondary">
          Error state
        </DSText>
        <PhoneInputDemo
          initialValue="+1"
          errorMessage="Please enter a valid phone number"
        />
      </div>

      <div className="flex flex-col gap-2">
        <DSText size="label-demi" color="text-secondary">
          Disabled
        </DSText>
        <PhoneInputDemo initialValue="+14155551234" disabled />
      </div>
    </div>
  )
}
