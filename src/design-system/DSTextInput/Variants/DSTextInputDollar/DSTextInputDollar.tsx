import type {IDSTextInputBaseProps} from '@/design-system/DSTextInput/DSTextInputBase/DSTextInputBase'
import DSTextInputBase from '@/design-system/DSTextInput/DSTextInputBase/DSTextInputBase'
import MercuryCleave from '@/design-system/DSTextInput/MercuryCleave/MercuryCleave'
import React from 'react'

export interface IDSTextInputDollarProps extends Omit<
  IDSTextInputBaseProps,
  'iconProps' | 'inputType' | 'prefix'
> {
  wholeNumber?: boolean
  allowNegativeValues?: boolean
}

const DSTextInputDollar = React.forwardRef<
  HTMLInputElement,
  IDSTextInputDollarProps
>(({wholeNumber = false, allowNegativeValues = false, ...inputBaseProps}, ref) => (
  <DSTextInputBase
    inputMode={wholeNumber ? 'numeric' : 'decimal'}
    {...inputBaseProps}
    prefix="$"
    toInput={inputProps => (
      <MercuryCleave
        {...inputProps}
        ref={ref}
        options={{
          numeral: true,
          numeralThousandsGroupStyle: 'thousand',
          stripLeadingZeroes: true,
          numeralPositiveOnly: !allowNegativeValues,
          numeralDecimalScale: wholeNumber ? 0 : 2,
        }}
      />
    )}
  />
))

DSTextInputDollar.displayName = 'DSTextInputDollar'

export default DSTextInputDollar
