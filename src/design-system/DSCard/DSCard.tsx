/**
 * Design System — Card
 * Migrated from mercury-web/src/design-system/DSCard/
 *
 * Removed analytics, router Link, and borderRadius token imports.
 * Link variant replaced with anchor tag.
 */
import classnames from 'classnames'
import React from 'react'
import styles from './DSCard.module.css'

type CardElement = HTMLDivElement | HTMLButtonElement | HTMLAnchorElement

type CardClickHandler = (event: React.MouseEvent<HTMLButtonElement>) => void

type BaseCardProps = {
  borderRadius?: 'large' | 'medium'
  children?: React.ReactNode
  className?: string
  style?: React.CSSProperties
  id?: string
  noHover?: boolean
  shadow?: boolean
  border?: boolean
  transparentBackground?: boolean
}

type ButtonCardProps = BaseCardProps & {
  onClick: CardClickHandler
}

type LinkCardProps = BaseCardProps & {
  href: string
}

type DivCardProps = BaseCardProps & {
  onClick?: never
  href?: never
}

export type TCardProps = ButtonCardProps | LinkCardProps | DivCardProps

const renderAsButton = (props: TCardProps): props is ButtonCardProps => {
  return 'onClick' in props && props.onClick != null
}

const renderAsLink = (props: TCardProps): props is LinkCardProps => {
  return 'href' in props && props.href != null
}

function setRef<T>(ref: React.Ref<T>, value: T | null) {
  if (typeof ref === 'function') {
    ref(value)
  } else if (ref != null && 'current' in ref) {
    ref.current = value
  }
}

const CardInternal = React.memo<
  TCardProps & {
    elementRef?: React.Ref<CardElement>
  }
>(props => {
  const {
    borderRadius = 'large',
    noHover,
    shadow = true,
    border = false,
    transparentBackground,
    className,
    children,
    elementRef,
    style,
    id,
  } = props

  const sharedClasses = classnames(
    styles[borderRadius],
    noHover && styles.noHover,
    shadow && styles.shadow,
    border && styles.border,
    !transparentBackground && styles.raisedBackground,
    className,
  )

  const refCb = React.useCallback(
    (el: CardElement | null) => {
      if (elementRef) {
        setRef(elementRef, el)
      }
    },
    [elementRef],
  )

  if (renderAsButton(props)) {
    return (
      <button
        ref={refCb}
        className={classnames(styles.buttonCard, sharedClasses)}
        style={style}
        id={id}
        type="button"
        onClick={props.onClick}
      >
        {children}
      </button>
    )
  }

  if (renderAsLink(props)) {
    return (
      <a
        ref={refCb}
        className={classnames(styles.linkCard, sharedClasses)}
        style={style}
        id={id}
        href={props.href}
      >
        {children}
      </a>
    )
  }

  return (
    <div ref={refCb} className={sharedClasses} style={style} id={id}>
      {children}
    </div>
  )
})

CardInternal.displayName = 'CardInternal'

const DSCard = React.forwardRef<CardElement, TCardProps>((props, ref) => (
  <CardInternal elementRef={ref} {...props} />
))

DSCard.displayName = 'DSCard'

export default DSCard
