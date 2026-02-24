/**
 * Design System -- DSFoyerCard
 * Migrated from mercury-web/src/design-system/DSFoyer/DSFoyerCard/
 *
 * A card layout component used in foyer/onboarding flows. Supports
 * headings, subheadings, a top toast message, and an optional
 * right-side pane.
 */
import DSText from '@/design-system/DSText/DSText'
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import classnames from 'classnames'
import React from 'react'
import type {IFoyerCardProps} from './types'
import {
  DS_FOYER_CARD_HEADING_TEXT_COLOR,
  DS_FOYER_CARD_HEADING_TEXT_SIZE,
  DS_FOYER_CARD_SUBHEADING_TEXT_COLOR,
  DS_FOYER_CARD_SUBHEADING_TEXT_SIZE,
  useDSFoyerCardWillShowRightPane,
} from './utils'
import styles from './DSFoyerCard.module.css'

const DSFoyerCard = ({
  classNames,
  heading,
  subheading,
  topToastMessage,
  rightPane,
  children,
  noBackgroundColor = false,
  noWrapperBorderRadius = false,
  noWrapperPadding = false,
  noShadow = false,
}: IFoyerCardProps) => {
  const willShowRightPane = useDSFoyerCardWillShowRightPane(rightPane)

  return (
    <div className={classnames(classNames?.wrapper)}>
      {topToastMessage && (
        <div
          className={classnames(
            styles.topToastWrapper,
            styles[topToastMessage.kind],
          )}
        >
          {topToastMessage.kind === 'textWithIcon' && (
            <>
              <DSText tag="p" size="body-default">
                {topToastMessage.content}
              </DSText>
              {topToastMessage.icon && (
                <FontAwesomeIcon icon={topToastMessage.icon} />
              )}
            </>
          )}
          {(topToastMessage.kind === 'custom' ||
            topToastMessage.kind === 'displayedOnMobile') &&
            topToastMessage.content}
        </div>
      )}
      <div
        className={classnames(
          styles.cardAndSidePanes,
          !!rightPane && styles.withRightPane,
        )}
      >
        <div
          className={classnames(
            styles.onlyCardWrapper,
            !!noBackgroundColor && styles.noBackgroundColor,
            !!noWrapperBorderRadius && styles.noWrapperBorderRadius,
            !!noWrapperPadding && styles.noWrapperPadding,
            !!noShadow && styles.noShadow,
            !!topToastMessage && styles.withTopToast,
            !!rightPane && styles.withRightPane,
            classNames?.onlyCardWrapper,
          )}
        >
          {(!!heading || !!subheading) && (
            <div className={classnames(styles.headers, classNames?.headers)}>
              {heading &&
                (typeof heading === 'string' ? (
                  <FoyerCardHeading>{heading}</FoyerCardHeading>
                ) : (
                  heading
                ))}
              {subheading &&
                (typeof subheading === 'string' ? (
                  <FoyerCardSubheading noMargin={!heading}>
                    {subheading}
                  </FoyerCardSubheading>
                ) : (
                  subheading
                ))}
            </div>
          )}
          {children}
        </div>
        {!!rightPane && willShowRightPane && (
          <div className={classnames(styles.rightPane, classNames?.rightPane)}>
            {rightPane.content}
          </div>
        )}
      </div>
    </div>
  )
}

export default DSFoyerCard

export const FoyerCardHeading = ({
  children,
  className,
}: React.PropsWithChildren<{className?: string}>) => {
  return (
    <DSText
      tag="h1"
      size={DS_FOYER_CARD_HEADING_TEXT_SIZE}
      color={DS_FOYER_CARD_HEADING_TEXT_COLOR}
      className={className}
    >
      {children}
    </DSText>
  )
}

export const FoyerCardSubheading = ({
  children,
  noMargin,
  className,
}: React.PropsWithChildren<{
  noMargin?: boolean
  className?: string
}>) => {
  return (
    <DSText
      tag="h2"
      className={classnames(className, !noMargin && styles.mt8)}
      size={DS_FOYER_CARD_SUBHEADING_TEXT_SIZE}
      color={DS_FOYER_CARD_SUBHEADING_TEXT_COLOR}
    >
      {children}
    </DSText>
  )
}
