import {useState} from 'react'
import DSTagControlledInput from './DSTagControlledInput'
import type {TDSTagInputProps} from './types'

/**
 * `DSTagInput` is a component for entering and managing a list of
 * strings as `DSTag`s. Users can enter text into the input, which
 * is then converted into removable DSTags.
 */
const DSTagInput = (props: TDSTagInputProps) => {
  const [value, setValue] = useState('')
  return <DSTagControlledInput value={value} onChange={setValue} {...props} />
}

DSTagInput.displayName = 'DSTagInput'

export default DSTagInput
