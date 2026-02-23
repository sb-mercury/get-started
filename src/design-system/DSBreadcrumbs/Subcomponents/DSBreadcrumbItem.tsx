/**
 * Design System — DSBreadcrumbItem
 * Migrated from mercury-web/src/design-system/DSBreadcrumbs/Subcomponents/DSBreadcrumbItem.tsx
 *
 * Uses DSLink with react-router `to` prop for internal navigation.
 */

import DSLink from '@/design-system/DSLink/DSLink'
import type {DSTextColorName} from '@/design-system/DSText/DSText'
import DSText from '@/design-system/DSText/DSText'
import classnames from 'classnames'
import type {TDSBreadcrumb} from '../types'
import styles from '../DSBreadcrumbs.module.css'

type TDSBreadcrumbItemProps = {
  breadcrumb: TDSBreadcrumb
  readOnly?: boolean
  color?: DSTextColorName
}

export const DSBreadcrumbItem = ({
  readOnly = false,
  breadcrumb,
  color = 'text-tertiary',
}: TDSBreadcrumbItemProps) => {
  if (readOnly) {
    return (
      <DSText
        size="body-secondary"
        color={color}
        className={classnames(styles.breadcrumb, styles.breadcrumbText)}
        tag="li"
      >
        {breadcrumb.label}
      </DSText>
    )
  }

  if (breadcrumb.type === 'link') {
    return (
      <DSText
        size="body-secondary"
        color={color}
        className={classnames(styles.breadcrumb, styles.breadcrumbLink)}
        tag="li"
      >
        <DSLink to={breadcrumb.to} size="inherit" underline="never">
          {breadcrumb.label}
        </DSLink>
      </DSText>
    )
  }

  return (
    <DSText
      size="body-secondary"
      color={color}
      className={classnames(styles.breadcrumb, styles.breadcrumbLink)}
      tag="li"
    >
      <button
        type="button"
        className={styles.breadcrumbButton}
        onClick={breadcrumb.onClick}
      >
        {breadcrumb.label}
      </button>
    </DSText>
  )
}
