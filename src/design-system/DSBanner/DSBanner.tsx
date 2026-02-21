/**
 * Design System — Banner
 * Migrated from mercury-web/src/design-system/DSBanner/
 *
 * Replaced FontAwesomeIcon with Icon component.
 */
import {Icon} from '@/components/ui/icon'
import DSText from '@/design-system/DSText/DSText'
import {faCircleInfo} from '@/icons'
import {cn} from '@/lib/utils'
import type {IconDefinition} from '@fortawesome/fontawesome-svg-core'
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
        className={cn(
          styles.bannerDiv,
          type !== 'custom' && styles[type],
          noBorderRadius && styles.noBorderRadius,
          classNames?.wrapper,
        )}
        role="alert"
        ref={ref}
      >
        {icon && (
          <Icon
            icon={icon}
            className={cn(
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
