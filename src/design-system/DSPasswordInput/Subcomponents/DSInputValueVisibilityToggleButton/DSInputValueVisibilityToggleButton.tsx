/**
 * Design System — DSInputValueVisibilityToggleButton
 * Migrated from mercury-web/src/design-system/DSPasswordInput/
 * Subcomponents/DSInputValueVisibilityToggleButton/
 *
 * Stripped: analyticsEvent prop on DSUnstyledButton.
 */
import {DSUnstyledButton} from '@/design-system/DSButton/Subcomponents/DSUnstyledButton'
import DSTooltip from '@/design-system/DSTooltip/DSTooltip'
import {faEye, faEyeSlash} from '@fortawesome/pro-solid-svg-icons'
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import classnames from 'classnames'
import styles from './DSInputValueVisibilityToggleButton.module.css'

export const TOOLTIP_TEXT_SHOW_FIELD = 'Show'
export const TOOLTIP_TEXT_HIDE_FIELD = 'Hide'

export interface IDSInputValueVisibilityToggleButtonProps {
  /**
   * Displayed in the tooltip: "Show/Hide ${fieldName}".
   */
  fieldName: string

  /** Disables the button and applies disabled styling. */
  disabled?: boolean

  /**
   * Hides the left border for pixel-perfect alignment
   * when the input has an error state.
   */
  hideLeftBorder?: boolean

  /** Whether the value in the associated input is visible. */
  valueVisible: boolean

  /** Callback to toggle visibility. */
  setValueVisible: (visible: boolean) => void
}

/**
 * Show/hide toggle button, primarily used by DSPasswordInput
 * via DSTextInput's `toRightOfInputBox` prop.
 */
const DSInputValueVisibilityToggleButton = ({
  fieldName,
  valueVisible,
  setValueVisible,
  disabled = false,
  hideLeftBorder = false,
}: IDSInputValueVisibilityToggleButtonProps) => {
  const tipText = valueVisible
    ? `${TOOLTIP_TEXT_HIDE_FIELD} ${fieldName}`
    : `${TOOLTIP_TEXT_SHOW_FIELD} ${fieldName}`

  return (
    <DSTooltip
      tooltipPlacement="top-end"
      isChildFocusable
      disableTooltip={disabled}
      tooltipText={tipText}
    >
      <DSUnstyledButton
        aria-label={tipText}
        className={classnames(
          styles.showHidePasswordButton,
          hideLeftBorder && styles.error,
        )}
        disabled={disabled}
        onClick={() => setValueVisible(!valueVisible)}
      >
        <FontAwesomeIcon
          icon={valueVisible ? faEyeSlash : faEye}
          size="lg"
          className={styles.showHidePasswordIcon}
        />
      </DSUnstyledButton>
    </DSTooltip>
  )
}

DSInputValueVisibilityToggleButton.displayName = 'DSInputValueVisibilityToggleButton'

export default DSInputValueVisibilityToggleButton
