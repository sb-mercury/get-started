/**
 * Design System — DSEditableText
 * Migrated from mercury-web/src/design-system/DSEditableText/
 *
 * Stripped: generateUniqueId → useId(), safely() → direct call,
 * isPresent → inline check, removeNewlines → inline replace,
 * useSyncState → useRef-based pattern, type-zoo ExtractStrict → Extract.
 */

import type {DSTextSize} from '@/design-system/DSText/DSText'
import DSText from '@/design-system/DSText/DSText'
import DSTooltip from '@/design-system/DSTooltip/DSTooltip'
import type {IDSTooltipProps} from '@/design-system/DSTooltip/DSTooltip'
import {colorNameToVar} from '@/design-system/tokens/colors/utils'
import {faExclamationTriangle} from '@fortawesome/pro-regular-svg-icons'
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import classnames from 'classnames'
import type {HTMLProps} from 'react'
import React, {useCallback, useEffect, useId, useRef, useState} from 'react'
import styles from './DSEditableText.module.css'

export const DEFAULT_EDITABLE_INSTRUCTIONS = 'Enter to save / Esc to cancel'
export const DEFAULT_TOOLTIP_TEXT_MOUSE_USERS = 'Click to edit'
export const DEFAULT_TOOLTIP_TEXT_KEYBOARD_USERS = 'Press enter to edit'
export const DEFAULT_PLACEHOLDER_TEXT = 'Edit text'
export const DEFAULT_TEXTAREA_ROWS = 1

const removeNewlines = (s: string) => s.replace(/[\r\n]+/g, '')

export interface IDSEditableTextProps {
  classNames?: {
    errorIcon?: string
    errorMessage?: string
    errorWrapper?: string
    instructionalText?: string
    textField?: string
    label?: string
    secondaryText?: string
    tooltipAnchor?: string
    wrapper?: string
  }
  multiline?: boolean
  canEdit?: boolean
  clearOnFocus?: boolean
  value: string
  errorMessage?: string
  headingStyle?: boolean | Extract<DSTextSize, 'title-secondary'>
  instructionalText?: string
  tooltipTextHover?: string
  placeholderText?: string
  secondaryText?: string
  onChange?: (value: string) => void
  onSaveText: (proposedValue: string) => void
  tooltipProps?: Pick<IDSTooltipProps, 'unmountOnHide'>
}

