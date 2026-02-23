import classnames from 'classnames'
import type React from 'react'
import styles from './DSModalButtonContainer.module.css'

export type ModalButtonLayoutStyle =
  | 'left-align'
  | 'right-align'
  | 'space-between'
  | 'center'

export interface IModalButtonContainerProps extends React.DetailedHTMLProps<
  React.HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
> {
  className?: string
  layoutStyle: ModalButtonLayoutStyle
  reverseOrderOnMobile?: boolean
}

const DSModalButtonContainer = ({
  layoutStyle,
  reverseOrderOnMobile,
  className,
  ...divProps
}: IModalButtonContainerProps) => {
  return (
    <div
      {...divProps}
      className={classnames(
        styles.container,
        styles[layoutStyle],
        reverseOrderOnMobile && styles.reverseOrderOnMobile,
        className,
      )}
    />
  )
}

export default DSModalButtonContainer
