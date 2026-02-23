import DSTag from '@/design-system/DSTag/DSTag'
import DSText from '@/design-system/DSText/DSText'
import DSDefaultInputError from '@/design-system/shared/DSDefaultInputError/DSDefaultInputError'
import DSInputLabel from '@/design-system/shared/DSInputLabel/DSInputLabel'
import DSInputPopoverError from '@/design-system/shared/DSInputPopoverError/DSInputPopoverError'
import {
  Checked,
  Unchecked,
} from '@/design-system/shared/DSVisualCheckbox/DSVisualCheckbox'
import {highlightText} from '@/design-system/shared/utils/highlightText'
import classnames from 'classnames'
import React, {
  useEffect,
  useId,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'
import {
  INPUT_SIZE_MULTIPLIER,
  LISTBOX_ANIMATION_DURATION,
  TAG_CREATION_TRIGGER_CHARACTER,
  TAG_CREATION_TRIGGER_KEYS,
} from './constants'
import type {TCreateNewTagOption, TDSTagInputProps} from './types'
import {
  arrayIncludesCaseInsensitive,
  caseInsensitiveIncludes,
  isCreateNewTagOption,
  isPresent,
  removeDiacritics,
} from './utils'
import styles from './DSTagInput.module.css'

type TDSTagControlledInputProps = TDSTagInputProps & {
  value: string
  onChange: (value: string) => void
}

const DSTagControlledInput = ({
  classNames,
  value,
  label,
  labelHidden = false,
  errorMessage,
  helpText,
  placeholder = '',
  disabled = false,
  inputRef: propsInputRef,
  separatorNode,
  autoFocus,
  initialTags = [],
  selectedTags,
  validate,
  suggestions = [],
  suggestionsMaxHeight = '600px',
  suggestionsMaxEntries = 10,
  defaultAction = 'createNewTag',
  creatableOptionText = 'Create option ',
  disableAddingNewTags = false,
  disableSuggestions = false,
  tagPrefix = '"',
  tagSuffix = '"',
  enableCommaSeparatedPaste = false,
  onChange,
  onSelectedTagsChange,
  onBlur: onBlurProp,
}: TDSTagControlledInputProps) => {
  const [constraintErrorMessage, setConstraintErrorMessage] = useState<
    string | null
  >(null)
  const [inputHasFocus, setInputHasFocus] = useState(false)
  const [highlightedIndex, setHighlightedIndex] = useState<number | undefined>(
    undefined,
  )

  // Controlled vs uncontrolled: if selectedTags is provided, component
  // is controlled and caller manages state. Otherwise internal state.
  const isComponentControlled = selectedTags !== undefined
  const [internalOptions, setInternalOptions] = useState<string[]>(() =>
    initialTags.filter(val => {
      const err = validate?.(val) ?? null
      if (err !== null) {
        setConstraintErrorMessage(err)
        return false
      }
      return true
    }),
  )
  const selectedOptions = isComponentControlled ? selectedTags : internalOptions

  const setSelectedOptions = (newOptions: string[]) => {
    if (!isComponentControlled) {
      setInternalOptions(newOptions)
    }
    onSelectedTagsChange?.(newOptions)
  }

  const hasUserInput = value.length > 0

  const stringIsNewOption = (option: string, caseInsensitive?: boolean) =>
    caseInsensitive
      ? !arrayIncludesCaseInsensitive(selectedOptions, option) &&
        !arrayIncludesCaseInsensitive(suggestions, option)
      : !selectedOptions.includes(option) && !suggestions?.includes(option)

  const userInputIsNewOption = (caseInsensitive?: boolean) =>
    hasUserInput && stringIsNewOption(value, caseInsensitive)

  const userInputIsNewValidOption = (caseInsensitive?: boolean) =>
    userInputIsNewOption(caseInsensitive) &&
    (validate?.(value) ?? null) === null &&
    !disableAddingNewTags

  const maxEntriesToFilter = userInputIsNewOption()
    ? suggestionsMaxEntries - 1
    : suggestionsMaxEntries

  const listboxOptions = Array.from(new Set(suggestions.concat(selectedOptions)))

  const matchingSuggestions = value
    ? listboxOptions.filter(
        (suggestion: string) =>
          caseInsensitiveIncludes(suggestion, value) ||
          caseInsensitiveIncludes(removeDiacritics(suggestion), value),
      )
    : listboxOptions

  const filteredListboxOptions: Array<string | TCreateNewTagOption> =
    matchingSuggestions.slice(0, maxEntriesToFilter)

  const showCreateTagOptionAtTop =
    userInputIsNewOption(true) &&
    defaultAction === 'createNewTag' &&
    !disableAddingNewTags

  const showCreateTagOptionAtBottom =
    ((userInputIsNewOption(false) && defaultAction === 'createNewTag') ||
      (userInputIsNewOption(true) && defaultAction === 'selectBestMatch')) &&
    !disableAddingNewTags

  if (showCreateTagOptionAtTop) {
    filteredListboxOptions.unshift({type: 'create'})
  } else if (showCreateTagOptionAtBottom) {
    filteredListboxOptions.push({type: 'create'})
  }

  const numOptionsShown = filteredListboxOptions.length
  const hasListboxOptions = filteredListboxOptions.length > 0

  const inputRef = useRef<HTMLInputElement>(null)
  useImperativeHandle(propsInputRef, () => inputRef.current!)
  const showInputFocus = inputHasFocus
  const listboxVisible = inputHasFocus

  const uniqueId = useId()
  const inputId = uniqueId
  const listboxId = `${inputId}-listbox`
  const labelId = `${inputId}-label`

  const constraintErrorMessageId = `${inputId}-constraintsErrorMessage`
  const hasConstraintError = isPresent(constraintErrorMessage)
  const propsErrorMessageId = `${inputId}-errorMessage`
  const hasPropsError = isPresent(errorMessage)

  const hasError = hasConstraintError || hasPropsError
  const errorMessageIds = [
    hasConstraintError ? constraintErrorMessageId : null,
    hasPropsError ? propsErrorMessageId : null,
  ]
    .filter(Boolean)
    .join(' ')

  const helpTextId = `${inputId}-helpText`
  const noOptionHighlighted = highlightedIndex === undefined
  const isHelpTextPresent =
    helpText !== undefined &&
    helpText !== null &&
    (typeof helpText !== 'string' || isPresent(helpText))

  const focus = () => inputRef.current?.focus()

  const createNewTagForValueIfValid = (val: string) => {
    const err = validate?.(val) ?? null
    if (err !== null) {
      setConstraintErrorMessage(err)
    } else {
      toggleOption(val)
    }
  }

  const toggleMultipleOptionsSimultaneously = (optionsToToggle: string[]) => {
    const dedupedOptions = Array.from(new Set(optionsToToggle).values())
    const finalSet = new Set(selectedOptions)

    dedupedOptions.forEach(option => {
      if (option.trim() === '') {
        return
      }

      if (finalSet.has(option)) {
        finalSet.delete(option)
      } else if (listboxOptions.includes(option)) {
        finalSet.add(option)
      } else if (!disableAddingNewTags) {
        const err = validate?.(option) ?? null
        if (err !== null) {
          setConstraintErrorMessage(err)
        } else {
          finalSet.add(option)
        }
      }
    })

    setSelectedOptions(Array.from(finalSet.values()))
  }

  const toggleOption = (option: string | TCreateNewTagOption) => {
    if (disabled) {
      return
    }

    if (isCreateNewTagOption(option)) {
      createNewTagForValueIfValid(value)
      onChange('')
    } else {
      toggleMultipleOptionsSimultaneously([option])
    }
    setHighlightedIndex(undefined)
  }

  const onPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault()
    const pastedText = e.clipboardData?.getData('text') ?? ''
    const trimmedCompleteTags = pastedText
      .split(TAG_CREATION_TRIGGER_CHARACTER)
      .map(part => part.trim())
    const remainingText = trimmedCompleteTags.pop() ?? ''
    toggleMultipleOptionsSimultaneously(trimmedCompleteTags)
    onChange(remainingText)
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    const key = e.key

    if (TAG_CREATION_TRIGGER_KEYS.includes(key)) {
      e.preventDefault()
    }

    if (key === 'Enter') {
      if (highlightedIndex !== undefined && highlightedIndex >= 0) {
        const highlightedOption = filteredListboxOptions[highlightedIndex]
        if (highlightedOption !== undefined) {
          toggleOption(highlightedOption)
          onChange('')
          return
        }
      }

      if (!hasUserInput) {
        return
      }

      if (showCreateTagOptionAtTop) {
        createNewTagForValueIfValid(value)
        onChange('')
        return
      }

      const firstOption = filteredListboxOptions[0]
      if (firstOption !== undefined) {
        toggleOption(firstOption)
        onChange('')
      }
    }

    if (key === 'Backspace' && value === '') {
      const lastOption = selectedOptions[selectedOptions.length - 1]
      if (lastOption !== undefined) {
        toggleOption(lastOption)
      }
    }

    if (key === 'ArrowDown' && numOptionsShown > 0) {
      e.preventDefault()
      setHighlightedIndex(
        highlightedIndex === undefined || highlightedIndex >= numOptionsShown - 1
          ? 0
          : highlightedIndex + 1,
      )
    }

    if (key === 'ArrowUp' && numOptionsShown > 0) {
      e.preventDefault()
      setHighlightedIndex(
        highlightedIndex === undefined || highlightedIndex === 0
          ? numOptionsShown - 1
          : highlightedIndex - 1,
      )
    }
  }

  const onBlur = (event: React.FocusEvent<HTMLInputElement>) => {
    if (hasUserInput) {
      const err = validate?.(value) ?? null
      if (err !== null) {
        setConstraintErrorMessage(err)
      } else {
        toggleOption(value)
        onChange('')
      }
    }

    setInputHasFocus(false)
    onBlurProp?.(event)
  }

  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setConstraintErrorMessage(null)
    onChange(e.target.value)
  }

  useLayoutEffect(() => {
    if (autoFocus) {
      focus()
    }
  }, [autoFocus])

  useEffect(() => {
    setHighlightedIndex(undefined)
  }, [value])

  const createTagOption = (index: number) => {
    const highlightedOption = highlightedIndex === index
    return (
      <li
        key="createTagOption"
        className={classnames(
          styles.suggestionOptionWrapper,
          highlightedOption && styles.highlighted,
        )}
        onClick={() => {
          createNewTagForValueIfValid(value)
          onChange('')
        }}
        onMouseDown={e => e.preventDefault()}
        role="option"
        aria-selected={highlightedOption}
        id={`${inputId}-option-${index}`}
      >
        <DSText
          className={classnames(
            styles.suggestionOption,
            highlightedOption && styles.highlighted,
          )}
          color="text-secondary"
          size="body-default"
        >
          {creatableOptionText}
          {highlightText(value, value, tagPrefix, tagSuffix)}
        </DSText>
      </li>
    )
  }

  const regularOption = (option: string, index: number) => {
    const highlightedOption = highlightedIndex === index
    return (
      <li
        className={classnames(
          styles.suggestionOptionWrapper,
          highlightedOption && styles.highlighted,
        )}
        key={option}
        onClick={() => {
          toggleOption(option)
          onChange('')
        }}
        onMouseDown={e => e.preventDefault()}
        role="option"
        id={`${inputId}-option-${index}`}
        aria-selected={highlightedOption}
      >
        <DSText
          className={styles.suggestionOption}
          color="text-secondary"
          size="body-default"
        >
          {selectedOptions.includes(option) ? (
            <Checked className={styles.checkSvg} />
          ) : (
            <Unchecked className={styles.checkSvg} />
          )}
          <span>{highlightText(option, value)}</span>
        </DSText>
      </li>
    )
  }

  return (
    <div
      className={classnames(
        styles.tagInputBoundingWrapper,
        hasError && styles.error,
        disabled && styles.disabled,
        classNames?.wrapper,
      )}
    >
      <DSInputLabel
        className={classnames(styles.label, labelHidden && styles.labelHidden)}
        label={label}
        disabled={disabled}
        error={hasError}
        htmlFor={inputId}
        id={labelId}
      />

      <div
        className={classnames(
          styles.wrapper,
          showInputFocus && !disableSuggestions && styles.dropShadow,
        )}
      >
        <div
          className={classnames(
            styles.inputWrapper,
            disabled && styles.disabled,
            hasError && styles.error,
            showInputFocus && !disableSuggestions && styles.hasSuggestions,
          )}
          onClick={() => !disabled && focus()}
        >
          <ul className={styles.tagsWrapper}>
            {selectedOptions.map((option, idx) => (
              <React.Fragment key={option}>
                {idx > 0 && !!separatorNode && separatorNode}
                <DSTag
                  className={styles.tag}
                  disabled={disabled}
                  onRemove={() => toggleOption(option)}
                  style={{borderRadius: '6px'}}
                  tag="li"
                >
                  {option}
                </DSTag>
              </React.Fragment>
            ))}
            <li>
              <input
                id={inputId}
                ref={inputRef}
                role="combobox"
                size={hasUserInput ? value.length * INPUT_SIZE_MULTIPLIER : 1}
                onKeyDown={onKeyDown}
                onPaste={enableCommaSeparatedPaste ? onPaste : undefined}
                onChange={onInputChange}
                onFocus={() => setInputHasFocus(true)}
                onBlur={onBlur}
                value={value}
                className={styles.input}
                disabled={disabled}
                aria-describedby={isHelpTextPresent ? helpTextId : undefined}
                aria-errormessage={errorMessageIds || undefined}
                aria-invalid={Boolean(hasError)}
                aria-autocomplete="both"
                aria-controls={listboxId}
                aria-expanded={listboxVisible}
                aria-activedescendant={
                  highlightedIndex !== undefined
                    ? `${inputId}-option-${highlightedIndex}`
                    : undefined
                }
              />
            </li>
          </ul>
          {selectedOptions.length === 0 && value === '' && placeholder !== '' && (
            <div aria-hidden className={styles.placeholder}>
              {placeholder}
            </div>
          )}
          {constraintErrorMessage && (
            <DSInputPopoverError
              id={constraintErrorMessageId}
              errorMessage={constraintErrorMessage}
              classNames={{
                wrapper: styles.popoverError,
              }}
            />
          )}
        </div>
      </div>

      {!disableSuggestions && (
        <div className={styles.suggestionPositionWrapper}>
          <ul
            aria-labelledby={labelId}
            id={listboxId}
            role="listbox"
            className={classnames(
              styles.suggestionsWrapper,
              listboxVisible && styles.suggestionsOpen,
              listboxVisible && styles.dropShadow,
              noOptionHighlighted && styles.subtleHighlightFirstOption,
            )}
            style={
              {
                '--listbox-animation-duration': `${LISTBOX_ANIMATION_DURATION}ms`,
                '--listbox-max-height': suggestionsMaxHeight,
              } as React.CSSProperties
            }
          >
            {hasListboxOptions &&
              filteredListboxOptions.map(
                (option: string | TCreateNewTagOption, index) => {
                  if (isCreateNewTagOption(option)) {
                    return createTagOption(index)
                  } else {
                    return regularOption(option, index)
                  }
                },
              )}

            {!hasListboxOptions && !userInputIsNewValidOption() && (
              <DSText
                className={classnames(styles.noSuggestions)}
                color="text-disabled"
                size="body-default"
              >
                No suggestions
              </DSText>
            )}
          </ul>
        </div>
      )}

      {!hasPropsError && isHelpTextPresent && (
        <DSText
          size="tiny"
          color={disabled ? 'text-disabled' : 'text-tertiary'}
          className={classnames(styles.helpText, disabled && styles.disabled)}
          id={helpTextId}
        >
          {helpText}
        </DSText>
      )}

      {hasPropsError && (
        <DSDefaultInputError className={styles.bottomError} id={propsErrorMessageId}>
          {errorMessage}
        </DSDefaultInputError>
      )}
    </div>
  )
}

export default DSTagControlledInput
