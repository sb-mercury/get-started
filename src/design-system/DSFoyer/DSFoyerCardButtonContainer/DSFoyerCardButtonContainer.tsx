/**
 * Design System -- DSFoyerCardButtonContainer
 * Migrated from mercury-web/src/design-system/DSFoyer/DSFoyerCardButtonContainer/
 *
 * Helps render 1-2 buttons on a DSFoyerCard. Handles:
 * 1. Button ordering (desktop: back left / forward right;
 *    mobile: forward on top / back below)
 * 2. Full-width buttons on mobile
 * 3. Top margin spacing
 */
import {useIsPortraitPhoneOrThinner} from '@/hooks/useMediaQuery'
import classnames from 'classnames'
import type React from 'react'
import styles from './DSFoyerCardButtonContainer.module.css'

interface IProps {
  classNames?: {wrapper?: string}

  /**
   * Render your forward button here. You must use the
   * provided CSS class on your button to ensure it is
   * full-width on mobile.
   */
  forwardButton: (fullWidthOnMobileButtonClassName: string) => React.ReactNode

  /**
   * Render your (optional) back button here. You must use
   * the provided CSS class on your button to ensure it is
   * full-width on mobile.
   */
  backButton?: (fullWidthOnMobileButtonClassName: string) => React.ReactNode

  noTopMargin?: boolean
}

export const DSFoyerCardButtonContainer = (props: IProps) => {
  const isMobile = useIsPortraitPhoneOrThinner()

  return (
    <div
      className={classnames(
        styles.dsFoyerButtonWrapper,
        props.noTopMargin && styles.noTopMargin,
        props.classNames?.wrapper,
      )}
    >
      {!isMobile && props.backButton?.(styles.fullWidthOnMobileButtonClassName)}
      {props.forwardButton(styles.fullWidthOnMobileButtonClassName)}
      {isMobile && props.backButton?.(styles.fullWidthOnMobileButtonClassName)}
    </div>
  )
}

export default DSFoyerCardButtonContainer
