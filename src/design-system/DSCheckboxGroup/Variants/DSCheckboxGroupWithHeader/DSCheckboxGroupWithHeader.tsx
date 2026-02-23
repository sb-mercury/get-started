import type {DSCheckboxProps} from '@/design-system/DSCheckbox/DSCheckbox'
import DSText from '@/design-system/DSText/DSText'
import DSDefaultInputError from '@/design-system/shared/DSDefaultInputError/DSDefaultInputError'
import classnames from 'classnames'
import React, {useId} from 'react'
import styles from './DSCheckboxGroupWithHeader.module.css'

export const SELECT_ALL_BUTTON_TEXT = 'Select All'
export const SELECT_NONE_BUTTON_TEXT = 'None'
export const DESELECT_ALL_BUTTON_TEXT = 'Deselect All'
export const INVERT_SELECTION_BUTTON_TEXT = 'Inverse'

const ControlsSeparator = () => (
  <DSText className={styles.controlSeparator} color="text-tertiary" size="tiny">
    /
  </DSText>
)

interface IControlButtonProps {
  label: string
  onClick: () => void
  className?: string
}

export const SelectionControlsButton = (props: IControlButtonProps) => (
  <button
    className={classnames(styles.controlButton, props.className)}
    onClick={() => props.onClick()}
    type="button"
  >
    <DSText color="text-link" size="tiny">
      {props.label}
    </DSText>
  </button>
)

interface ICheckboxGroupWithHeaderBaseProps extends Pick<
  DSCheckboxProps,
  'checkboxStyle'
> {
  classNames?: {
    group?: string
    header?: string
  }
  children?: React.ReactNode
  groupName: React.ReactNode
  /** @default false */
  hideHeader?: boolean
  errorMessage?: string
}

interface ICheckboxGroupWithHeaderNoninteractableProps extends ICheckboxGroupWithHeaderBaseProps {
  showControls: false
}

interface ICheckboxGroupWithHeaderInteractableProps extends ICheckboxGroupWithHeaderBaseProps {
  checkboxValues: boolean[]
  deselectAll: () => void
  deselectText?: string
  invertSelection?: () => void
  selectAll: () => void
  showControls: true
}

export type TCheckboxGroupWithHeaderProps =
  | ICheckboxGroupWithHeaderNoninteractableProps
  | ICheckboxGroupWithHeaderInteractableProps

const allSelected = (elements: boolean[]) => elements.every(element => element)
const noneSelected = (elements: boolean[]) => elements.every(element => !element)
const someSelected = (elements: boolean[]) =>
  elements.some(element => element) && elements.some(element => !element)

const DSCheckboxGroupWithHeader = (props: TCheckboxGroupWithHeaderProps) => {
  const {
    classNames,
    children,
    groupName,
    hideHeader = false,
    errorMessage,
    checkboxStyle,
  } = props

  const uniqueId = useId()
  const headerId = `checkbox_group_${
    typeof groupName === 'string'
      ? groupName.trim().replace(/\s/g, '-').toLowerCase()
      : uniqueId
  }`
  const blockStyle = checkboxStyle === 'block'
  const errorMessageId = `checkbox-group-errormessage-${uniqueId}`

  return (
    <fieldset
      aria-labelledby={headerId}
      className={classnames(
        styles.checkboxGroup,
        blockStyle && styles.blockCheckboxGroup,
        classNames?.group,
      )}
      aria-errormessage={errorMessageId}
      aria-invalid={!!errorMessage || undefined}
    >
      <div
        className={classnames(
          styles.checkboxGroupHeader,
          blockStyle && styles.blockCheckboxGroupHeader,
          classNames?.header,
          hideHeader && styles.screenReaderOnly,
        )}
      >
        <legend>
          <DSText
            color={errorMessage ? 'text-error' : 'text-secondary'}
            id={headerId}
            size="tiny"
          >
            {groupName}
          </DSText>
        </legend>

        {props.showControls && !blockStyle && (
          <div className={styles.headerControls}>
            {noneSelected(props.checkboxValues) && (
              <SelectionControlsButton
                label={SELECT_ALL_BUTTON_TEXT}
                onClick={props.selectAll}
              />
            )}

            {allSelected(props.checkboxValues) && (
              <SelectionControlsButton
                label={props.deselectText ?? DESELECT_ALL_BUTTON_TEXT}
                onClick={props.deselectAll}
              />
            )}

            {someSelected(props.checkboxValues) && (
              <>
                <SelectionControlsButton
                  label={SELECT_ALL_BUTTON_TEXT}
                  onClick={props.selectAll}
                />
                {props.invertSelection !== undefined && (
                  <>
                    <ControlsSeparator />
                    <SelectionControlsButton
                      label={INVERT_SELECTION_BUTTON_TEXT}
                      onClick={props.invertSelection}
                    />
                  </>
                )}
                <ControlsSeparator />
                <SelectionControlsButton
                  label={SELECT_NONE_BUTTON_TEXT}
                  onClick={props.deselectAll}
                />
              </>
            )}
          </div>
        )}
      </div>
      {blockStyle ? (
        <>
          <div className={styles.blockGroupWrapper}>{children}</div>
          {errorMessage && (
            <DSDefaultInputError id={errorMessageId} className={styles.errorMessage}>
              {errorMessage}
            </DSDefaultInputError>
          )}
        </>
      ) : (
        children
      )}
    </fieldset>
  )
}

DSCheckboxGroupWithHeader.displayName = 'DSCheckboxGroupWithHeader'

export default DSCheckboxGroupWithHeader
