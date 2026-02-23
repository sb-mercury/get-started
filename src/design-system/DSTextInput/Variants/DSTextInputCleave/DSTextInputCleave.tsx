import type {IDSTextInputBaseProps} from '@/design-system/DSTextInput/DSTextInputBase/DSTextInputBase'
import DSTextInputBase from '@/design-system/DSTextInput/DSTextInputBase/DSTextInputBase'
import MercuryCleave from '@/design-system/DSTextInput/MercuryCleave/MercuryCleave'
import type {CleaveOptions} from 'cleave.js/options'
import React from 'react'

export interface IDSTextInputCleaveProps extends IDSTextInputBaseProps {
  cleaveOptions: CleaveOptions
}

const DSTextInputCleave = React.forwardRef<
  HTMLInputElement,
  IDSTextInputCleaveProps
>(({cleaveOptions, ...inputBaseProps}, ref) => (
  <DSTextInputBase
    {...inputBaseProps}
    toInput={inputProps => (
      <MercuryCleave
        {...inputProps}
        options={cleaveOptions}
        type={inputBaseProps.inputType || 'text'}
        ref={ref}
      />
    )}
  />
))

DSTextInputCleave.displayName = 'DSTextInputCleave'

export default DSTextInputCleave
