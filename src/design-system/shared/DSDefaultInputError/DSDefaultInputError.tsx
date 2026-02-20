import {Icon} from '@/components/ui/icon'
import DSText from '@/design-system/DSText/DSText'
import {colorNameToVar} from '@/design-system/tokens/colors/utils'
import {faTriangleExclamation} from '@/icons'
import {cn} from '@/lib/utils'
import * as React from 'react'
import styles from './DSDefaultInputError.module.css'

export interface DSDefaultInputErrorProps {
  children?: React.ReactNode

  className?: string

  /**
   * Required for accessibility. Generate a unique value with `React.useId()`
   * when the component may appear multiple times on a page.
   */
  id: string
}

const DSDefaultInputError = ({
  children,
  className,
  id,
}: DSDefaultInputErrorProps) => (
  <div className={cn(styles.defaultErrorContainer, className)}>
    <div className={styles.defaultErrorIconWrapper}>
      <Icon
        icon={faTriangleExclamation}
        className={styles.defaultErrorIcon}
        color={colorNameToVar('icon-error')}
      />
    </div>

    <DSText
      size="tiny"
      color="text-error"
      className={styles.defaultErrorMessage}
      id={id}
    >
      {children}
    </DSText>
  </div>
)

export default DSDefaultInputError
