/**
 * Design System - Segmented Control
 */
import DSText from '@/design-system/DSText/DSText'
import classnames from 'classnames'
import React from 'react'
import styles from './DSSegmentedControl.module.css'

export type TDSSegmentedControlOptions<T extends string = string> = Record<
  T,
  IDSSegmentedControlSegment
>

export interface IDSSegmentedControlSegment {
  /** Content for the segment button. */
  content:
    | string
    | {
        /** Icon to render inside the option. */
        icon: React.ReactNode
        /** Hidden text for assistive tech users. */
        accessibilityText: string
      }

  /** Handler fired when this segment is selected. */
  onClick: (event: React.SyntheticEvent<HTMLElement, Event>) => void
}

export interface IDSSegmentedControlProps {
  /**
   * Which option from the `segments` prop is selected.
   * Should be passed by reference from the same `segments` array.
   */
  selectedSegment: IDSSegmentedControlSegment

  /** List of options to display. */
  segments: IDSSegmentedControlSegment[]

  /**
   * The control's label, displayed above the control.
   */
  label: string

  /**
   * When true, the label is visibly hidden but remains in the DOM for
   * assistive technologies.
   * @default false
   */
  labelHidden?: boolean

  /**
   * When true, disables interaction and applies a disabled visual style.
   * @default false
   */
  disabled?: boolean

  /**
   * Sets the segmented control size.
   * @default 'large'
   */
  size?: 'small' | 'large'
}

/**
 * A linear set of two or more segments, each functioning as a button.
 * Recommended for 2-4 options.
 */
const DSSegmentedControl = ({
  segments,
  selectedSegment,
  label,
  labelHidden = false,
  disabled = false,
  size = 'large',
}: IDSSegmentedControlProps) => {
  const onClick = (event: React.MouseEvent<HTMLButtonElement>, index: number) => {
    const segment = segments[index]
    if (segment) {
      segment.onClick(event)
    }
  }

  const selectedIndex = segments.indexOf(selectedSegment)

  return (
    <>
      <DSText
        color="text-secondary"
        size="label"
        tag="legend"
        className={classnames(styles.label, labelHidden && styles.hidden)}
      >
        {label}
      </DSText>

      <div
        className={classnames(
          styles.container,
          disabled && styles.disabled,
          styles[size],
        )}
      >
        {segments.map((option, index) => (
          // No unique keys available so fall back to index.
          // eslint-disable-next-line react/no-array-index-key
          <div className={styles.buttonWithDivider} key={index}>
            <button
              className={classnames(
                styles.segment,
                option === selectedSegment && styles.selected,
                index === 0 && styles.first,
                index === segments.length - 1 && styles.last,
              )}
              onClick={event => onClick(event, index)}
              tabIndex={option === selectedSegment ? -1 : undefined}
              disabled={disabled}
              type="button"
            >
              {typeof option.content === 'string' ? (
                <DSText size="body-default">{option.content}</DSText>
              ) : (
                <>
                  <DSText size="body-default" className={styles.hidden}>
                    {option.content.accessibilityText}
                  </DSText>
                  {option.content.icon}
                </>
              )}
            </button>
            {index !== selectedIndex &&
              index !== selectedIndex - 1 &&
              index < segments.length - 1 && (
                <div aria-hidden className={styles.divider} />
              )}
          </div>
        ))}
      </div>
    </>
  )
}

DSSegmentedControl.displayName = 'DSSegmentedControl'

export default DSSegmentedControl
