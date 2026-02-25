import type {TBaseSpacingTokenName} from '@/design-system/tokens/spacing'
import classnames from 'classnames'
import type {CSSProperties, ElementType, HTMLAttributes, ReactNode} from 'react'
import React from 'react'
import styles from './DSFlex.module.css'

export interface DSFlexProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType
  children?: ReactNode
  className?: string
  justifyContent?: CSSProperties['justifyContent']
  alignItems?: CSSProperties['alignItems']
  flexDirection?: CSSProperties['flexDirection']
  flexWrap?: CSSProperties['flexWrap']
  gap?: TBaseSpacingTokenName
}

const DSFlex = React.forwardRef<HTMLElement, DSFlexProps>(
  (
    {
      as: Component = 'div',
      children,
      className,
      justifyContent,
      alignItems,
      flexDirection,
      flexWrap,
      gap,
      ...rest
    },
    ref,
  ) => {
    const flexClasses = classnames(
      styles.flex,
      justifyContent && styles[`justifyContent-${justifyContent}`],
      alignItems && styles[`alignItems-${alignItems}`],
      flexDirection && styles[`flexDirection-${flexDirection}`],
      flexWrap && styles[`flexWrap-${flexWrap}`],
      gap && styles[`gap-${gap}`],
      className,
    )

    return (
      <Component ref={ref} className={flexClasses} {...rest}>
        {children}
      </Component>
    )
  },
)

DSFlex.displayName = 'DSFlex'

export default DSFlex
