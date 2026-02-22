/**
 * Design System - Text Area Component
 * https://mercury.design/system?p=input-textarea
 */
import DSText from '@/design-system/DSText/DSText'
import DSDefaultInputError from '@/design-system/shared/DSDefaultInputError/DSDefaultInputError'
import DSInputLabel from '@/design-system/shared/DSInputLabel/DSInputLabel'
import DSInputPopoverError from '@/design-system/shared/DSInputPopoverError/DSInputPopoverError'
import type {TDSSemanticColorName} from '@/design-system/tokens/colors/semantic'
import {colorNameToVar} from '@/design-system/tokens/colors/utils'
import classnames from 'classnames'
import {isNil} from 'ramda'
import React, {
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import styles from './DSTextArea.module.css'

const DEFAULT_MIN_ROWS = 2
const DEFAULT_MAX_ROWS = 4
/**
 * When the textarea is focused, the wrapper div's bottom border disappears,
 * and is replaced by a 1px colored margin, and margin is not counted when
 * calculating element height. To fix the lack of 1px, the div is padded with
 * 1px bottom padding when textarea is focused, so the total extra height
 * includes top & bottom padding size, top border size, and bottom padding
 * size: 8 + 8 + 1 + 1 = 18
 */
const PADDING_AND_BORDER_SIZE_PX = 18

type TAcceptedAttributesForInput = Pick<
  React.TextareaHTMLAttributes<HTMLTextAreaElement>,
  | 'id'
  | 'name'
  | 'value'
  | 'placeholder'
  | 'className'
  | 'autoComplete'
  | 'autoFocus'
  | 'disabled'
  | 'onBlur'
  | 'onFocus'
  | 'onKeyDown'
  | 'onChange'
  | 'readOnly'
  | 'aria-describedby'
  | 'aria-errormessage'
  | 'aria-invalid'
>

type TErrorMessageType = 'popover' | 'default'

type TFillHeightOptions = {
  /**
   * If `fill-height` is set, the Text Area will fill the height of its
   * parent container. This will ignore all row-based sizing behavior and
   * turn off autoresizing.
   */
  sizing: 'fill-height'
}

type TRowBasedOptions = {
  /** This is the default height option (based on number of rows of text). */
  sizing: 'row'

  /**
   * Whether this component should automatically vertically resize.
   *
   * If `true`, it grows and shrinks between `minRows` and `maxRows` as you
   * type lines of text. It cannot expand beyond `maxRows` — if more lines of
   * text are entered, a vertical scrollbar will appear.
   *
   * If `false`, the TextArea will have fixed vertical size equal to
   * `minRows`.
   *
   * @default true
   */
  autoresize?: boolean

  /**
   * Maximum number of rows of text to display.
   * @default 4
   */
  maxRows?: number

  /**
   * Minimum number of rows of text to display.
   * @default 2
   */
  minRows?: number
}

type TDSTextAreaSizingOptions = TFillHeightOptions | TRowBasedOptions

type TProgressBarOptions = {
  /**
   * When true, displays the progress bar at the bottom of the TextArea.
   * @default false
   */
  enabled?: boolean

  /** Character limit for progress bar display. */
  characterLimit: number

  classNames?: {
    /** Class applied to the progress bar `div`. */
    progressBar?: string
    /** Class applied to the progress bar track `div`. */
    progressBarTrack?: string
  }
}

const DEFAULT_SIZING: TDSTextAreaSizingOptions['sizing'] = 'row'

const DEFAULT_ROW_OPTIONS: TRowBasedOptions = {
  sizing: 'row',
  autoresize: true,
  minRows: DEFAULT_MIN_ROWS,
  maxRows: DEFAULT_MAX_ROWS,
}

const DEFAULT_FILL_HEIGHT_OPTIONS: TFillHeightOptions = {
  sizing: 'fill-height',
}

const DEFAULT_PROGRESS_PROPS: TDSTextAreaProps['progressBarProps'] = {
  enabled: false,
  characterLimit: Infinity,
  classNames: {},
}

const defaultSizingOptionsByType: Record<
  TDSTextAreaSizingOptions['sizing'],
  TDSTextAreaSizingOptions
> = {
  row: DEFAULT_ROW_OPTIONS,
  'fill-height': DEFAULT_FILL_HEIGHT_OPTIONS,
}

/**
 * Clone a textarea for row-height measurement. Uses the native `cloneNode`
 * so the clone inherits all attributes and CSS-module classes of the
 * original, then hides it from layout.
 */
const cloneTextareaForMeasurement = (
  source: HTMLTextAreaElement,
): HTMLTextAreaElement => {
  const clone = source.cloneNode(true) as HTMLTextAreaElement
  clone.style.position = 'absolute'
  clone.style.visibility = 'hidden'
  clone.style.padding = '0'
  return clone
}

export type TDSTextAreaProps = TAcceptedAttributesForInput & {
  /** Error message to display below the TextArea. */
  errorMessage?: string

  /**
   * Whether the error message should display as `DSDefaultInputError` or
   * `DSInputPopoverError`.
   * @default 'default'
   */
  errorMessageType?: TErrorMessageType

  /**
   * Options to change the default sizing behavior.
   *
   * By default, the textarea takes up a minimum of 2 and maximum of 4 text
   * rows, and autoscales within those bounds to fit the text.
   *
   * @default {sizing: 'row'}
   */
  sizingOptions?: TDSTextAreaSizingOptions

  /**
   * Label to display above the input. Also used for `aria-label` when
   * `labelHidden` is `true`.
   */
  label: string

  /**
   * Visually hides the label but keeps it in the DOM for accessibility.
   * @default false
   */
  labelHidden?: boolean

  /**
   * Helper text displayed just below the TextArea. If there is also an
   * `errorMessage`, only the error will display.
   */
  helpText?: string | React.ReactNode

  /**
   * The controlled value. When set, you must also pass `onChange`.
   */
  value?: string

  /** Element to focus when Enter is pressed (without Shift). */
  focusOnEnter?: HTMLElement | null

  /** Optional ref for the underlying `<textarea>`. */
  inputRef?: React.Ref<HTMLTextAreaElement | null>

  /** Enables a progress bar indicating proximity to a character limit. */
  progressBarProps?: TProgressBarOptions
}

type TMinMaxHeightState = Pick<React.CSSProperties, 'minHeight' | 'maxHeight'>

/**
 * A multiline plaintext input. Usable as either a controlled or uncontrolled
 * input. By default, will vertically auto-size to fit the provided text,
 * within the bounds of `minRows` and `maxRows`.
 */
const DSTextArea = ({
  className,
  errorMessage,
  errorMessageType = 'default',
  focusOnEnter,
  helpText,
  id,
  inputRef,
  label,
  labelHidden = false,
  onChange,
  onKeyDown: propsOnKeyDown,
  placeholder,
  sizingOptions: sizingOptionsFromProps,
  value,
  progressBarProps,
  ...htmlTextAreaProps
}: TDSTextAreaProps) => {
  const errorMessagePresent = !isNil(errorMessage)
  const shouldDisplayPopoverError =
    errorMessagePresent && errorMessageType === 'popover'
  const shouldDisplayDefaultError =
    errorMessagePresent && errorMessageType === 'default'
  const shouldDisplayHelpText = !shouldDisplayDefaultError && !isNil(helpText)

  const helpTextColor: TDSSemanticColorName = htmlTextAreaProps.disabled
    ? 'text-disabled'
    : 'text-tertiary'

  const textareaRef = useRef<HTMLTextAreaElement>(null)
  useImperativeHandle<HTMLTextAreaElement | null, HTMLTextAreaElement | null>(
    inputRef,
    () => textareaRef.current,
  )
  const textareaWrapperRef = useRef<HTMLDivElement>(null)

  // Default to row sizing if no sizing options are supplied, and provide
  // defaults for any options type that weren't provided.
  const sizingOptionsType = sizingOptionsFromProps?.sizing ?? DEFAULT_SIZING
  const sizingOptions = {
    ...defaultSizingOptionsByType[sizingOptionsType],
    ...sizingOptionsFromProps,
  }

  const minRows =
    sizingOptions.sizing === 'row' &&
    !isNil(sizingOptions.minRows) &&
    sizingOptions.minRows > 0
      ? sizingOptions.minRows
      : DEFAULT_MIN_ROWS
  const maxRows =
    sizingOptions.sizing === 'row' &&
    !isNil(sizingOptions.maxRows) &&
    sizingOptions.maxRows > minRows
      ? sizingOptions.maxRows
      : DEFAULT_MAX_ROWS

  const shouldFillHeight = sizingOptions.sizing === 'fill-height'
  const shouldAutoresize = sizingOptions.sizing === 'row' && sizingOptions.autoresize

  const [minMaxHeight, setMinMaxHeight] = useState<TMinMaxHeightState>({
    minHeight: undefined,
    maxHeight: undefined,
  })

  // valueToDisplay is the single source of text to be displayed, combining
  // both controlled & uncontrolled usage
  const [valueToDisplay, setValueToDisplay] = useState(isNil(value) ? '' : value)

  const {
    enabled: progressBarEnabled,
    characterLimit: progressBarCharLimit,
    classNames: progressBarClassnames,
  } = progressBarProps ?? DEFAULT_PROGRESS_PROPS

  const shouldAnnounceCharacterLimit = progressBarCharLimit !== Infinity

  const remainingCharacters = shouldAnnounceCharacterLimit
    ? progressBarCharLimit - valueToDisplay.length
    : null

  const characterLimitAnnouncement = shouldAnnounceCharacterLimit
    ? remainingCharacters != null && remainingCharacters >= 0
      ? `You have ${remainingCharacters} characters remaining.`
      : 'You have reached the maximum character count.'
    : null

  const progressPercentage = (valueToDisplay.length / progressBarCharLimit) * 100
  const progressColor =
    progressPercentage <= 80
      ? colorNameToVar('text-success')
      : progressPercentage <= 100
        ? colorNameToVar('text-warning')
        : colorNameToVar('text-error')

  // Calculate row-based min/max height via a hidden clone of the textarea.
  useLayoutEffect(() => {
    const textarea = textareaRef.current
    if (!textarea || shouldFillHeight) {
      return
    }

    // Skip if the textarea isn't displayed (offsetParent is null and
    // clientHeight is 0 for hidden elements)
    const isDisplayed = !(
      isNil(textarea.offsetParent) && textarea.clientHeight === 0
    )
    if (!isDisplayed) {
      return
    }

    const hiddenClone = cloneTextareaForMeasurement(textarea)
    textarea.parentNode?.insertBefore(hiddenClone, textarea)

    hiddenClone.rows = minRows
    const minHeight = hiddenClone.clientHeight
    hiddenClone.rows = maxRows
    const maxHeight = hiddenClone.clientHeight

    hiddenClone.remove()

    setMinMaxHeight({
      minHeight: minHeight + PADDING_AND_BORDER_SIZE_PX,
      maxHeight:
        (shouldAutoresize ? maxHeight : minHeight) + PADDING_AND_BORDER_SIZE_PX,
    })
  }, [minRows, maxRows, shouldAutoresize, shouldFillHeight])

  useEffect(() => {
    // CSS-grid autoresize trick: https://codepen.io/shshaw/pen/bGNJJBE
    if (textareaWrapperRef.current) {
      textareaWrapperRef.current.dataset.value = valueToDisplay
    }
  }, [valueToDisplay, shouldFillHeight])

  useEffect(() => {
    // Sync controlled value
    if (!isNil(value)) {
      setValueToDisplay(value)
    }
  }, [value])

  const generatedId = React.useId()
  const uniqueId = useMemo(() => id ?? generatedId, [id, generatedId])

  const helpTextId = `${uniqueId}-helptext`
  const errorMessageId = `${uniqueId}-errormessage`
  const characterLimitId = `${uniqueId}-characterLimit`

  const ariaDescribedbyIds =
    [
      shouldAnnounceCharacterLimit && characterLimitId,
      shouldDisplayHelpText && helpTextId,
    ]
      .filter(Boolean)
      .join(' ') || undefined

  const onTextareaChanged = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    // Uncontrolled: update local state
    if (isNil(value)) {
      setValueToDisplay(e.target.value)
    }
    onChange?.(e)
  }

  const onKeyDown = (keyEvent: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (keyEvent.isPropagationStopped()) {
      return
    }

    propsOnKeyDown?.(keyEvent)

    if (keyEvent.key === 'Enter' && !keyEvent.shiftKey && focusOnEnter) {
      focusOnEnter.focus()
    }
  }

  return (
    <div
      className={classnames(
        styles.textareaBoundingWrapper,
        errorMessagePresent && styles.error,
        htmlTextAreaProps.disabled && styles.disabled,
        shouldFillHeight && styles.fillHeight,
        className,
      )}
    >
      <DSInputLabel
        className={classnames(styles.label, labelHidden && styles.visuallyHidden)}
        disabled={htmlTextAreaProps.disabled}
        error={errorMessagePresent}
        htmlFor={uniqueId}
        label={label}
      />

      <div
        className={classnames(
          styles.textareaProgressWrapper,
          shouldFillHeight && styles.fillHeight,
        )}
        style={shouldFillHeight ? undefined : minMaxHeight}
      >
        {shouldAnnounceCharacterLimit && (
          <div
            id={characterLimitId}
            aria-live="polite"
            className={styles.visuallyHidden}
          >
            {characterLimitAnnouncement}
          </div>
        )}
        {progressBarEnabled && (
          <>
            <div
              className={classnames(
                styles.progressBarTrack,
                progressBarClassnames?.progressBarTrack,
              )}
            />
            <div
              className={classnames(
                styles.progressBar,
                progressPercentage > 100 && styles.error,
                progressBarClassnames?.progressBar,
              )}
              style={{
                width: progressPercentage < 100 ? `${progressPercentage}%` : '100%',
                backgroundColor: progressColor,
              }}
            />
          </>
        )}
        <div
          className={classnames(
            styles.textareaWrapper,
            errorMessagePresent && styles.error,
            progressBarEnabled && styles.textareaWrapperWithProgressBar,
          )}
          style={shouldFillHeight ? undefined : minMaxHeight}
          ref={textareaWrapperRef}
        >
          <textarea
            {...htmlTextAreaProps}
            id={uniqueId}
            onChange={onTextareaChanged}
            ref={textareaRef}
            className={styles.textarea}
            placeholder={placeholder}
            rows={shouldFillHeight ? undefined : minRows}
            value={value}
            onKeyDown={onKeyDown}
            aria-invalid={errorMessagePresent}
            aria-errormessage={errorMessagePresent ? errorMessageId : undefined}
            aria-describedby={ariaDescribedbyIds}
          />
        </div>
      </div>

      {shouldDisplayPopoverError && (
        <DSInputPopoverError
          classNames={{wrapper: styles.popoverError}}
          errorMessage={errorMessage}
          popoverPosition="top"
          id={errorMessageId}
        />
      )}

      {shouldDisplayDefaultError && (
        <DSDefaultInputError className={styles.defaultError} id={errorMessageId}>
          {errorMessage}
        </DSDefaultInputError>
      )}

      {shouldDisplayHelpText && (
        <DSText
          tag="p"
          size="tiny"
          color={helpTextColor}
          className={styles.helpText}
          id={helpTextId}
        >
          {helpText}
        </DSText>
      )}
    </div>
  )
}

DSTextArea.displayName = 'DSTextArea'

export default DSTextArea
