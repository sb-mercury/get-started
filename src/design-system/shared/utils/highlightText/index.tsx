import React from 'react'
import styles from './highlightText.module.css'

const removeDiacritics = (str: string): string =>
  str.normalize('NFD').replace(/[\u0300-\u036f]/g, '')

export const highlightText = (
  text: string,
  query?: string,
  prefix?: string,
  suffix?: string,
): React.ReactNode => {
  if (query) {
    const caseNormalizedText = text.toLowerCase()
    const caseNormalizedQuery = query.toLowerCase()

    let startIndex = caseNormalizedText.indexOf(caseNormalizedQuery)
    if (startIndex === -1) {
      const normalizedTextNoDiacritics = removeDiacritics(caseNormalizedText)
      const normalizedQueryNoDiacritics = removeDiacritics(caseNormalizedQuery)

      startIndex = normalizedTextNoDiacritics.indexOf(normalizedQueryNoDiacritics)
    }

    if (startIndex > -1) {
      const endIndex = startIndex + query.length

      const segFirst = text.slice(0, startIndex)
      const segQuery = text.slice(startIndex, endIndex)
      const segSecond = text.slice(endIndex)

      return (
        <>
          {segFirst}
          {prefix}
          <span className={styles.highlight}>{segQuery}</span>
          {suffix}
          {segSecond}
        </>
      )
    }
  }

  return text
}
