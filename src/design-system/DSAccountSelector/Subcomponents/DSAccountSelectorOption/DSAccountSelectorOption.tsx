/**
 * Design System — DSAccountSelectorOption
 * Migrated from mercury-web. Stripped: PartnerBankBadge, AccountExpiringBadge,
 * session-replay-mask, safely(), isExternalDepositoryAccount/isMercuryDepositoryAccount
 * model checks. Simplified to use AccountSelectorAccount type.
 */
import {DSAccountSelectorBankAvatar} from '@/design-system/DSAccountSelector/Subcomponents/DSAccountSelectorBankAvatar/DSAccountSelectorBankAvatar'
import DSMercuryLogo from '@/design-system/DSMercuryLogo/DSMercuryLogo'
import DSText from '@/design-system/DSText/DSText'
import {faLock as faLockRegular} from '@fortawesome/pro-regular-svg-icons'
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import classnames from 'classnames'
import React from 'react'
import type {AccountSelectorAccount} from '../../types'
import styles from './DSAccountSelectorOption.module.css'
import sharedStyles from '@/design-system/DSAccountSelector/sharedStyles.module.css'

export const RESTRICTED_ACCESS_TEXT = 'Restricted Access'

export interface DSAccountSelectorOptionProps {
  /** The account to display in this option. */
  account: AccountSelectorAccount

  /** When true, removes the hover state styling. */
  disableHoverState?: boolean

  /** When true, hides the icon (Mercury Logo or Bank Icon). */
  hideIcon?: boolean

  /** When true, applies styles for the selected button display. */
  isShowingOnButton?: boolean

  /** Provides a string to the aria-labelledby attribute. */
  labelId?: string

  /** When true, adds restricted access visual treatment. */
  restrictedAccess?: boolean

  /** CSS classes to apply to pieces of the component. */
  classNames?: {
    wrapper?: string
  }
}

export const DSAccountSelectorOption = ({
  account,
  disableHoverState = false,
  hideIcon = false,
  restrictedAccess = false,
  isShowingOnButton = false,
  labelId,
  classNames,
}: DSAccountSelectorOptionProps) => {
  const {title, tag, balance} = account
  const showAccountBalance = !account.isExternal && !!balance

  const [isHovered, setIsHovered] = React.useState(false)
  const showHoveredState = !disableHoverState && isHovered

  const icon =
    account.bank === 'mercury' ? (
      <DSMercuryLogo className={sharedStyles.mercuryLogo} />
    ) : (
      DSAccountSelectorBankAvatar(account.bank)(showHoveredState)
    )

  return (
    <div
      key={account.id}
      className={classnames(
        sharedStyles.optionWrapper,
        isShowingOnButton && sharedStyles.buttonOptionWrapper,
        classNames?.wrapper,
      )}
      aria-labelledby={labelId}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {hideIcon ? null : restrictedAccess ? (
        <div className={sharedStyles.restrictedIconWrapper}>
          <span className={sharedStyles.restrictedAccessText}>
            {RESTRICTED_ACCESS_TEXT}
          </span>
          <div className={sharedStyles.restrictedAccountIcon}>{icon}</div>
          <FontAwesomeIcon
            icon={faLockRegular}
            className={sharedStyles.restrictedIcon}
          />
        </div>
      ) : (
        <div>{icon}</div>
      )}
      <div className={styles.optionTextWrapper}>
        <div className={styles.topRow}>
          <DSText
            tag="div"
            size="body-default"
            color="text-default"
            className={styles.optionTitle}
            title={title}
          >
            {title}
          </DSText>
        </div>
        <div className={styles.flexRow}>
          {showAccountBalance && (
            <DSText tag="div" size="tiny" color="text-secondary">
              {balance}
            </DSText>
          )}
          {tag && (
            <>
              {showAccountBalance && (
                <DSText
                  tag="div"
                  size="tiny"
                  color="text-disabled"
                  className={styles.divider}
                >
                  /
                </DSText>
              )}
              <DSText
                tag="div"
                size="tiny"
                color="text-secondary"
                className={styles.nicknamedClarifierBadge}
                title={tag}
              >
                {tag}
              </DSText>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
