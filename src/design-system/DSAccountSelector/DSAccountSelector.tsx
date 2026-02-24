/**
 * Design System — DSAccountSelector
 * Migrated from mercury-web. Stripped: analyticsEvent, useAnalytics, devlog,
 * dataTestIds, ProvideForm/formFieldProps integration, safely(),
 * session-replay-mask, customAccountAccess, accountSortComparators,
 * shouldHidePartnerBankBadges, ramda dependency.
 *
 * Simplified to use a direct value/onChange API instead of ProvideForm.
 */
import DSText from '@/design-system/DSText/DSText'
import DSDefaultInputError from '@/design-system/shared/DSDefaultInputError/DSDefaultInputError'
import DSInputLabel from '@/design-system/shared/DSInputLabel/DSInputLabel'
import DSInputPopoverError from '@/design-system/shared/DSInputPopoverError/DSInputPopoverError'
import classnames from 'classnames'
import React, {useEffect, useId, useRef} from 'react'
import type {
  TDSAccountSelectorBaseOptionFunction,
  TDSAccountSelectorBaseOptionMap,
} from './Subcomponents/DSAccountSelectorBase/DSAccountSelectorBase'
import DSAccountSelectorBase from './Subcomponents/DSAccountSelectorBase/DSAccountSelectorBase'
import {DSAccountSelectorLinkNewAccount} from './Subcomponents/DSAccountSelectorLinkNewAccount/DSAccountSelectorLinkNewAccount'
import {DSAccountSelectorOption} from './Subcomponents/DSAccountSelectorOption/DSAccountSelectorOption'
import DSAccountSelectorRemoveAccountFactory from './Subcomponents/DSAccountSelectorRemoveAccount/DSAccountSelectorRemoveAccount'
import type {AccountSelectorAccount} from './types'
import styles from './DSAccountSelector.module.css'
import sharedStyles from './sharedStyles.module.css'

export const NO_SELECTION_MADE_DEFAULT_TEXT = 'Select an account'
export const NO_ACCOUNTS_DEFAULT_TEXT = 'There are no accounts'

const LINK_NEW_ACCOUNT_MAP_KEY = '__link_new_account'
const REMOVE_ACCOUNT_MAP_KEY = ''

export interface DSAccountSelectorProps {
  /**
   * The accounts to present as options.
   * A Map from account id to the account object.
   */
  accounts: Map<string, AccountSelectorAccount>

  /**
   * CSS classes to apply to parts of the component.
   */
  classNames?: {
    label?: string
    wrapper?: string
    popover?: string
  }

  /**
   * Disables the selector entirely.
   * @default false
   */
  disabled?: boolean

  /**
   * Error message to display. When set, the selector shows an error state.
   */
  errorMessage?: string

  /**
   * Determines the type of error message displayed.
   * @default 'beneath'
   */
  errorMessageType?: 'beneath' | 'popover'

  /**
   * When true, removes the icons from the dropdown menu options.
   * @default false
   */
  hideIcons?: boolean

  /**
   * Label to display above the input.
   */
  label: React.ReactNode

  /**
   * When true, hides the label visually (but keeps it for assistive technology).
   * @default false
   */
  hideLabel?: boolean

  /**
   * If provided, adds a "Link a Bank Account" option to the dropdown.
   */
  linkNewAccount?: {
    show: boolean
    onLinkNewAccountSelected: () => void
  }

  /**
   * If provided, adds a "Remove account" option to the dropdown.
   */
  removeAccount?: {
    show: boolean
    text?: string
  }

  /**
   * The message to display when no selection has been made.
   * @default 'Select an account'
   */
  noSelectionMadeMessage?: string

  /**
   * The message to display when no accounts are present.
   * @default 'There are no accounts'
   */
  noAccountsMessage?: string

  /**
   * Callback when an account is selected (or undefined when cleared).
   */
  onAccountSelected?: (account: AccountSelectorAccount | undefined) => void

  /**
   * The id of the currently selected account. Empty string or
   * undefined means no selection.
   */
  value: string | undefined
}

