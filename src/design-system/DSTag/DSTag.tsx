/**
 * Design System — Tag
 * Migrated from mercury-web/src/design-system/DSTag/
 */
import DSUnstyledButton from '@/design-system/DSButton/Subcomponents/DSUnstyledButton'
import DSText from '@/design-system/DSText/DSText'
import {faTimes as faTimesRegular} from '@fortawesome/pro-regular-svg-icons'
import {faTimes as faTimesSolid} from '@fortawesome/pro-solid-svg-icons'
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import classnames from 'classnames'
import {isNil} from 'ramda'
import React from 'react'
import styles from './DSTag.module.css'

type TMouseOrKeyboardEventHandler = (
  event: React.MouseEvent<HTMLElement> | React.KeyboardEvent<HTMLElement>,
) => void

export interface IDSTagProps {
  children?: React.ReactNode
  className?: string
  disabled?: boolean
  onClick?: TMouseOrKeyboardEventHandler
  onRemove?: TMouseOrKeyboardEventHandler
  style?: React.CSSProperties
  tag?: 'span' | 'div' | 'li' | 'p'
  truncateText?: boolean
  title?: string
}

function mergeRefs<T>(
  ...refs: Array<React.Ref<T> | undefined | null>
): React.RefCallback<T> {
  return value => {
    for (const ref of refs) {
      if (typeof ref === 'function') {
        ref(value)
      } else if (ref != null && 'current' in ref) {
        ref.current = value
      }
    }
  }
}

const DSTag = React.forwardRef<HTMLElement, IDSTagProps>(
  (
    {
      children,
      className,
      disabled,
      onClick,
      onRemove,
      style,
      title,
      tag: htmlTagToUse = 'span',
      truncateText = true,
    },
    ref,
  ) => {
    const tagRef = React.useRef<HTMLElement>(null)
    const mergedRef = mergeRefs(tagRef, ref)
    const isClickable = !isNil(onClick)
    const isClickableAndNotDisabled = isClickable && !disabled
    const isRemovable = !isNil(onRemove)
    const isRemovableAndNotDisabled = isRemovable && !disabled
    const isInteractiveAndNotDisabled = (isClickable || isRemovable) && !disabled

    const onRemoveTag: TMouseOrKeyboardEventHandler = e => {
      e.preventDefault()
      e.stopPropagation()
      onRemove?.(e)
    }

    const onTagClick: React.MouseEventHandler<HTMLElement> = e => {
      e.preventDefault()
      onClick?.(e)
    }

    const onTagKeyDown: React.KeyboardEventHandler<HTMLElement> = e => {
      switch (e.key) {
        case 'Enter':
        case ' ':
          if (isClickable) {
            e.preventDefault()
            onClick?.(e)
          }
          return
        case 'Backspace':
        case 'Delete':
          if (isRemovable) {
            onRemoveTag(e)
          }
          return
        case 'Escape':
          tagRef.current?.blur()
          return
        default:
          return
      }
    }

    const onRemoveButtonKeyDown: React.KeyboardEventHandler<HTMLElement> = e => {
      if (
        e.key === 'Enter' ||
        e.key === ' ' ||
        e.key === 'Backspace' ||
        e.key === 'Delete'
      ) {
        onRemoveTag(e)
      }
    }

    return React.createElement(htmlTagToUse, {
      children: (
        <>
          <DSText
            className={classnames(styles.tagText, truncateText && styles.limitWidth)}
            size="body-default"
          >
            {children}
          </DSText>

          {isRemovable && (
            <DSUnstyledButton
              aria-label="Remove Tag"
              className={styles.removeButton}
              disabled={disabled}
              onClick={isRemovableAndNotDisabled ? onRemoveTag : undefined}
              onKeyDown={
                isRemovableAndNotDisabled ? onRemoveButtonKeyDown : undefined
              }
              tabIndex={0}
            >
              <span className={styles.focusRing}>
                <FontAwesomeIcon
                  className={classnames(styles.xIcon, styles.nonHovered)}
                  icon={faTimesRegular}
                />
                <FontAwesomeIcon
                  className={classnames(styles.xIcon, styles.hovered)}
                  icon={faTimesSolid}
                />
              </span>
            </DSUnstyledButton>
          )}

          <div className={styles.tagBackground} style={style} />
        </>
      ),
      className: classnames(
        styles.tag,
        className,
        isClickable && styles.clickable,
        !isRemovable && styles.nonRemovable,
        disabled && styles.disabled,
      ),
      ref: mergedRef,
      onClick: isClickableAndNotDisabled ? onTagClick : undefined,
      onKeyDown: isInteractiveAndNotDisabled ? onTagKeyDown : undefined,
      role: isClickableAndNotDisabled ? 'button' : undefined,
      tabIndex: isClickableAndNotDisabled ? 0 : -1,
      style,
      title,
      'aria-disabled': disabled,
    })
  },
)

DSTag.displayName = 'DSTag'

export default DSTag
