/**
 * Design System — DSInlineTextInput
 * Migrated from mercury-web/src/design-system/DSInlineTextInput/
 *
 * Thin wrapper around DSInlineTextInputBase that renders a
 * standard HTML `<input>`.
 *
 * Stripped: ForForm variant.
 */
import type {IDSInlineTextInputBaseProps} from '@/design-system/DSInlineTextInput/DSInlineTextInputBase/DSInlineTextInputBase'
import DSInlineTextInputBase from '@/design-system/DSInlineTextInput/DSInlineTextInputBase/DSInlineTextInputBase'
import type {TDSTextInputType} from '@/design-system/shared/types'

export interface IDSInlineTextInputProps extends IDSInlineTextInputBaseProps {
  inputType?: TDSTextInputType
}

type RefType =
  | React.Ref<HTMLInputElement>
  | ((instance: HTMLInputElement | null) => void)

/**
 * Inline text input with labels, error states, helper text,
 * prefix/suffix. For autoformatting, see the Cleave, Dollar,
 * and Percentage variants.
 */
const DSInlineTextInput = ({
  inputType,
  ...inputBaseProps
}: IDSInlineTextInputProps) => (
  <DSInlineTextInputBase
    {...inputBaseProps}
    toInput={inputProps => (
      <input
        {...inputProps}
        type={inputType || 'text'}
        ref={inputBaseProps.inputRef as RefType}
      />
    )}
  />
)

DSInlineTextInput.displayName = 'DSInlineTextInput'

export default DSInlineTextInput