const DSEditableText = ({
  multiline = false,
  canEdit = true,
  classNames,
  value,
  errorMessage,
  headingStyle = false,
  instructionalText,
  tooltipTextHover = DEFAULT_TOOLTIP_TEXT_MOUSE_USERS,
  placeholderText = DEFAULT_PLACEHOLDER_TEXT,
  secondaryText,
  onChange,
  onSaveText,
  clearOnFocus = false,
  tooltipProps,
}: IDSEditableTextProps) => {
  const tooltipTextFocus = DEFAULT_TOOLTIP_TEXT_KEYBOARD_USERS

  const inputRef = useRef<HTMLInputElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const textFieldId = useId()
  const instructionalTextId = useId()

  const [isEditing, setIsEditing] = useState<boolean>(false)

  // useSyncState replacement: ref for synchronous reads, state for reactivity
  const editingValueRef = useRef(value)
  const [editingValue, setEditingValueState] = useState(value)
  const setEditingValue = useCallback((v: string) => {
    editingValueRef.current = v
    setEditingValueState(v)
  }, [])

  // Re-sync editingValue when the parent changes `value` while not editing
  useEffect(() => {
    if (!isEditing) {
      editingValueRef.current = value
      setEditingValueState(value)
    }
  }, [value, isEditing])

  const cancelledRef = useRef(false)
  const [originalValue, setOriginalValue] = useState('')
  const [tooltipText, setTooltipText] = useState(tooltipTextHover)
  const [pressedEscapeKeyCount, setPressedEscapeKeyCount] = useState(0)

  const shouldShowTooltip = canEdit && !isEditing

  const handleTooltipClick = () => {
    if (canEdit) {
      enterEditingMode()
    }
  }

  const handleTooltipKeyPress = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (canEdit && event.key === 'Enter') {
      enterEditingMode()
    }
  }

  const enterEditingMode = () => {
    if (multiline) {
      textareaRef?.current?.removeAttribute('readOnly')
      textareaRef?.current?.focus()
      setOriginalValue(textareaRef?.current?.value || '')
    } else {
      inputRef?.current?.removeAttribute('readOnly')
      inputRef?.current?.focus()
      setOriginalValue(inputRef?.current?.value || '')
    }

    if (clearOnFocus) {
      setEditingValue('')
    }

    setIsEditing(true)
  }

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    event.stopPropagation()
    const cleanedValue = removeNewlines(event.target.value)
    setEditingValue(cleanedValue)
    onChange?.(cleanedValue)
  }

  const handleOnKeyDown = (
    event: React.KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    if (event.key === 'Enter') {
      event.currentTarget.blur()
      onChange?.(editingValueRef.current)
    }

    if (event.key === 'Escape') {
      cancelledRef.current = true
      setPressedEscapeKeyCount(pressedEscapeKeyCount + 1)
      setIsEditing(false)
      setEditingValue(originalValue)
      onChange?.(originalValue)
      const currentTarget = event.currentTarget
      setTimeout(() => currentTarget.blur(), 0)
    }
  }

  const exitEditingMode = (
    event: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    // If Escape was pressed, skip saving — the cancel handler already restored the value
    if (cancelledRef.current) {
      cancelledRef.current = false
      return
    }

    if (!isEditing) {
      return
    }

    const proposedValue = removeNewlines(event.target.value)
    setEditingValue(proposedValue)
    onChange?.(proposedValue)
    onSaveText?.(proposedValue)

    if (multiline) {
      textareaRef?.current?.setSelectionRange(0, 0)
    } else {
      inputRef?.current?.setSelectionRange(0, 0)
    }

    setIsEditing(false)
  }

  const valueToDisplay = isEditing ? editingValue : value
  const hasError = errorMessage != null && errorMessage !== ''

  const textProps: HTMLProps<HTMLInputElement | HTMLTextAreaElement> = {
    'aria-describedby': instructionalTextId,
    'aria-invalid': hasError,
    className: classnames(
      styles.editableTextField,
      headingStyle && styles.textFieldHeading,
      headingStyle === 'title-secondary' && styles.editableTextSecondaryTitle,
      isEditing ? styles.textFieldEditing : styles.textFieldNotEditing,
      canEdit && styles.textFieldCanEdit,
      multiline && styles.autoresizeTextarea,
      classNames?.textField,
    ),
    id: textFieldId,
    onChange: handleChange,
    onKeyDown: handleOnKeyDown,
    onBlur: exitEditingMode,
    placeholder: placeholderText,
    readOnly: !isEditing,
    tabIndex: isEditing ? 0 : -1,
    value: valueToDisplay,
  }

  return (
    <div className={classnames(classNames?.wrapper, multiline && styles.multiline)}>
      <DSTooltip
        key={pressedEscapeKeyCount}
        classNames={{
          tooltipAnchor: classnames(
            classNames?.tooltipAnchor,
            styles.editableTextTooltipAnchor,
          ),
          tooltipBubble: styles.editableTextTooltipBubble,
        }}
        disableTooltip={!shouldShowTooltip}
        onMouseOver={() => setTooltipText(tooltipTextHover)}
        onMouseDown={handleTooltipClick}
        onFocus={() => setTooltipText(tooltipTextFocus)}
        onKeyPress={handleTooltipKeyPress}
        tabIndex={shouldShowTooltip ? 0 : -1}
        tooltipText={<DSText size="label">{tooltipText}</DSText>}
        tooltipPlacement="left"
        {...tooltipProps}
      >
        <>
          <label htmlFor={textFieldId} className={styles.editableTextLabel}>
            {tooltipTextHover}
          </label>
          {multiline ? (
            <div
              className={classnames(
                styles.autoresizeWrapper,
                headingStyle && styles.textFieldHeading,
                headingStyle === 'title-secondary' &&
                  styles.editableTextSecondaryTitle,
              )}
            >
              <textarea
                {...textProps}
                ref={textareaRef}
                rows={DEFAULT_TEXTAREA_ROWS}
              />
              <div className={styles.autoresizeSizingDuplicate}>
                {valueToDisplay}
              </div>
            </div>
          ) : (
            <input {...textProps} ref={inputRef} type="text" />
          )}
          {instructionalText && isEditing && !errorMessage && (
            <p
              className={classnames(
                styles.editableTextInstructionalText,
                styles.editableTextVisibleText,
                classNames?.instructionalText,
              )}
              id={instructionalTextId}
            >
              {instructionalText}
            </p>
          )}
        </>
      </DSTooltip>
      <div role="alert">
        {errorMessage && (
          <div
            className={classnames(
              classNames?.errorWrapper,
              styles.editableTextErrorWrapper,
            )}
          >
            <FontAwesomeIcon
              icon={faExclamationTriangle}
              className={classnames(
                classNames?.errorIcon,
                styles.editableTextErrorIcon,
              )}
              color={colorNameToVar('icon-error')}
            />
            <p
              className={classnames(
                classNames?.errorMessage,
                styles.editableTextErrorMessage,
              )}
            >
              {errorMessage}
            </p>
          </div>
        )}
      </div>
      <p
        className={classnames(
          styles.editableTextSecondaryText,
          !isEditing && !errorMessage && styles.editableTextVisibleText,
          isEditing &&
            !instructionalText &&
            !errorMessage &&
            styles.editableTextVisibleText,
          classNames?.secondaryText,
        )}
      >
        {secondaryText}
      </p>
    </div>
  )
}

export default DSEditableText
