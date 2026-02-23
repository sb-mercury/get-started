/**
 * Design System — DSBreadcrumbs Types
 * Migrated from mercury-web/src/design-system/DSBreadcrumbs/types.ts
 *
 * Uses react-router-dom `to` string for internal navigation.
 */

type TDSBreadcrumbLink = {
  type: 'link'
  label: string
  /** react-router destination path. */
  to: string
}

type TDSBreadcrumbButton = {
  type: 'button'
  id: string
  label: string
  onClick: () => void
}

export type TDSBreadcrumb = TDSBreadcrumbLink | TDSBreadcrumbButton

export const getDSBreadcrumbId = (breadcrumb: TDSBreadcrumb): string => {
  if (breadcrumb.type === 'link') {
    return breadcrumb.to
  }
  return breadcrumb.id
}
