/**
 * Design System — DSInlineTextInputPercentage
 * Migrated from mercury-web/src/design-system/DSInlineTextInput/
 * Variants/DSInlineTextInputPercentage/
 *
 * Stripped: ForForm variant, OmitStrict → Omit.
 */
import type {IDSInlineTextInputBaseProps} from '@/design-system/DSInlineTextInput/DSInlineTextInputBase/DSInlineTextInputBase'
import DSInlineTextInputBase from '@/design-system/DSInlineTextInput/DSInlineTextInputBase/DSInlineTextInputBase'
import MercuryCleave from '@/design-system/DSTextInput/MercuryCleave/MercuryCleave'
import React from 'react'

export interface IDSInlineTextInputPercentageProps extends Omit<
  IDSInlineTextInputBaseProps,
  'prefix' | 'suffix'
> {
  /**
   * If `true`, the input will only accept whole numbers
   * (no decimal places).
   */
  wholeNumber?: boolean
}

/**
 * Inline text input for percentage values with
 * auto-formatting via Cleave.js. Shows a "%" suffix.
 * Constrains values between 0 and 100.
 */
const DSInlineTextInputPercentage = React.forwardRef<
  HTMLInputElement,
  IDSInlineTextInputPercentageProps
>(({wholeNumber, ...inputBaseProps}, ref) => (
  <DSInlineTextInputBase
    inputMode={wholeNumber ? 'numeric' : 'decimal'}
    suffix="%"
    {...inputBaseProps}
    toInput={inputProps => (
      <MercuryCleave
        {...inputProps}
        ref={ref}
        max={100}
        min={0}
        options={{
          numeral: true,
          numeralThousandsGroupStyle: 'none',
          stripLeadingZeroes: true,
          numeralIntegerScale: 3,
          numeralDecimalScale: wholeNumber ? 0 : undefined,
        }}
      />
    )}
  />
))

DSInlineTextInputPercentage.displayName = 'DSInlineTextInputPercentage'

export default DSInlineTextInputPercentage
