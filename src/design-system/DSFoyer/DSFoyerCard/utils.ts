/**
 * Design System -- DSFoyerCard Utilities
 * Migrated from mercury-web/src/design-system/DSFoyer/DSFoyerCard/utils.ts
 */
import type {DSTextColorName, DSTextSize} from '@/design-system/DSText/DSText'
import {useMediaQuery} from '@/hooks/useMediaQuery'
import type {IFoyerCardProps} from './types'

export const DS_FOYER_CARD_HEADING_TEXT_COLOR: DSTextColorName = 'text-title'
export const DS_FOYER_CARD_HEADING_TEXT_SIZE: DSTextSize = 'title-secondary'

export const DS_FOYER_CARD_SUBHEADING_TEXT_COLOR: DSTextColorName = 'text-tertiary'
export const DS_FOYER_CARD_SUBHEADING_TEXT_SIZE: DSTextSize = 'body-secondary'

export const useDSFoyerCardWillShowRightPane = (
  rightPane: IFoyerCardProps['rightPane'],
) => {
  const willShowRightPane = useMediaQuery(
    `(min-width: ${rightPane?.minimumScreenWidth ?? '540px'})`,
  )
  return willShowRightPane
}
