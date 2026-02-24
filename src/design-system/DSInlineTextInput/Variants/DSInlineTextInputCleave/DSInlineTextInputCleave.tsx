/**
 * Design System — DSInlineTextInputCleave
 * Migrated from mercury-web/src/design-system/DSInlineTextInput/
 * Variants/DSInlineTextInputCleave/
 *
 * Stripped: ForForm variant.
 */
import type {IDSInlineTextInputBaseProps} from '@/design-system/DSInlineTextInput/DSInlineTextInputBase/DSInlineTextInputBase'
import DSInlineTextInputBase from '@/design-system/DSInlineTextInput/DSInlineTextInputBase/DSInlineTextInputBase'
import MercuryCleave from '@/design-system/DSTextInput/MercuryCleave/MercuryCleave'
import type {CleaveOptions} from 'cleave.js/options'
import React from 'react'

export interface IDSInlineTextInputCleaveProps extends IDSInlineTextInputBaseProps {
  /**
   * Cleave options provided by the Cleave.js library.
   * See https://github.com/nosir/cleave.js/blob/master/doc/options.md
   */
  cleaveOptions: CleaveOptions
}

/**
 * Inline text input with Cleave.js autoformatting.
 * Use for fancy-formatted dates and currency inputs.
 */
const DSInlineTextInputCleave = React.forwardRef<
  HTMLInputElement,
  IDSInlineTextInputCleaveProps
>(({cleaveOptions, ...inputBaseProps}, ref) => (
  <DSInlineTextInputBase
    {...inputBaseProps}
    toInput={inputProps => (
      <MercuryCleave {...inputProps} ref={ref} options={cleaveOptions} />
    )}
  />
))

DSInlineTextInputCleave.displayName = 'DSInlineTextInputCleave'

export default DSInlineTextInputCleave
