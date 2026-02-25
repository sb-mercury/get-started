import DSUnstyledButton from '@/design-system/DSButton/Subcomponents/DSUnstyledButton'
import DSText from '@/design-system/DSText/DSText'
import {faCaretDown} from '@fortawesome/pro-solid-svg-icons'
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import classnames from 'classnames'
import React from 'react'
import styles from './DSExpandable.module.css'

const EXPANDABLE_ANIMATION_DURATION = 350
const EXPANDABLE_ANIMATION_DURATION_MS = `${EXPANDABLE_ANIMATION_DURATION}ms`

type TIconPosition = 'left' | 'right'

type TExpandableLabelSize =
  | 'title-secondary'
  | 'body-default'
  | 'body-secondary'
  | 'tiny'

export interface TDSExpandableProps {
  classNames?: {
    wrapper?: string
    button?: string
    content?: string
  }
  children: React.ReactNode
  label: React.ReactNode
  expandedLabel?: React.ReactNode
  labelSize?: TExpandableLabelSize
  extraLabel?: React.ReactNode
  initiallyOpen?: boolean
  onToggle?: (isOpen: boolean) => void
  disabled?: boolean
  iconProps?: {
    placement?: TIconPosition
  }
}

const DSExpandable = ({
  classNames,
  children,
  extraLabel,
  initiallyOpen = false,
  label,
  expandedLabel,
  labelSize = 'body-default',
  onToggle,
  disabled,
  iconProps = {placement: 'left'},
}: TDSExpandableProps) => {
  const shouldAnimateRef = React.useRef<boolean>(false)
  const maxHeightRef = React.useRef<number>(0)
  const contentRef = React.useRef<HTMLDivElement>(null)
  const animationTimeoutIdRef =
    React.useRef<ReturnType<typeof setTimeout>>(undefined)
  const onToggleRef = React.useRef<((isOpen: boolean) => void) | undefined>(
    undefined,
  )

  const uuid = React.useId()

  React.useEffect(() => {
    onToggleRef.current = onToggle
  }, [onToggle])

  const [open, setOpen] = React.useState(initiallyOpen)
  const [requestedOpenState, setRequestedOpenState] = React.useState(initiallyOpen)
  const isOpen = open || requestedOpenState

  const [isOpenAnimationComplete, setIsOpenAnimationComplete] =
    React.useState(initiallyOpen)

  React.useLayoutEffect(() => {
    const node = contentRef.current

    if (node) {
      node.style.animationDuration = '0s'
      const {height} = node.getBoundingClientRect()
      maxHeightRef.current = height

      if (shouldAnimateRef.current) {
        node.style.animationDuration = EXPANDABLE_ANIMATION_DURATION_MS
      }
    }

    setOpen(requestedOpenState)
    onToggleRef.current?.(requestedOpenState)
  }, [requestedOpenState])

  React.useEffect(() => {
    if (isOpen) {
      animationTimeoutIdRef.current = setTimeout(
        () => setIsOpenAnimationComplete(true),
        EXPANDABLE_ANIMATION_DURATION,
      )
    } else {
      setIsOpenAnimationComplete(false)
    }

    return () => {
      if (animationTimeoutIdRef.current) {
        clearTimeout(animationTimeoutIdRef.current)
      }
    }
  }, [isOpen])

  React.useEffect(() => {
    if (disabled && isOpen) {
      setRequestedOpenState(false)
    }
  }, [disabled, isOpen])

  const contentIsTextOnly = React.useMemo(() => {
    const childrenArray = React.Children.toArray(children)
    return (
      childrenArray.length === 1 &&
      (typeof childrenArray[0] === 'string' || typeof childrenArray[0] === 'number')
    )
  }, [children])

  const handleClick = () => {
    if (disabled) {
      return
    }
    shouldAnimateRef.current = true
    setRequestedOpenState(prevState => !prevState)
  }

  const icon = (
    <FontAwesomeIcon icon={faCaretDown} className={styles.caret} aria-hidden />
  )

  return (
    <div
      className={classnames(
        styles.expandable,
        shouldAnimateRef.current && styles.animated,
        isOpen && styles.open,
        isOpenAnimationComplete && styles.openAnimationComplete,
        classNames?.wrapper,
        disabled && styles.disabled,
      )}
    >
      <DSUnstyledButton
        className={classnames(
          styles.labelButton,
          !!extraLabel && styles.hasExtraLabel,
          classNames?.button,
        )}
        aria-expanded={isOpen}
        aria-controls={uuid}
        disabled={disabled}
        onClick={handleClick}
        type="button"
      >
        <DSText size={labelSize} color="text-secondary" className={styles.label}>
          {iconProps.placement === 'left' && icon}
          {isOpen && expandedLabel ? expandedLabel : label}
          {iconProps.placement === 'right' && icon}
        </DSText>
        {extraLabel && (
          <DSText
            size={labelSize}
            color="text-secondary"
            className={styles.extraLabel}
          >
            {extraLabel}
          </DSText>
        )}
      </DSUnstyledButton>
      <div
        className={classnames(styles.content, classNames?.content)}
        data-open={isOpen}
        id={uuid}
        style={Object.assign(
          {
            animationDuration: EXPANDABLE_ANIMATION_DURATION_MS,
          },
          {
            '--expandable-content-height': `${maxHeightRef.current}px`,
            '--expandable-animation-duration': EXPANDABLE_ANIMATION_DURATION_MS,
          },
        )}
        ref={contentRef}
      >
        {contentIsTextOnly ? (
          <DSText
            size="body-secondary"
            color="text-default"
            className={styles.textOnlyContent}
          >
            {children}
          </DSText>
        ) : (
          children
        )}
      </div>
    </div>
  )
}

DSExpandable.displayName = 'DSExpandable'

export default DSExpandable
