/**
 * Design System — DSInlineTextInputDollar
 * Migrated from mercury-web/src/design-system/DSInlineTextInput/
 * Variants/DSInlineTextInputDollar/
 *
 * Stripped: ForForm variant, OmitStrict → Omit.
 */
import type {IDSInlineTextInputBaseProps} from '@/design-system/DSInlineTextInput/DSInlineTextInputBase/DSInlineTextInputBase'
import DSInlineTextInputBase from '@/design-system/DSInlineTextInput/DSInlineTextInputBase/DSInlineTextInputBase'
import MercuryCleave from '@/design-system/DSTextInput/MercuryCleave/MercuryCleave'
import React from 'react'

export interface IDSInlineTextInputDollarProps extends Omit<
  IDSInlineTextInputBaseProps,
  'prefix'
> {
  /**
   * If `true`, the input will only accept whole numbers
   * (no decimal places).
   *
   * @default false
   */
  wholeNumber?: boolean
}

/**
 * Inline text input for US dollar values with
 * auto-formatting via Cleave.js. Shows a "$" prefix.
 */
const DSInlineTextInputDollar = React.forwardRef<
  HTMLInputElement,
  IDSInlineTextInputDollarProps
>(({wholeNumber = false, ...inputBaseProps}, ref) => (
  <DSInlineTextInputBase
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
          numeralPositiveOnly: true,
          numeralDecimalScale: wholeNumber ? 0 : 2,
        }}
      />
    )}
  />
))

DSInlineTextInputDollar.displayName = 'DSInlineTextInputDollar'

export default DSInlineTextInputDollar
