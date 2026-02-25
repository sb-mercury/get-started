/**
 * Design System — DSAccountSelectorRemoveAccount
 * Migrated from mercury-web. Stripped: TStyleableDropdownChoiceFunction type.
 */
import DSText from '@/design-system/DSText/DSText'
import {faTimes as faTimesRegular} from '@fortawesome/pro-regular-svg-icons'
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import type {TDSAccountSelectorBaseOptionFunction} from '../DSAccountSelectorBase/DSAccountSelectorBase'
import styles from './DSAccountSelectorRemoveAccount.module.css'

export const REMOVE_ACCOUNT_DEFAULT_TEXT = 'Remove Account'

const DSAccountSelectorRemoveAccountFactory =
  (
    text: string = REMOVE_ACCOUNT_DEFAULT_TEXT,
  ): TDSAccountSelectorBaseOptionFunction =>
  () => (
    <div className={styles.removeAccountWrapper}>
      <DSText tag="div" size="body-secondary-demi" color="text-link">
        <FontAwesomeIcon icon={faTimesRegular} className={styles.icon} />
        {text}
      </DSText>
    </div>
  )

export default DSAccountSelectorRemoveAccountFactory
