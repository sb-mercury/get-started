import {useCallback, useEffect, useRef} from 'react'
import type {
  IDSComboboxGroupedOptions,
  IDSComboboxOption,
  TDSComboboxSubsection,
} from './types'

export const LISTBOX_ANIMATION_DURATION = 150

/** Strip diacritics from a string */
const removeDiacritics = (str: string): string =>
  str.normalize('NFD').replace(/[\u0300-\u036f]/g, '')

/** Escape special regex characters */
const escapeRegex = (str: string): string =>
  str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

interface IComputeFilteredOptionsConfig {
  acceptInternalValue?: boolean
  maxEntries?: number
  searchAnywhereInValue?: boolean
}

export const computeFilteredOptions = <V>(
  query: string,
  optionsToFilter: IDSComboboxOption<V>[],
  config: IComputeFilteredOptionsConfig,
): IDSComboboxOption<V>[] => {
  if (query === '') {
    return optionsToFilter
  }

  try {
    const escaped = escapeRegex(query)
    const filterRegexp = config.searchAnywhereInValue
      ? new RegExp(escaped, 'i')
      : new RegExp('\\b' + escaped, 'i')

    const filtered = optionsToFilter
      .map(option => {
        const matchArray =
          filterRegexp.exec(removeDiacritics(option.label)) ||
          filterRegexp.exec(option.label)

        if (matchArray) {
          return {index: matchArray.index, option}
        } else if (option.createsNewOption) {
          return {index: Number.MAX_SAFE_INTEGER, option}
        } else if (config.acceptInternalValue && typeof option.value === 'string') {
          const valueMatchArray = filterRegexp.exec(option.value as string)
          if (valueMatchArray) {
            const exactMatch =
              (option.value as string).toLowerCase() === query.toLowerCase()
            return {
              index: exactMatch ? -1 : Number.MAX_SAFE_INTEGER,
              option,
            }
          }
        }
        if (option.additionalMatches) {
          for (const additionalMatch of option.additionalMatches) {
            const additionalMatchArray = filterRegexp.exec(additionalMatch)
            if (additionalMatchArray) {
              const exactMatch =
                additionalMatch.toLowerCase() === query.toLowerCase()
              return {
                index: exactMatch ? -1 : Number.MAX_SAFE_INTEGER,
                option,
              }
            }
          }
        }
        return undefined
      })
      .filter(
        (x): x is {index: number; option: IDSComboboxOption<V>} => x !== undefined,
      )

    return filtered.sort((a, b) => a.index - b.index).map(x => x.option)
  } catch {
    return optionsToFilter
  }
}

const isSubsection = <V>(
  item: IDSComboboxOption<V> | TDSComboboxSubsection<V>,
): item is TDSComboboxSubsection<V> => {
  return 'options' in item
}

export const normalizeToOptions = <V>(
  optionsOrSubsections: (IDSComboboxOption<V> | TDSComboboxSubsection<V>)[],
): IDSComboboxOption<V>[] => {
  if (optionsOrSubsections.length === 0) {
    return []
  }

  if (optionsOrSubsections.every(item => !isSubsection(item))) {
    return optionsOrSubsections as IDSComboboxOption<V>[]
  }

  if (optionsOrSubsections.every(isSubsection)) {
    return (optionsOrSubsections as TDSComboboxSubsection<V>[]).flatMap(subsection =>
      subsection.options.map(option => ({
        ...option,
        __sectionName: subsection.sectionName,
      })),
    )
  }

  return []
}

export const optionsToUngroupedAndSubsections = <V>(
  options: IDSComboboxOption<V>[],
): {
  ungroupedOptions: IDSComboboxOption<V>[]
  groupedSections: IDSComboboxGroupedOptions<V>[]
} => {
  const ungroupedOptions: IDSComboboxOption<V>[] = []
  const groupedSections: IDSComboboxGroupedOptions<V>[] = []

  for (const option of options) {
    if (option.__sectionName) {
      const existing = groupedSections.find(
        s => s.sectionName === option.__sectionName,
      )
      if (existing) {
        existing.options.push(option)
      } else {
        groupedSections.push({
          sectionName: option.__sectionName,
          options: [option],
        })
      }
    } else {
      ungroupedOptions.push(option)
    }
  }

  return {ungroupedOptions, groupedSections}
}

export function useAutoClearingSetTimeout() {
  const timeoutRefs = useRef<number[]>([])

  const autoClearingSetTimeout = useCallback(
    (callback: () => void, delay: number) => {
      const timeout = window.setTimeout(() => {
        callback()
        timeoutRefs.current = timeoutRefs.current.filter(t => t !== timeout)
      }, delay)
      timeoutRefs.current.push(timeout)
      return timeout
    },
    [],
  )

  useEffect(() => {
    return () => {
      timeoutRefs.current.forEach(timeout => window.clearTimeout(timeout))
    }
  }, [])

  return autoClearingSetTimeout
}
