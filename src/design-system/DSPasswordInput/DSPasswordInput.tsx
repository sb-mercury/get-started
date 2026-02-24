/**
 * Design System — DSPasswordInput
 * Migrated from mercury-web/src/design-system/DSPasswordInput/
 *
 * An input for entering passwords with a show/hide toggle.
 *
 * Stripped: ForForm variant, session-replay classes.
 */
import type {IDSTextInputProps} from '@/design-system/DSTextInput/DSTextInput'
import DSTextInput from '@/design-system/DSTextInput/DSTextInput'
import classnames from 'classnames'
import {useState} from 'react'
import DSInputValueVisibilityToggleButton from './Subcomponents/DSInputValueVisibilityToggleButton/DSInputValueVisibilityToggleButton'
import styles from './DSPasswordInput.module.css'

export interface IDSPasswordInputProps extends Omit<
  IDSTextInputProps,
  'autoComplete'
> {
  fieldName?: string
  /**
   * Specifies what permission the user agent has to provide
   * automated assistance in filling out the password field.
   * - Use "current-password" for login/authentication
   * - Use "new-password" for signup/password creation
   * - Use undefined to disable autocomplete suggestions
   */
  autoComplete: 'current-password' | 'new-password' | undefined
}

/**
 * Password input with show/hide toggle button.
 */
const DSPasswordInput = ({fieldName, ...inputBaseProps}: IDSPasswordInputProps) => {
  const [passwordVisible, setPasswordVisible] = useState<boolean>(false)
  const inputType = passwordVisible ? 'text' : 'password'

  return (
    <DSTextInput
      {...inputBaseProps}
      classNames={{
        wrapper: classnames(styles.inputWrapper, inputBaseProps.classNames?.wrapper),
        inputBox: classnames(
          styles.inputBoxPassword,
          inputBaseProps.errorMessage ? styles.error : undefined,
        ),
        helpText: inputBaseProps.classNames?.helpText,
      }}
      inputType={inputType}
      noWrapperMargin
      toRightOfInputBox={
        <DSInputValueVisibilityToggleButton
          fieldName={fieldName || 'password'}
          valueVisible={passwordVisible}
          setValueVisible={setPasswordVisible}
          disabled={inputBaseProps.disabled}
          hideLeftBorder={!!inputBaseProps.errorMessage}
        />
      }
    />
  )
}

DSPasswordInput.displayName = 'DSPasswordInput'

export default DSPasswordInput