export const DSAccountSelector = ({
  accounts,
  classNames: classNamesProp,
  disabled,
  errorMessage,
  errorMessageType = 'beneath',
  hideIcons = false,
  label,
  hideLabel = false,
  linkNewAccount,
  removeAccount,
  noAccountsMessage = NO_ACCOUNTS_DEFAULT_TEXT,
  noSelectionMadeMessage = NO_SELECTION_MADE_DEFAULT_TEXT,
  onAccountSelected,
  value,
}: DSAccountSelectorProps) => {
  const uniqueId = useId()
  const inputId = `account-selector-${uniqueId}`
  const errorMessageId = `account-selector-errormessage-${uniqueId}`

  const buttonRef = useRef<HTMLButtonElement | null>(null)

  // Build options map from accounts
  const optionsMap: TDSAccountSelectorBaseOptionMap = new Map()

  for (const [key, account] of accounts.entries()) {
    const optionFn: TDSAccountSelectorBaseOptionFunction = ({isShowingOnButton}) => (
      <DSAccountSelectorOption
        account={account}
        hideIcon={hideIcons}
        isShowingOnButton={isShowingOnButton}
      />
    )
    optionsMap.set(key, optionFn)
  }

  if (linkNewAccount?.show) {
    optionsMap.set(LINK_NEW_ACCOUNT_MAP_KEY, DSAccountSelectorLinkNewAccount)
  }

  if (removeAccount?.show) {
    optionsMap.set(
      REMOVE_ACCOUNT_MAP_KEY,
      DSAccountSelectorRemoveAccountFactory(removeAccount.text),
    )
  }

  // If the selected account is no longer in the list, clear it
  useEffect(() => {
    if (value && value !== '' && !accounts.get(value)) {
      onAccountSelected?.(undefined)
    }
  }, [value, accounts, onAccountSelected])

  const noOtherValidAccounts =
    accounts.size === 0 || (accounts.size === 1 && !!value)

  const hasError = !!errorMessage

  return (
    <>
      <DSInputLabel
        className={classnames(
          classNamesProp?.label,
          hideLabel && styles.hiddenFormLabel,
        )}
        disabled={disabled}
        error={hasError}
        htmlFor={inputId}
        label={label}
        onClick={() => {
          buttonRef.current?.focus()
        }}
      />
      <div className={styles.accountSelectorWrapper}>
        <DSAccountSelectorBase
          disabled={disabled}
          selectButtonProps={{
            id: inputId,
            ref: buttonRef,
            errorMessageId: errorMessageId,
          }}
          classNames={{
            selectButtonWrapper: classnames(
              styles.selectButton,
              styles.selectButtonWrapper,
              disabled && styles.disabled,
              hasError && styles.error,
              classNamesProp?.wrapper,
            ),
            selectButtonWrapperPopoverIsOpen: styles.selectButtonPopoverIsOpen,
            selectButtonWrapperPopoverIsOpenAndEmpty:
              styles.selectButtonPopoverIsOpenButEmpty,
            selectButtonArrow: classnames(
              styles.arrowIcon,
              disabled && styles.arrowIconDisabled,
            ),
            popover: styles.popover,
            popoverIsEmpty: styles.popoverIsEmpty,
            option: styles.popoverOption,
          }}
          options={optionsMap}
          selectedOption={value}
          shouldSelect={s => {
            if (s === LINK_NEW_ACCOUNT_MAP_KEY) {
              linkNewAccount?.onLinkNewAccountSelected?.()
              return false
            }
            return true
          }}
          onSelection={s => {
            if (s === '') {
              // remove account
              onAccountSelected?.(undefined)
              return
            }
            const selected = accounts.get(s)
            if (selected) {
              onAccountSelected?.(selected)
            } else {
              console.error('Invalid account selected: ', s)
            }
          }}
          hideArrow={!!(noOtherValidAccounts || errorMessage)}
          renderSelectButton={({selectedOption}) => {
            const wrappedOption: React.ReactElement = (() => {
              const optionFn = selectedOption
                ? optionsMap.get(selectedOption)
                : undefined
              const defaultOption = (
                <div
                  key="select-account"
                  className={classnames(
                    sharedStyles.optionWrapper,
                    sharedStyles.buttonOptionWrapper,
                  )}
                >
                  <DSText tag="div" size="body-default" color="text-placeholder">
                    {noOtherValidAccounts
                      ? noAccountsMessage
                      : noSelectionMadeMessage}
                  </DSText>
                </div>
              )

              return optionFn
                ? optionFn({
                    selected: true,
                    isShowingOnButton: true,
                  })
                : defaultOption
            })()

            return (
              <>
                {wrappedOption}
                {hasError && errorMessageType === 'popover' && (
                  <DSInputPopoverError
                    id={errorMessageId}
                    popoverPosition="top"
                    classNames={{
                      wrapper: styles.errorPopoverWrapper,
                    }}
                    errorMessage={errorMessage}
                  />
                )}
              </>
            )
          }}
        />

        {hasError && errorMessageType === 'beneath' && (
          <DSDefaultInputError id={errorMessageId} className={styles.errorBeneath}>
            {errorMessage}
          </DSDefaultInputError>
        )}
      </div>
    </>
  )
}
