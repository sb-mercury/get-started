/**
 * Design System — DSAccountSelectorBankAvatar
 * Migrated from mercury-web. Stripped: DSAvatarIcon (not available),
 * safeUnreachableCase. Simplified to use DSAvatar for known banks,
 * generic circle icon for unknown.
 */
import DSAvatar from '@/design-system/DSAvatar/DSAvatar'
import {faUniversity as faUniversityRegular} from '@fortawesome/pro-regular-svg-icons'
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import classnames from 'classnames'
import React from 'react'
import type {BankIdentifierExceptMercury} from '../../types'
import styles from './DSAccountSelectorBankAvatar.module.css'
import sharedStyles from '@/design-system/DSAccountSelector/sharedStyles.module.css'

const GenericBankCircleAvatar = ({
  className,
}: {
  hovered: boolean
  className?: string
}) => (
  <div
    className={classnames(sharedStyles.avatarWrapper, styles.bankIcon, className)}
    style={{
      borderRadius: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}
  >
    <FontAwesomeIcon
      icon={faUniversityRegular}
      style={{
        width: '14px',
        height: '14px',
        color: 'var(--ds-icon-emphasized)',
      }}
    />
  </div>
)

const KNOWN_BANK_LOGOS: ReadonlySet<string> = new Set([
  'siliconValleyBank',
  'firstRepublic',
  'citi',
  'chase',
  'wellsFargo',
  'bankOfAmerica',
  'capitalOne',
  'americanExpress',
  'ally',
  'azlo',
  'charlesSchwab',
  'payPal',
  'simple',
  'tdBank',
  'usaa',
  'usBank',
  'chime',
  'navyFederalCU',
  'novo',
  'wise',
  'brex',
])

export const DSAccountSelectorBankAvatar =
  (
    bank: BankIdentifierExceptMercury,
    classNames?: {
      avatar?: string
      genericIcon?: string
    },
  ) =>
  (hovered: boolean): React.ReactElement => {
    if (KNOWN_BANK_LOGOS.has(bank)) {
      return (
        <DSAvatar
          classNames={{
            wrapper: classNames?.avatar || sharedStyles.avatarWrapper,
          }}
          avatarSrc={`/icons/bank-logos/${bank}.webp`}
          size="custom"
        />
      )
    }

    return (
      <GenericBankCircleAvatar
        hovered={hovered}
        className={classNames?.genericIcon}
      />
    )
  }
