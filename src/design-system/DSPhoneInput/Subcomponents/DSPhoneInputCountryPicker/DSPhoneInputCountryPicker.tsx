/**
 * Design System — DSPhoneInputCountryPicker
 * Migrated from mercury-web. Stripped: analyticsEvent,
 * generateUniqueId, notifyErrorService, useLoseFocus.
 *
 * Country picker dropdown for the phone input. Users can
 * scroll or keyboard-navigate through countries and filter
 * with a search box.
 */
import DSText from '@/design-system/DSText/DSText'
import DSTextInput from '@/design-system/DSTextInput/DSTextInput'
import {scrollIntoView} from '@/design-system/utils/ScrollIntoView'
import {faMagnifyingGlass} from '@fortawesome/pro-solid-svg-icons'
import classnames from 'classnames'
import {
  memo,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'
import type React from 'react'
import {
  countryCodeMatchesQuery,
  defaultCountries,
  filterCountries,
  guessUserCountryCode,
} from '../../countryData'
import type {TCountryCodeWithPhoneSupport} from '../../types'
import DSPhoneInputCountry from '../DSPhoneInputCountry/DSPhoneInputCountry'
import styles from './DSPhoneInputCountryPicker.module.css'

const DSPhoneInputCountryMemoized = memo(DSPhoneInputCountry)

export type TDSPhoneInputCountryPickerProps = {
  classNames?: {
    countryPickerWrapper?: string
    countryList?: string
    countryListDivider?: string
    noMatches?: string
  }
  countries?: TCountryCodeWithPhoneSupport[]
  label: React.ReactNode
  labelHidden?: boolean
  noWrapperMargin?: boolean
  onRequestClose: () => void
  preferredCountry?: TCountryCodeWithPhoneSupport
  selectCountry: (country: TCountryCodeWithPhoneSupport) => void
}

const mod = (n: number, m: number) => ((n % m) + m) % m

const DSPhoneInputCountryPicker = ({
  classNames: classesFromProps,
  countries = defaultCountries,
  label,
  labelHidden = false,
  noWrapperMargin = false,
  onRequestClose,
  preferredCountry,
  selectCountry,
}: TDSPhoneInputCountryPickerProps) => {
  const countryPickerWrapperRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const countryListRef = useRef<HTMLDivElement>(null)
  const highlightedCountryRef = useRef<HTMLButtonElement>(null)

  const [highlightedCountryIndex, setHighlightedCountryIndex] = useState<number>()
  const [query, setQuery] = useState('')
  const queryTrimmed = query.toLowerCase().trim()
  const [filteredCountryList, setFilteredCountryList] = useState(countries)
  const [recommendedCountry, setRecommendedCountry] =
    useState<TCountryCodeWithPhoneSupport>(preferredCountry ?? 'US')

  const shouldDisplayUS =
    countries.includes('US') && countryCodeMatchesQuery('US', queryTrimmed)
  const shouldDisplayRecommended =
    recommendedCountry !== 'US' &&
    countries.includes(recommendedCountry) &&
    countryCodeMatchesQuery(recommendedCountry, queryTrimmed)

  const topSectionCountries: TCountryCodeWithPhoneSupport[] = []
  if (shouldDisplayUS) {
    topSectionCountries.push('US')
  }
  if (shouldDisplayRecommended) {
    topSectionCountries.push(recommendedCountry)
  }
  const topSectionLength = topSectionCountries.length
  const shouldShowTopSection = topSectionLength > 0
  const numCountriesDisplayed = filteredCountryList.length + topSectionLength - 1

  useLayoutEffect(() => {
    inputRef.current?.focus()
  }, [])

  useEffect(() => {
    if (preferredCountry) {
      setRecommendedCountry(preferredCountry)
      return
    }
    if (navigator.language) {
      const guess = guessUserCountryCode()
      if (countries.includes(guess)) {
        setRecommendedCountry(guess)
      }
    }
  }, [countries, preferredCountry])

  useEffect(() => {
    const filtered = filterCountries(countries, queryTrimmed, [
      'US',
      recommendedCountry,
    ])
    setFilteredCountryList(filtered)
    setHighlightedCountryIndex(undefined)
  }, [countries, recommendedCountry, queryTrimmed])

  useEffect(() => {
    scrollIntoView(highlightedCountryRef, countryListRef)
  }, [highlightedCountryIndex])

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (
        countryPickerWrapperRef.current &&
        !countryPickerWrapperRef.current.contains(e.target as Node)
      ) {
        onRequestClose()
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [onRequestClose])

  const onQueryChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(event.target.value)
    setHighlightedCountryIndex(undefined)
  }

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const moveHighlight = (direction: 'up' | 'down') => {
      const isDown = direction === 'down'
      const start = isDown ? 0 : numCountriesDisplayed
      const inc = isDown ? 1 : -1

      if (highlightedCountryIndex == null) {
        setHighlightedCountryIndex(start)
      } else {
        setHighlightedCountryIndex(
          mod(highlightedCountryIndex + inc, numCountriesDisplayed + 1),
        )
      }
    }

    switch (event.key) {
      case 'Enter': {
        event.preventDefault()
        if (highlightedCountryIndex != null) {
          const full = [...topSectionCountries, ...filteredCountryList]
          const selected = full[highlightedCountryIndex]
          if (selected) {
            selectCountry(selected)
          }
        }
        return
      }
      case 'Escape':
        onRequestClose()
        return
      case 'ArrowDown':
        event.preventDefault()
        moveHighlight('down')
        return
      case 'ArrowUp':
        event.preventDefault()
        moveHighlight('up')
        return
      default:
        return
    }
  }

  const onSelectCountry = useCallback(
    (country: TCountryCodeWithPhoneSupport) => {
      selectCountry(country)
    },
    [selectCountry],
  )

  const uniqueId = useId()
  const listboxId = `${uniqueId}-listbox`
  const dividerLabelId = `${uniqueId}-dividerLabel`

  return (
    <div
      className={classnames(
        styles.countryPickerWrapper,
        classesFromProps?.countryPickerWrapper,
      )}
      onKeyDown={onKeyDown}
      ref={countryPickerWrapperRef}
    >
      <DSTextInput
        classNames={{inputBox: styles.dropShadow}}
        flatBottomVariant
        iconProps={{icon: faMagnifyingGlass}}
        ref={inputRef}
        inputType="text"
        label={label}
        labelHidden={labelHidden}
        noWrapperMargin={noWrapperMargin}
        onChange={onQueryChange}
        placeholder="Search for a country"
        role="combobox"
        value={query}
        aria-controls={listboxId}
        aria-expanded
      />

      <div
        className={classnames(styles.countryList, classesFromProps?.countryList)}
        ref={countryListRef}
        id={listboxId}
        role="listbox"
        aria-label="Countries"
        tabIndex={0}
      >
        {shouldShowTopSection && (
          <ul role="group">
            {topSectionCountries.map((country, countryIndex) => {
              const shouldHighlight = highlightedCountryIndex === countryIndex
              return (
                <DSPhoneInputCountryMemoized
                  key={country}
                  query={queryTrimmed}
                  countryCode={country}
                  onSelectCountry={onSelectCountry}
                  highlighted={shouldHighlight}
                  ref={shouldHighlight ? highlightedCountryRef : undefined}
                />
              )
            })}
          </ul>
        )}
        <ul role="group" aria-labelledby={dividerLabelId}>
          <li
            role="presentation"
            id={dividerLabelId}
            className={classnames(
              styles.countryListDivider,
              !shouldShowTopSection && styles.labelHidden,
              classesFromProps?.countryListDivider,
            )}
          >
            <DSText size="label" color="text-tertiary">
              All countries
            </DSText>
          </li>
          {filteredCountryList.map((country, index) => {
            const countryIndex = index + topSectionLength
            const shouldHighlight = highlightedCountryIndex === countryIndex
            return (
              <DSPhoneInputCountryMemoized
                key={country}
                query={queryTrimmed}
                countryCode={country}
                onSelectCountry={onSelectCountry}
                highlighted={shouldHighlight}
                ref={shouldHighlight ? highlightedCountryRef : undefined}
              />
            )
          })}
        </ul>

        {filteredCountryList.length === 0 && (
          <div className={classnames(styles.noMatches, classesFromProps?.noMatches)}>
            <DSText size="body-default" color="text-tertiary">
              No matches
            </DSText>
          </div>
        )}
      </div>
    </div>
  )
}

export default DSPhoneInputCountryPicker
