/**
 * Design System — DSBreadcrumbs
 * Migrated from mercury-web/src/design-system/DSBreadcrumbs/
 *
 * Simplified: LocationDescriptor → plain string `to` prop.
 * Uses DSLink with react-router for internal navigation.
 */

import DSText from '@/design-system/DSText/DSText'
import classnames from 'classnames'
import React from 'react'
import {DSBreadcrumbItem} from './Subcomponents/DSBreadcrumbItem'
import {DSBreadcrumbSeparator} from './Subcomponents/DSBreadcrumbSeparator'
import type {TDSBreadcrumb} from './types'
import {getDSBreadcrumbId} from './types'
import styles from './DSBreadcrumbs.module.css'

export interface IDSBreadcrumbProps {
  path: TDSBreadcrumb[]
  readOnly?: boolean
  maxItems?: number
}

const DSBreadcrumbs = ({path, readOnly, maxItems = 3}: IDSBreadcrumbProps) => {
  const needsElision = path.length > maxItems
  const breadcrumbsToShow = (() => {
    if (!needsElision) {
      return path
    }
    return path.slice(path.length - maxItems + 1)
  })()

  const elidedItems = path.length - breadcrumbsToShow.length

  return (
    <nav aria-label="Breadcrumb">
      <ol className={styles.breadcrumbs}>
        {elidedItems > 0 && (
          <>
            <DSText
              size="body-secondary"
              color="text-tertiary"
              className={classnames(styles.breadcrumb, styles.breadcrumbText)}
              tag="li"
            >
              +{elidedItems} more
            </DSText>

            <DSBreadcrumbSeparator />
          </>
        )}

        {breadcrumbsToShow.map((breadcrumb, i) => {
          const isLastBreadcrumb = i === breadcrumbsToShow.length - 1

          if (isLastBreadcrumb) {
            return (
              <DSBreadcrumbItem
                key={getDSBreadcrumbId(breadcrumb)}
                color="text-default"
                readOnly
                breadcrumb={breadcrumb}
              />
            )
          }

          return (
            <React.Fragment key={getDSBreadcrumbId(breadcrumb)}>
              <DSBreadcrumbItem readOnly={readOnly} breadcrumb={breadcrumb} />
              <DSBreadcrumbSeparator />
            </React.Fragment>
          )
        })}
      </ol>
    </nav>
  )
}

export default DSBreadcrumbs
