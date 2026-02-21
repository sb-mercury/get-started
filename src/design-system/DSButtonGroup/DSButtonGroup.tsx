/**
 * Design System — ButtonGroup
 * Migrated from mercury-web/src/design-system/DSButtonGroup/
 *
 * Simple grid wrapper for grouping buttons horizontally or vertically.
 */
import {cn} from '@/lib/utils'
import React from 'react'
import styles from './DSButtonGroup.module.css'

type TButtonGroupDirection = 'horizontal' | 'vertical'

export interface IButtonGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  direction?: TButtonGroupDirection
}

const DSButtonGroup = ({direction, ...divProps}: IButtonGroupProps) => {
  return (
    <div
      {...divProps}
      className={cn(
        divProps.className,
        styles.buttonGroup,
        styles[direction ?? 'horizontal'],
      )}
    >
      {divProps.children}
    </div>
  )
}

DSButtonGroup.displayName = 'DSButtonGroup'

export default DSButtonGroup
