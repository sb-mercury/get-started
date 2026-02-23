/**
 * Design System — DSPageHeader
 * Migrated from mercury-web/src/design-system/DSPageHeader/
 *
 * Stripped: OmitStrict (type-zoo) → native Omit.
 */

import DSButtonGroup from '@/design-system/DSButtonGroup/DSButtonGroup'
import type {IDSEditableTextProps} from '@/design-system/DSEditableText/DSEditableText'
import DSEditableText from '@/design-system/DSEditableText/DSEditableText'
import DSText from '@/design-system/DSText/DSText'
import classnames from 'classnames'
import React from 'react'
import styles from './DSPageHeader.module.css'

export interface IDSPageHeaderProps {
  className?: string
  title: string
  editableTextProps?: Omit<IDSEditableTextProps, 'value' | 'headingStyle'>
  badge?: React.ReactNode
  mainControl?: React.ReactNode
  alternateControl?: React.ReactNode
}

const DSPageHeader = ({
  className,
  title,
  badge,
  mainControl,
  alternateControl,
  editableTextProps,
}: IDSPageHeaderProps) => {
  const isEditable = editableTextProps && editableTextProps.canEdit !== false
  return (
    <div className={classnames(styles.headerWrapper, className)}>
      <div className={styles.titleWrapper}>
        {isEditable ? (
          <DSEditableText headingStyle {...editableTextProps} value={title} />
        ) : (
          <DSText tag="h1" size="title-main" color="text-title">
            {title}
          </DSText>
        )}
        {badge}
      </div>
      {(!!mainControl || !!alternateControl) && (
        <DSButtonGroup direction="horizontal" className={styles.actionWrapper}>
          {alternateControl}
          {mainControl}
        </DSButtonGroup>
      )}
    </div>
  )
}

export default DSPageHeader
