/**
 * Design System — DSAccountSelectorBase
 * Migrated from mercury-web. Stripped: dataTestId, MapUtils dependency.
 * Uses @ariakit/react Select components for accessible dropdown behavior.
 */
import {DSModalContext} from '@/design-system/DSModal/modalContext'
import {
  Select,
  SelectItem,
  SelectPopover,
  useSelectStore,
  useStoreState,
} from '@ariakit/react'
import {faCaretDown} from '@fortawesome/pro-solid-svg-icons'
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import classnames from 'classnames'
import React, {useContext, useId} from 'react'
import type {Ref} from 'react'
import styles from './DSAccountSelectorBase.module.css'

type TDSAccountSelectorBaseSelectButtonProps = {
  /** Sets the `id` attribute on the underlying button element. */
  id?: string

  /** Provides a ref to the underlying button element. */
  ref?: Ref<HTMLButtonElement>

  /** The ID of the error message for aria-errormessage. */
  errorMessageId?: string
}

export type TDSAccountSelectorBaseOptionData = {
  /** Whether the current option is the selected option. */
  selected: boolean

  /** Whether this option is being rendered inside the trigger button. */
  isShowingOnButton: boolean
}

export type TDSAccountSelectorBaseOptionFunction = (
  data: TDSAccountSelectorBaseOptionData,
) => React.JSX.Element

export type TDSAccountSelectorBaseOptionMap = Map<
  string,
  TDSAccountSelectorBaseOptionFunction
>

export interface DSAccountSelectorBaseProps {
  classNames?: {
    selectButtonWrapper?: string
    selectButtonWrapperPopoverIsOpen?: string
    selectButtonWrapperPopoverIsOpenAndEmpty?: string
    selectButtonArrow?: string
    popoverWrapper?: string
    popover?: string
    popoverIsEmpty?: string
    option?: string
  }

  selectButtonProps?: TDSAccountSelectorBaseSelectButtonProps

  renderSelectButton: (data: {
    isOpen: boolean
    selectedOption: string | undefined
  }) => React.JSX.Element

  options: TDSAccountSelectorBaseOptionMap

  onBlur?: () => void

  onSelection: (selectedOption: string) => void

  selectedOption: string | undefined

  disabled?: boolean

  hideArrow?: boolean

  /**
   * Called before selecting an option.
   * Return false to prevent the selection.
   */
  shouldSelect?: (value: string) => boolean
}

const isPopoverEmpty = (
  open: boolean,
  options: DSAccountSelectorBaseProps['options'],
  selectedOption: string | undefined,
): boolean => {
  if (!open) {
    return false
  }
  const totalOptions = options.size
  return totalOptions === 0 || (totalOptions === 1 && selectedOption !== undefined)
}

const OptionItem = ({
  className,
  value,
  selected,
  render,
}: {
  className?: string
  value: string
  selected: boolean
  render: (data: TDSAccountSelectorBaseOptionData) => React.JSX.Element
}) => (
  <SelectItem focusable value={value} className={className}>
    {render({selected, isShowingOnButton: false})}
  </SelectItem>
)

const DSAccountSelectorBase = ({
  classNames = {},
  onBlur,
  onSelection,
  selectedOption,
  options,
  renderSelectButton,
  selectButtonProps,
  disabled,
  hideArrow = false,
  shouldSelect,
}: DSAccountSelectorBaseProps) => {
  const uniqueId = useId()
  const comboboxId = `account-selector-combobox-${uniqueId}`
  const popoverId = `account-selector-popover-${uniqueId}`

  const store = useSelectStore({
    value: selectedOption,
    setValue: value => {
      if (typeof value === 'string') {
        if (shouldSelect && !shouldSelect(value)) {
          return
        }
        onSelection(value)
        if (document.activeElement instanceof HTMLElement) {
          document.activeElement.blur()
        }
      } else {
        console.error('Unexpected non-string value in setValue:', value)
      }
    },
  })

  const isOpen = useStoreState(store, 'open')

  const showingEmptyPopover = isPopoverEmpty(isOpen, options, selectedOption)

  const renderOptions = (list: TDSAccountSelectorBaseOptionMap) => {
    return [...list.entries()].map(([key, render]) => {
      const selected = selectedOption === key
      if (selected) {
        return null
      }
      return (
        <OptionItem
          key={key}
          value={key}
          className={classNames.option}
          selected={selected}
          render={render}
        />
      )
    })
  }

  const renderOptionsList = () => renderOptions(options)

  const inModal = useContext(DSModalContext)

  const {errorMessageId, ...restSelectButtonProps} = selectButtonProps ?? {}

  const wrapperProps = {
    store,
    id: popoverId,
    'aria-labelledby': comboboxId,
    className: classnames(
      classNames.popover,
      inModal
        ? styles.popoverSelectorInModalZIndex
        : styles.popoverSelectorDefaultZIndex,
      showingEmptyPopover && classNames.popoverIsEmpty,
    ),
    sameWidth: true,
  }

  return (
    <>
      <Select
        store={store}
        id={comboboxId}
        aria-controls={popoverId}
        aria-errormessage={errorMessageId}
        disabled={disabled}
        onBlur={onBlur}
        className={classnames(
          classNames.selectButtonWrapper,
          isOpen && classNames.selectButtonWrapperPopoverIsOpen,
          showingEmptyPopover && classNames.selectButtonWrapperPopoverIsOpenAndEmpty,
        )}
        {...restSelectButtonProps}
      >
        {renderSelectButton({
          isOpen,
          selectedOption,
        })}
      </Select>

      {!hideArrow && (
        <FontAwesomeIcon
          className={classNames?.selectButtonArrow}
          icon={faCaretDown}
          flip={isOpen ? 'vertical' : undefined}
        />
      )}

      <SelectPopover portal flip={false} {...wrapperProps}>
        {renderOptionsList()}
      </SelectPopover>
    </>
  )
}

export default DSAccountSelectorBase
