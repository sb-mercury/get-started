import DSBadge from '@/design-system/DSBadge/DSBadge'
import DSTag from '@/design-system/DSTag/DSTag'
import DSText from '@/design-system/DSText/DSText'
import DSDefaultInputError from '@/design-system/shared/DSDefaultInputError/DSDefaultInputError'
import DSInputLabel from '@/design-system/shared/DSInputLabel/DSInputLabel'
import {
  Checked,
  Unchecked,
} from '@/design-system/shared/DSVisualCheckbox/DSVisualCheckbox'
import {highlightText} from '@/design-system/shared/utils/highlightText'
import {colorNameToVar} from '@/design-system/tokens/colors/utils'
import {faXmark} from '@fortawesome/pro-regular-svg-icons'
import {faCaretDown} from '@fortawesome/pro-solid-svg-icons'
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import classnames from 'classnames'
import React, {useCallback, useEffect, useId, useMemo, useRef, useState} from 'react'
import type {
  IDSComboboxOption,
  IDSComboboxOptionProp,
  TDSComboboxVariant,
} from './types'
import {
  computeFilteredOptions,
  LISTBOX_ANIMATION_DURATION,
  normalizeToOptions,
  optionsToUngroupedAndSubsections,
  useAutoClearingSetTimeout,
} from './utils'
import styles from './DSCombobox.module.css'

export interface IDSComboboxProps<V> {
  label: React.ReactNode
  hideLabel?: boolean
  errorMessage?: string
  helpText?: string | React.ReactNode
  id?: string
  className?: string
  disabled?: boolean
  placeholder?: string
  autoFocus?: boolean

  options: IDSComboboxOptionProp<V>
  acceptInternalValue?: boolean
  searchAnywhereInValue?: boolean
  suggestionsMaxEntries?: number
  noResultsCustomText?: React.ReactNode
  optionsMaxHeight?: string
  showClearButtonOnHover?: boolean

  variant?: TDSComboboxVariant
  value?: V | V[]
  onChange?: (value: V) => void
  onInputChange?: (input: string) => void
  onClear?: () => void
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void
  onFocus?: (e: React.FocusEvent<HTMLInputElement>) => void

  /** For multi-select tags: element between tags */
  separatorNode?: React.ReactNode
}

const INPUT_SIZE_MULTIPLIER = 1.6

