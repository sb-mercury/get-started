/**
 * Design System — Money Amount Component
 * Migrated from mercury-web/src/design-system/DSMoneyAmount/index.tsx
 *
 * Simplified: uses plain `number` instead of branded TDollar types.
 * Removes private mode, foreign currency, and branded math utilities.
 */
import DSText from '@/design-system/DSText/DSText'
import type {DSTextColorName, DSTextSize} from '@/design-system/DSText/DSText'
import {cn} from '@/lib/utils'
import * as React from 'react'
import styles from './DSMoneyAmount.module.css'

export type TDisplaySignAs = 'positive' | 'negative' | 'initial'

type TDSTextSizeThatSupportsSuperscript =
  | 'title-hero'
  | 'title-main'
  | 'title-secondary'
  | 'title-minor'
  | 'body-large'
  | 'body-large-demi'
  | 'body-default'
  | 'body-default-demi'

const superscriptWeights: Record<TDSTextSizeThatSupportsSuperscript, number> = {
  'title-hero': 448,
  'title-main': 440,
  'title-secondary': 470,
  'title-minor': 480,
  'body-large': 490,
  'body-large-demi': 500,
  'body-default': 500,
  'body-default-demi': 500,
}

export interface DSMoneyAmountProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  'color'
> {
  /** The dollar amount to display. */
  dollars: number

  size?: DSTextSize

  color?: DSTextColorName

  /**
   * Whether to superscript the cents digits.
   * Only applies when size is one of the supported sizes.
   *
   * @default true
   */
  superscriptCents?: boolean

  /**
   * Controls how the sign is displayed.
   * - 'positive': always show absolute value
   * - 'negative': always show negative
   * - 'initial': show as-is
   *
   * @default 'initial'
   */
  displaySignAs?: TDisplaySignAs

  /**
   * When true, displays positive amounts in green.
   *
   * @default false
   */
  makePositiveGreen?: boolean

  /**
   * When true, abbreviates large amounts (e.g. $1M).
   *
   * @default false
   */
  abbreviate?: boolean

  /**
   * Number of decimal places to display.
   *
   * @default 2
   */
  centsDigits?: number

  /**
   * When true, applies text-decoration: line-through.
   *
   * @default false
   */
  strikethrough?: boolean

  /**
   * When true, hides the $ currency symbol.
   *
   * @default false
   */
  hideCurrencySymbol?: boolean
}

const MINUS_SIGN = '\u2212'

function formatNumber(value: number, centsDigits: number): string {
  return value.toLocaleString('en-US', {
    minimumFractionDigits: centsDigits,
    maximumFractionDigits: centsDigits,
  })
}

const abbreviationUnits: [string, number][] = [
  ['T', 1_000_000_000_000],
  ['B', 1_000_000_000],
  ['M', 1_000_000],
  ['K', 1_000],
]

function abbreviateAmount(value: number): string {
  for (const [unit, magnitude] of abbreviationUnits) {
    if (value >= magnitude) {
      const abbreviated = value / magnitude
      const decimals = abbreviated < 100 ? 1 : 0
      return abbreviated.toFixed(decimals) + unit
    }
  }
  return Math.round(value).toString()
}

function handleSign(raw: number, displaySignAs: TDisplaySignAs): number {
  const abs = Math.abs(raw)
  switch (displaySignAs) {
    case 'positive':
      return abs
    case 'negative':
      return -abs
    case 'initial':
      return raw
  }
}

const DSMoneyAmount = ({
  abbreviate = false,
  centsDigits = 2,
  className,
  displaySignAs = 'initial',
  dollars,
  hideCurrencySymbol = false,
  makePositiveGreen = false,
  size,
  superscriptCents = true,
  strikethrough = false,
  color,
  ...divProps
}: DSMoneyAmountProps) => {
  const signedDollars = handleSign(dollars, displaySignAs)
  const absoluteDollars = Math.abs(signedDollars)
  const isNegative = signedDollars < 0
  const isGreen = makePositiveGreen && signedDollars > 0

  const isAbbreviated =
    abbreviate && (absoluteDollars === 0 || absoluteDollars >= 1000)

  const canSuperscript =
    superscriptCents && !!size && size in superscriptWeights && !isAbbreviated

  const formattedDollars = isAbbreviated
    ? abbreviateAmount(absoluteDollars)
    : formatNumber(absoluteDollars, centsDigits)

  const [integerPart, fractionalPart] = formattedDollars.split('.')
  const commaGroups = (integerPart ?? '').split(',')

  const fontWeightStyle = canSuperscript
    ? {
        fontVariationSettings: `'wght' ${
          superscriptWeights[size as TDSTextSizeThatSupportsSuperscript]
        }`,
      }
    : {}

  return (
    <DSText
      tag="div"
      size={size}
      color={color}
      className={cn(styles.dollarDisplay, isGreen && styles.green, className)}
      {...divProps}
    >
      {isNegative ? MINUS_SIGN : null}
      <span className={cn(strikethrough && styles.strikethrough)}>
        {!hideCurrencySymbol && '$'}
        {commaGroups.map((group, index) => {
          const isLast = index === commaGroups.length - 1
          return (
            <React.Fragment key={index}>
              {group}
              {!isLast && <span className={styles.integerDelimiter}>,</span>}
            </React.Fragment>
          )
        })}

        {fractionalPart && (
          <span
            className={cn(canSuperscript && styles.superscript)}
            style={fontWeightStyle}
          >
            <span className={styles.fractionalDelimiter}>.</span>
            {fractionalPart}
          </span>
        )}
      </span>
    </DSText>
  )
}

export default DSMoneyAmount
