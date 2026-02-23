import type {IDSTextInputBaseProps} from '@/design-system/DSTextInput/DSTextInputBase/DSTextInputBase'
import DSTextInputBase from '@/design-system/DSTextInput/DSTextInputBase/DSTextInputBase'
import React from 'react'

export type IDSTextInputProps = IDSTextInputBaseProps

const DSTextInput = React.forwardRef<HTMLInputElement, IDSTextInputProps>(
  (props, ref) => (
    <DSTextInputBase
      {...props}
      toInput={(inputProps, inputType) => (
        <input {...inputProps} type={inputType} ref={ref} />
      )}
    />
  ),
)

DSTextInput.displayName = 'DSTextInput'

export default DSTextInput
