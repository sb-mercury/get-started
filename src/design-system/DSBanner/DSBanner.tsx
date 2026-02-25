/**
 * Design System — Banner
 * Migrated from mercury-web/src/design-system/DSBanner/
 */
import DSText from '@/design-system/DSText/DSText'
import type {IconDefinition} from '@fortawesome/fontawesome-svg-core'
import {faCircleInfo} from '@fortawesome/pro-regular-svg-icons'
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import classnames from 'classnames'
import React from 'react'
import styles from './DSBanner.module.css'

export const bannerTypes = [
  'default',
  'important',
  'alert',
  'warning',
  'custom',
] as const

export type TDSBannerType = (typeof bannerTypes)[number]

export type TDSBannerProps = {
  text: React.ReactNode
  classNames?: {
    wrapper?: string
    icon?: string
  }
  icon?: IconDefinition | null
  type?: TDSBannerType
  noBorderRadius?: boolean
}

const DSBanner = React.forwardRef<HTMLDivElement, TDSBannerProps>(
  (
    {
      classNames,
      icon = faCircleInfo,
      text,
      type = 'default',
      noBorderRadius = false,
    },
    ref,
  ) => {
    const contentIsString = typeof text === 'string'

    return (
      <div
        className={classnames(
          styles.bannerDiv,
          type !== 'custom' && styles[type],
          noBorderRadius && styles.noBorderRadius,
          classNames?.wrapper,
        )}
        role="alert"
        ref={ref}
      >
        {icon && (
          <FontAwesomeIcon
            icon={icon}
            className={classnames(
              styles.bannerIcon,
              classNames?.icon ?? styles.infoCircle,
              type !== 'custom' && styles[`${type}-icon`],
            )}
          />
        )}

        {contentIsString ? (
          <DSText size="body-secondary" color="text-default">
            {text}
          </DSText>
        ) : (
          text
        )}
      </div>
    )
  },
)

DSBanner.displayName = 'DSBanner'

export default DSBanner