const DSCombobox = <V extends string = string>({
  label,
  hideLabel = false,
  errorMessage,
  helpText,
  id: idProp,
  className,
  disabled = false,
  placeholder,
  autoFocus = false,

  options: optionsProp,
  acceptInternalValue = false,
  searchAnywhereInValue = false,
  suggestionsMaxEntries = 50,
  noResultsCustomText,
  optionsMaxHeight = '600px',
  showClearButtonOnHover = false,

  variant = {type: 'single-select'},
  value,
  onChange,
  onInputChange,
  onClear,
  onBlur: onBlurProp,
  onFocus: onFocusProp,
  separatorNode,
}: IDSComboboxProps<V>) => {
  const uniqueId = useId()
  const inputId = idProp ?? uniqueId
  const listboxId = `${inputId}-listbox`
  const labelId = `${inputId}-label`
  const helpTextId = `${inputId}-helpText`
  const errorMessageId = `${inputId}-errorMessage`

  const inputRef = useRef<HTMLInputElement>(null)
  const wrapperRef = useRef<HTMLDivElement>(null)
  const autoClearTimeout = useAutoClearingSetTimeout()

  const isMultiSelect = variant.type === 'multi-select'
  const isTagsVariant = isMultiSelect && variant.selectedValuesStyle === 'tags'

  const [isOpen, setIsOpen] = useState(false)
  const [filterString, setFilterString] = useState('')
  const [highlightedIndex, setHighlightedIndex] = useState<number | undefined>(
    undefined,
  )

  // Normalize options
  const allOptions = useMemo(() => normalizeToOptions(optionsProp), [optionsProp])

  // Filter
  const filteredOptions = useMemo(() => {
    const filtered = computeFilteredOptions(filterString, allOptions, {
      acceptInternalValue,
      searchAnywhereInValue,
    })
    return filtered.slice(0, suggestionsMaxEntries)
  }, [
    filterString,
    allOptions,
    acceptInternalValue,
    searchAnywhereInValue,
    suggestionsMaxEntries,
  ])

  // Grouped for rendering
  const {ungroupedOptions, groupedSections} = useMemo(
    () => optionsToUngroupedAndSubsections(filteredOptions),
    [filteredOptions],
  )

  // Flat list for keyboard navigation
  const flatFilteredOptions = filteredOptions
  const numOptions = flatFilteredOptions.length

  // Selected value helpers
  const selectedValues: V[] = useMemo(() => {
    if (value === undefined) {
      return []
    }
    return Array.isArray(value) ? value : [value]
  }, [value])

  const isSelected = useCallback(
    (v: V) => selectedValues.includes(v),
    [selectedValues],
  )

  const getSelectedLabel = useCallback(() => {
    if (!isMultiSelect && selectedValues.length === 1) {
      const opt = allOptions.find(o => o.value === selectedValues[0])
      return opt?.labelOnceSelected ?? opt?.label ?? ''
    }
    return ''
  }, [isMultiSelect, selectedValues, allOptions])

  // Handlers
  const openListbox = () => {
    if (!disabled) {
      setIsOpen(true)
    }
  }

  const closeListbox = () => {
    autoClearTimeout(() => {
      setIsOpen(false)
      setHighlightedIndex(undefined)
    }, LISTBOX_ANIMATION_DURATION)
  }

  const selectOption = (option: IDSComboboxOption<V>) => {
    if (option.optionDisabled) {
      return
    }
    if (option.onSelected) {
      option.onSelected()
      return
    }
    onChange?.(option.value)

    if (!isMultiSelect) {
      setFilterString('')
      closeListbox()
      inputRef.current?.blur()
    } else {
      setFilterString('')
    }
  }

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation()
    onClear?.()
    setFilterString('')
    inputRef.current?.focus()
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value
    setFilterString(val)
    onInputChange?.(val)
    setHighlightedIndex(undefined)
    if (!isOpen) {
      openListbox()
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (!isOpen) {
        openListbox()
        return
      }
      setHighlightedIndex(prev =>
        prev === undefined || prev >= numOptions - 1 ? 0 : prev + 1,
      )
    }

    if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (!isOpen) {
        openListbox()
        return
      }
      setHighlightedIndex(prev =>
        prev === undefined || prev === 0 ? numOptions - 1 : prev - 1,
      )
    }

    if (e.key === 'Enter' && isOpen) {
      e.preventDefault()
      if (highlightedIndex !== undefined && flatFilteredOptions[highlightedIndex]) {
        selectOption(flatFilteredOptions[highlightedIndex])
      }
    }

    if (e.key === 'Escape') {
      closeListbox()
      setFilterString('')
    }
  }

  const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    if (!isMultiSelect) {
      setFilterString('')
    }
    openListbox()
    onFocusProp?.(e)
  }

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    // Don't close if clicking inside the wrapper
    if (wrapperRef.current?.contains(e.relatedTarget as Node | null)) {
      return
    }
    closeListbox()
    setFilterString('')
    onBlurProp?.(e)
  }

  const handleTagDeselected = (v: V) => {
    onChange?.(v) // Toggle off in parent
  }

  // Auto-focus
  useEffect(() => {
    if (autoFocus) {
      inputRef.current?.focus()
    }
  }, [autoFocus])

  const hasError = !!errorMessage
  const hasHelpText = !!helpText
  const selectedLabel = getSelectedLabel()
  const showPlaceholder = !filterString && selectedValues.length === 0
  const showSelectedSingle = !isMultiSelect && !filterString && selectedLabel

  // Input display value
  const inputValue = filterString

  const renderOption = (option: IDSComboboxOption<V>, flatIndex: number) => {
    const highlighted = highlightedIndex === flatIndex
    const selected = isSelected(option.value)

    return (
      <li
        key={String(option.value)}
        className={classnames(
          styles.optionWrapper,
          highlighted && styles.optionFocused,
          option.optionDisabled && styles.optionDisabled,
        )}
        role="option"
        aria-selected={selected}
        id={`${inputId}-option-${flatIndex}`}
        onClick={e => {
          e.preventDefault()
          selectOption(option)
        }}
        onMouseDown={e => e.preventDefault()}
        onMouseEnter={() => setHighlightedIndex(flatIndex)}
      >
        <div className={styles.option}>
          {isMultiSelect && (
            <span className={styles.checkSvg}>
              {selected ? (
                <Checked className={styles.checkSvg} />
              ) : (
                <Unchecked className={styles.checkSvg} />
              )}
            </span>
          )}
          {option.decoration && option.decoration.decorationType === 'icon' && (
            <FontAwesomeIcon
              icon={option.decoration.icon}
              className={styles.decorationIcon}
              color={colorNameToVar('icon-secondary')}
            />
          )}
          {option.decoration && option.decoration.decorationType === 'image' && (
            <img
              src={option.decoration.src}
              alt={option.decoration.alt ?? ''}
              className={styles.decorationImage}
            />
          )}
          <div className={styles.labelText}>
            <span>{highlightText(option.label, filterString)}</span>
            {option.subLabel && (
              <DSText size="tiny" color="text-tertiary" className={styles.subLabel}>
                {typeof option.subLabel === 'object' && 'content' in option.subLabel
                  ? option.subLabel.content
                  : option.subLabel}
              </DSText>
            )}
          </div>
          {option.badge && (
            <DSBadge
              badgeType="neutral"
              label={option.badge}
              className={styles.optionBadge}
            />
          )}
          {option.createsNewOption && (
            <DSText
              size="label"
              color="text-link"
              className={styles.createsNewOption}
            >
              + New
            </DSText>
          )}
        </div>
      </li>
    )
  }

  // Build flat index map for grouped rendering
  let flatIndex = 0

  return (
    <div ref={wrapperRef} className={classnames(styles.comboboxWrapper, className)}>
      <DSInputLabel
        className={classnames(styles.label, hideLabel && styles.labelHidden)}
        label={label}
        disabled={disabled}
        error={hasError}
        htmlFor={inputId}
        id={labelId}
      />

      <div className={styles.selectWrapper}>
        <div
          className={classnames(
            styles.textboxWrapper,
            isOpen && styles.textboxWrapperOpen,
            hasError && styles.textboxWrapperError,
            disabled && styles.disabled,
            isTagsVariant && styles.tagsVariant,
          )}
          onClick={() => {
            if (!disabled) {
              inputRef.current?.focus()
            }
          }}
        >
          {/* Tags for multi-select tags variant */}
          {isTagsVariant && selectedValues.length > 0 && (
            <div className={styles.tagsWrapper}>
              {selectedValues.map((v, idx) => {
                const opt = allOptions.find(o => o.value === v)
                return (
                  <React.Fragment key={String(v)}>
                    {idx > 0 && separatorNode}
                    <DSTag
                      className={styles.tag}
                      onRemove={() => handleTagDeselected(v)}
                      disabled={disabled}
                      style={{borderRadius: '6px'}}
                    >
                      {opt?.label ?? String(v)}
                    </DSTag>
                  </React.Fragment>
                )
              })}
            </div>
          )}

          <div className={styles.inputContainer}>
            <input
              ref={inputRef}
              id={inputId}
              className={styles.textboxInput}
              role="combobox"
              value={inputValue}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              onFocus={handleFocus}
              onBlur={handleBlur}
              disabled={disabled}
              aria-autocomplete="list"
              aria-controls={listboxId}
              aria-expanded={isOpen}
              aria-activedescendant={
                highlightedIndex !== undefined
                  ? `${inputId}-option-${highlightedIndex}`
                  : undefined
              }
              aria-describedby={hasHelpText ? helpTextId : undefined}
              aria-errormessage={hasError ? errorMessageId : undefined}
              aria-invalid={hasError}
              size={
                isTagsVariant && filterString
                  ? filterString.length * INPUT_SIZE_MULTIPLIER
                  : undefined
              }
            />

            {/* Placeholder / selected value overlay */}
            {showPlaceholder && placeholder && (
              <span className={styles.placeholder}>{placeholder}</span>
            )}
            {showSelectedSingle && (
              <span className={styles.selectedPlaceholder}>{selectedLabel}</span>
            )}
            {isMultiSelect &&
              !isTagsVariant &&
              selectedValues.length > 0 &&
              !filterString && (
                <span className={styles.selectedPlaceholder}>
                  {selectedValues.length} selected
                </span>
              )}
          </div>

          {/* Decorator: clear or chevron */}
          <div className={styles.inputDecorator}>
            {showClearButtonOnHover && selectedValues.length > 0 && !disabled ? (
              <button
                className={styles.clearButton}
                onClick={handleClear}
                type="button"
                tabIndex={-1}
                aria-label="Clear selection"
              >
                <FontAwesomeIcon icon={faXmark} className={styles.clearIcon} />
              </button>
            ) : (
              <FontAwesomeIcon
                icon={faCaretDown}
                className={styles.chevron}
                style={{
                  color: colorNameToVar('icon-secondary'),
                }}
              />
            )}
          </div>
        </div>

        {/* Listbox */}
        <div className={styles.listboxPositionWrapper}>
          <ul
            id={listboxId}
            role="listbox"
            aria-labelledby={labelId}
            className={classnames(styles.listbox, isOpen && styles.listboxOpen)}
            style={
              {
                '--listbox-animation-duration': `${LISTBOX_ANIMATION_DURATION}ms`,
                '--listbox-max-height': optionsMaxHeight,
              } as React.CSSProperties
            }
          >
            {ungroupedOptions.map(option => {
              const idx = flatIndex++
              return renderOption(option, idx)
            })}

            {groupedSections.map(section => (
              <li key={section.sectionName} className={styles.sectionWrapper}>
                <DSText
                  size="tiny"
                  color="text-tertiary"
                  className={styles.sectionName}
                >
                  {section.sectionName}
                </DSText>
                <ul role="group" className={styles.sectionList}>
                  {section.options.map(option => {
                    const idx = flatIndex++
                    return renderOption(option, idx)
                  })}
                </ul>
              </li>
            ))}

            {numOptions === 0 && (
              <li className={styles.noResults}>
                <DSText size="body-default" color="text-disabled">
                  {noResultsCustomText ?? 'No results'}
                </DSText>
              </li>
            )}
          </ul>
        </div>
      </div>

      {hasHelpText && !hasError && (
        <DSText
          size="tiny"
          color={disabled ? 'text-disabled' : 'text-tertiary'}
          className={styles.helpText}
          id={helpTextId}
        >
          {helpText}
        </DSText>
      )}

      {hasError && (
        <DSDefaultInputError id={errorMessageId} className={styles.errorText}>
          {errorMessage}
        </DSDefaultInputError>
      )}
    </div>
  )
}

DSCombobox.displayName = 'DSCombobox'

export default DSCombobox
