import DSAddressInput from '@/design-system/DSAddressInput/DSAddressInput'
import type {TAddressCanBeBlank} from '@/design-system/DSAddressInput/types'
import DSText from '@/design-system/DSText/DSText'
import {useState} from 'react'

export function DSAddressInputDefaultDemo() {
  const [inputText, setInputText] = useState('')
  const [selectedAddress, setSelectedAddress] = useState<TAddressCanBeBlank | null>(
    null,
  )

  return (
    <div className="flex flex-col gap-6 p-6" style={{maxWidth: 480}}>
      <div className="flex flex-col gap-2">
        <DSText size="label-demi" color="text-secondary">
          Default
        </DSText>
        <DSAddressInput
          label="Street address"
          placeholder="Search for an address..."
          inputText={inputText}
          onInputTextChange={setInputText}
          onSelectAddress={address => setSelectedAddress(address)}
        />
      </div>

      {selectedAddress && (
        <div
          className="flex flex-col gap-1 p-3 rounded-md"
          style={{
            backgroundColor: 'var(--ds-background-secondary)',
          }}
        >
          <DSText size="label-demi">Selected Address</DSText>
          <DSText size="body-secondary" color="text-secondary">
            {selectedAddress.address1}
          </DSText>
          {selectedAddress.address2 && (
            <DSText size="body-secondary" color="text-secondary">
              {selectedAddress.address2}
            </DSText>
          )}
          <DSText size="body-secondary" color="text-secondary">
            {selectedAddress.city}
            {selectedAddress.state ? `, ${selectedAddress.state}` : ''}{' '}
            {selectedAddress.postalCode}
          </DSText>
          <DSText size="body-secondary" color="text-secondary">
            {selectedAddress.country}
          </DSText>
        </div>
      )}
    </div>
  )
}

export function DSAddressInputStatesDemo() {
  const [input1, setInput1] = useState('')
  const [input2, setInput2] = useState('')
  const [input3, setInput3] = useState('')

  return (
    <div className="flex flex-col gap-8 p-6" style={{maxWidth: 480}}>
      <div className="flex flex-col gap-2">
        <DSText size="label-demi" color="text-secondary">
          With Help Text
        </DSText>
        <DSAddressInput
          label="Business address"
          placeholder="Start typing..."
          helpText="Enter the primary business address"
          inputText={input1}
          onInputTextChange={setInput1}
          onSelectAddress={() => {}}
        />
      </div>

      <div className="flex flex-col gap-2">
        <DSText size="label-demi" color="text-secondary">
          Error State
        </DSText>
        <DSAddressInput
          label="Mailing address"
          placeholder="Start typing..."
          errorMessage="Address is required"
          inputText={input2}
          onInputTextChange={setInput2}
          onSelectAddress={() => {}}
        />
      </div>

      <div className="flex flex-col gap-2">
        <DSText size="label-demi" color="text-secondary">
          Disabled
        </DSText>
        <DSAddressInput
          label="Shipping address"
          placeholder="Not available"
          disabled
          inputText={input3}
          onInputTextChange={setInput3}
          onSelectAddress={() => {}}
        />
      </div>
    </div>
  )
}

export function DSAddressInputPrefilledDemo() {
  const [inputText, setInputText] = useState('123 Main Street')
  const [selectedAddress, setSelectedAddress] = useState<TAddressCanBeBlank | null>(
    null,
  )

  return (
    <div className="flex flex-col gap-4 p-6" style={{maxWidth: 480}}>
      <DSAddressInput
        label="Address"
        inputText={inputText}
        onInputTextChange={setInputText}
        onSelectAddress={address => setSelectedAddress(address)}
      />
      <DSText size="tiny" color="text-tertiary">
        {selectedAddress
          ? `Selected: ${selectedAddress.address1}, ${selectedAddress.city}`
          : 'Type "123" to see suggestions'}
      </DSText>
    </div>
  )
}

export const dsAddressInputVariantComponents: Record<string, React.ComponentType> = {
  Default: DSAddressInputDefaultDemo,
  States: DSAddressInputStatesDemo,
  Prefilled: DSAddressInputPrefilledDemo,
}
