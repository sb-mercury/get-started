/**
 * Design System — DSBulkActionIsland
 * Migrated from mercury-web/src/design-system/DSBulkActionIsland/
 *
 * Stripped: analyticsEvent, TAnalyticsClickEvent, pluralize from ~/utils.
 * Inlined simple pluralize.
 */

import {DSUnstyledButton} from '@/design-system/DSButton/Subcomponents/DSUnstyledButton'
import DSText from '@/design-system/DSText/DSText'
import DSTooltip from '@/design-system/DSTooltip/DSTooltip'
import {faClose} from '@fortawesome/pro-regular-svg-icons'
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import classnames from 'classnames'
import React, {useEffect, useState} from 'react'
import styles from './DSBulkActionIsland.module.css'

/** Simple pluralize: appends 's' unless count is 1 or explicit plural given. */
const pluralize = (
  count: number,
  singular: string,
  plural?: string | null,
): string => {
  if (count === 1) {
    return singular
  }
  return plural ?? `${singular}s`
}

export interface IBulkActionIslandProps {
  classNames?: {
    description?: string
    outerContainer?: string
  }
  selectedBulkItemName: string
  selectedBulkItemPluralName?: string
  selectedBulkItemNameDescriptor?: string
  description?: string
  bulkItemSelectedCount: number
  buttons: React.ReactNode
  onClearSelection?: () => void
}

export const ariaLabelId = 'bulk-action-island-label'
export const ariaDescriptionId = 'bulk-action-island-description'

const DSBulkActionIsland = ({
  selectedBulkItemName,
  selectedBulkItemPluralName,
  description,
  classNames,
  bulkItemSelectedCount,
  buttons,
  selectedBulkItemNameDescriptor = 'selected',
  onClearSelection,
}: IBulkActionIslandProps) => {
  const bulkActionIslandIsVisible = bulkItemSelectedCount > 0

  const [displayedCount, setDisplayedCount] = useState<number>(bulkItemSelectedCount)
  useEffect(() => {
    if (bulkItemSelectedCount > 0) {
      setDisplayedCount(bulkItemSelectedCount)
    }
  }, [bulkItemSelectedCount])

  return (
    <dialog
      className={classnames(
        styles.floatingBulkActionsOuterContainer,
        classNames?.outerContainer,
        bulkActionIslandIsVisible && styles.visible,
      )}
      aria-modal="false"
      aria-labelledby={ariaLabelId}
      aria-describedby={ariaDescriptionId}
      open={bulkActionIslandIsVisible}
    >
      <div className={styles.floatingBulkActionsInnerContainer}>
        <div className={styles.contentContainer}>
          <div className={styles.actionInfo}>
            <DSText size="body-default" color="text-default" id={ariaLabelId}>
              {displayedCount}{' '}
              {pluralize(
                displayedCount,
                selectedBulkItemName,
                selectedBulkItemPluralName ?? null,
              )}{' '}
              {selectedBulkItemNameDescriptor}
            </DSText>
            {description && (
              <DSText
                size="body-secondary"
                color="text-tertiary"
                className={classNames?.description}
                id={ariaDescriptionId}
              >
                {description}
              </DSText>
            )}
          </div>
          <div className={styles.actionButtons}>{buttons}</div>
        </div>
        {onClearSelection && (
          <div className={styles.clearSelectionContainer}>
            <div className={styles.verticalDivider} />
            <DSTooltip tooltipText="Unselect" isChildFocusable>
              <DSUnstyledButton
                aria-label="Unselect"
                className={styles.clearButton}
                onClick={onClearSelection}
              >
                <FontAwesomeIcon icon={faClose} />
              </DSUnstyledButton>
            </DSTooltip>
          </div>
        )}
      </div>
    </dialog>
  )
}

export default DSBulkActionIsland
