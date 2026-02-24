/**
 * Design System — DSPhoneInputCountry
 * Migrated from mercury-web. Stripped: analyticsEvent.
 *
 * A single country row in the country picker dropdown.
 */
import {DSUnstyledButton} from '@/design-system/DSButton/Subcomponents/DSUnstyledButton'
import DSText from '@/design-system/DSText/DSText'
import {highlightText} from '@/design-system/shared/utils/highlightText'
import classnames from 'classnames'
import {getCountryCallingCode} from 'libphonenumber-js'
import {forwardRef} from 'react'
import {countryNames} from '../../countryData'
import DSCountryFlag from '../../DSCountryFlag'
import type {TCountryCodeWithPhoneSupport} from '../../types'
import styles from './DSPhoneInputCountry.module.css'

export interface IDSPhoneInputCountryProps {
  classNames?: {
    wrapper?: string
    country?: string
    flag?: string
    countryName?: string
    callingCode?: string
  }
  countryCode: TCountryCodeWithPhoneSupport
  highlighted?: boolean
  onSelectCountry: (country: TCountryCodeWithPhoneSupport) => void
  query?: string
}

const DSPhoneInputCountry = forwardRef<HTMLButtonElement, IDSPhoneInputCountryProps>(
  (
    {countryCode, classNames: cls, highlighted = false, onSelectCountry, query},
    ref,
  ) => {
    const name = countryNames[countryCode]

    return (
      <li
        role="option"
        aria-selected={highlighted}
        className={classnames(
          styles.countryListItem,
          styles.countryContainer,
          cls?.wrapper,
          highlighted && styles.highlightedCountryContainer,
        )}
      >
        <DSUnstyledButton
          className={classnames(
            styles.country,
            cls?.country,
            highlighted && styles.highlightedCountry,
          )}
          onClick={() => onSelectCountry(countryCode)}
          ref={ref}
          tabIndex={-1}
        >
          <DSCountryFlag
            country={countryCode}
            className={classnames(styles.countryOptionFlag, cls?.flag)}
          />
          <DSText
            tag="div"
            size="body-default"
            className={classnames(styles.countryName, cls?.countryName)}
          >
            {highlightText(name, query)}
          </DSText>
          <DSText
            size="tiny"
            className={classnames(styles.countryCode, cls?.callingCode)}
          >
            +{getCountryCallingCode(countryCode)}
          </DSText>
        </DSUnstyledButton>
      </li>
    )
  },
)

DSPhoneInputCountry.displayName = 'DSPhoneInputCountry'

export default DSPhoneInputCountry
