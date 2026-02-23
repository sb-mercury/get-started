import type {DSCheckboxProps} from '@/design-system/DSCheckbox/DSCheckbox'
import DSCheckbox from '@/design-system/DSCheckbox/DSCheckbox'
import DSText from '@/design-system/DSText/DSText'
import DSDefaultInputError from '@/design-system/shared/DSDefaultInputError/DSDefaultInputError'
import classnames from 'classnames'
import React, {useId} from 'react'
import styles from './DSCheckboxGroup.module.css'

/** Complex option with label + optional disabled. */
export type TDSCheckboxGroupOptionProps = Required<Pick<DSCheckboxProps, 'label'>> &
  Pick<DSCheckboxProps, 'disabled'>

/** Simple string label or complex option. */
export type TDSCheckboxGroupOption = string | TDSCheckboxGroupOptionProps

export type TDSCheckboxGroupOptions<
  EnumType extends string,
  OptionType extends TDSCheckboxGroupOption = TDSCheckboxGroupOption,
> = Record<EnumType, OptionType>

export interface IDSCheckboxGroupProps<EnumType extends string> extends Pick<
  DSCheckboxProps,
  'checkboxStyle' | 'fillContainer'
> {
  /** Allow deselecting an already-selected checkbox. @default true */
  allowDeselection?: boolean
  classNames?: {
    wrapper?: string
    innerWrapper?: string
  }
  /** @default false */
  disabled?: boolean
  errorMessage?: string
  groupLabel: React.ReactNode
  hideLabel?: boolean
  /** @default 'column' */
  layout?: 'column' | 'row' | 'none'
  onChange: (selected: Set<EnumType>) => void
  options: TDSCheckboxGroupOptions<EnumType>
  renderCustomCheckboxes?: (
    option: DSCheckboxProps,
    key: EnumType,
    index: number,
  ) => React.ReactNode
  selected: Set<EnumType>
  selectionLimit?: number
}

const DSCheckboxGroup = <EnumType extends string>({
  allowDeselection = true,
  classNames,
  checkboxStyle = 'default',
  disabled,
  errorMessage,
  fillContainer,
  groupLabel,
  hideLabel = false,
  layout = 'column',
  onChange,
  options,
  renderCustomCheckboxes,
  selected,
  selectionLimit,
}: IDSCheckboxGroupProps<EnumType>) => {
  const uniqueId = useId()
  const blockStyle = checkboxStyle === 'block'
  const columnLayout = layout === 'column'
  const rowLayout = layout === 'row'
  const noLayout = layout === 'none'

  const errorMessageId = `ds-checkbox-group-errormessage-${uniqueId}`

  // Inline toggle logic (replaces ToggleGroup component)
  const makeSelection = (item: EnumType) => {
    const newSet = new Set(selected)
    const isRemoving = newSet.has(item)

    if (
      selectionLimit !== undefined &&
      selected.size >= selectionLimit &&
      !isRemoving
    ) {
      // At capacity and trying to add — block
      return
    }

    if (isRemoving) {
      if (allowDeselection) {
        newSet.delete(item)
        onChange(newSet)
      }
    } else {
      newSet.add(item)
      onChange(newSet)
    }
  }

  const isSelected = (item: EnumType) => selected.has(item)

  const renderCheckbox =
    renderCustomCheckboxes ??
    ((checkboxProps: DSCheckboxProps, key: string) => (
      <DSCheckbox key={key} {...checkboxProps} />
    ))

  return (
    <fieldset
      className={classnames(!noLayout && styles.outerWrapper, classNames?.wrapper)}
      disabled={disabled}
      aria-errormessage={errorMessageId}
      aria-invalid={!!errorMessage || undefined}
    >
      <DSText
        color="text-secondary"
        size="label"
        tag="legend"
        className={classnames(
          !noLayout && styles.legend,
          hideLabel && styles.hidden,
          errorMessage && styles.error,
        )}
      >
        {groupLabel}
      </DSText>

      <div
        className={classnames(
          !noLayout && styles.innerWrapper,
          columnLayout && styles.columnLayout,
          rowLayout && blockStyle && styles.rowLayout,
          classNames?.innerWrapper,
        )}
      >
        {(Object.keys(options) as EnumType[]).map((optionName, index) => {
          const option = options[optionName]
          const isSimple = typeof option === 'string'
          const label = isSimple ? {content: option} : option.label
          const optionDisabled = isSimple ? undefined : option.disabled

          return renderCheckbox(
            {
              checkboxStyle,
              label,
              checked: isSelected(optionName),
              disabled: optionDisabled || disabled,
              onClick: () => makeSelection(optionName),
              fillContainer,
            },
            optionName,
            index,
          )
        })}
      </div>

      {errorMessage && (
        <DSDefaultInputError id={errorMessageId} className={styles.errorMessage}>
          {errorMessage}
        </DSDefaultInputError>
      )}
    </fieldset>
  )
}

DSCheckboxGroup.displayName = 'DSCheckboxGroup'

export default DSCheckboxGroup
