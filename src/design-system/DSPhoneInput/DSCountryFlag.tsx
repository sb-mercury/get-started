/**
 * Design System — DSCountryFlag
 * Migrated from mercury-web/src/design-system/shared/DSCountryFlag/
 *
 * Renders a country flag SVG from country-flag-icons.
 * Stripped: notifyErrorService.
 */
import * as CountryFlags from 'country-flag-icons/react/3x2'
import React from 'react'
import {countryNames} from './countryData'
import type {TCountryCodeWithPhoneSupport} from './types'

type HTMLSVGElement = HTMLElement & SVGElement
interface ElementAttributes<T>
  extends React.HTMLAttributes<T>, React.SVGAttributes<T> {}
type CountryFlagIconsProps = ElementAttributes<HTMLSVGElement>

export interface IDSCountryFlagProps extends CountryFlagIconsProps {
  country: TCountryCodeWithPhoneSupport
}

const DSCountryFlag = ({country, ...props}: IDSCountryFlagProps) => {
  const Flag = CountryFlags[country as keyof typeof CountryFlags]

  if (Flag) {
    return <Flag role="img" title={`${countryNames[country]} flag`} {...props} />
  }

  return <div />
}

export default DSCountryFlag
