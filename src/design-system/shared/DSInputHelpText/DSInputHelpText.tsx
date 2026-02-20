import DSText from '@/design-system/DSText/DSText'
import type {DSTextProps} from '@/design-system/DSText/DSText'
import {cn} from '@/lib/utils'
import styles from './DSInputHelpText.module.css'

export interface IDSInputHelpTextProps extends Pick<
  DSTextProps,
  'children' | 'className' | 'id'
> {
  disabled?: boolean
}

const DSInputHelpText = ({
  children,
  className,
  disabled,
  ...props
}: IDSInputHelpTextProps) => {
  return (
    <DSText
      className={cn(styles.helpText, disabled && styles.disabled, className)}
      size="tiny"
      {...props}
    >
      {children}
    </DSText>
  )
}

export default DSInputHelpText
