/**
 * Design System — DSAccountSelectorLinkNewAccount
 * Migrated from mercury-web. Stripped: TStyleableDropdownChoiceFunction type.
 * Uses the same option function signature as DSAccountSelectorBase.
 */
import DSText from '@/design-system/DSText/DSText'
import {faPlus as faPlusRegular} from '@fortawesome/pro-regular-svg-icons'
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import classnames from 'classnames'
import {useState} from 'react'
import type {TDSAccountSelectorBaseOptionData} from '../DSAccountSelectorBase/DSAccountSelectorBase'
import sharedStyles from '@/design-system/DSAccountSelector/sharedStyles.module.css'

export const LINK_BANK_ACCOUNT_DEFAULT_TEXT = 'Link a Bank Account'

export const DSAccountSelectorLinkNewAccount = ({
  isShowingOnButton,
}: TDSAccountSelectorBaseOptionData) => {
  const [hovered, setHovered] = useState(false)
  const isHovered = hovered || isShowingOnButton

  return (
    <div
      className={sharedStyles.optionWrapper}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        className={classnames(
          sharedStyles.linkNewAccountIconWrapper,
          isHovered && sharedStyles.linkNewAccountIconWrapperHovered,
        )}
      >
        <FontAwesomeIcon
          icon={faPlusRegular}
          className={classnames(
            sharedStyles.linkNewAccountIcon,
            isHovered && sharedStyles.linkNewAccountIconHover,
          )}
        />
      </div>
      <DSText tag="div" size="body-default">
        {LINK_BANK_ACCOUNT_DEFAULT_TEXT}
      </DSText>
    </div>
  )
}
