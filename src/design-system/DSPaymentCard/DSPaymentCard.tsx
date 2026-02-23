/**
 * Design System -- Payment Card (Smart Wrapper)
 *
 * Composes DSPaymentCardUI with local state management for
 * reveal/copy interactions. Handles the tooltip state machine:
 *
 *   idle -> revealed -> copied -> (timeout) -> revealed
 *                    -> error   -> (click)  -> idle
 */
import {copyTextToClipboard} from '@/design-system/shared/utils/copyTextToClipboard'
import {useCallback, useEffect, useRef, useState} from 'react'
import DSPaymentCardUI from './DSPaymentCardUI'
import type {
  TCardCodeType,
  TCardStatus,
  TCopyableField,
  TDSPaymentCardVariant,
  TRevealData,
  TTooltipState,
} from './types'

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------

export interface IDSPaymentCardProps {
  variant: TDSPaymentCardVariant
  lastFour: string
  cardholderName?: string
  organizationName?: string
  status?: TCardStatus
  revealData?: TRevealData
  shiny?: boolean
  cardCodeType?: TCardCodeType
  className?: string
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** Resolve the copyable plain-text value for a given field. */
const fieldValue = (field: TCopyableField, data: TRevealData): string => {
  switch (field) {
    case 'cardNumber':
      return data.fullNumber
    case 'cardExp':
      return `${data.expiryMonth}/${data.expiryYear}`
    case 'cardCvc':
      return data.cvc
  }
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

const DSPaymentCard = ({
  variant,
  lastFour,
  cardholderName,
  organizationName,
  status,
  revealData,
  shiny = false,
  cardCodeType = 'cvc',
  className,
}: IDSPaymentCardProps) => {
  const [tooltipState, setTooltipState] = useState<TTooltipState>({
    state: 'idle',
  })

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  // Clean up timeout on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current)
      }
    }
  }, [])

  // ------------------------------------------------------------------
  // State-machine transitions
  // ------------------------------------------------------------------

  /** Transition from idle -> revealed (whole card click). */
  const handleCardClick = useCallback(() => {
    if (!revealData) {
      return
    }
    if (tooltipState.state === 'idle') {
      setTooltipState({state: 'revealed'})
    } else if (tooltipState.state === 'error') {
      setTooltipState({state: 'idle'})
    }
  }, [revealData, tooltipState.state])

  /** Copy a specific field value and manage tooltip feedback. */
  const handleFieldClick = useCallback(
    async (field: TCopyableField) => {
      if (!revealData) {
        return
      }

      // Clear any existing timer
      if (timerRef.current) {
        clearTimeout(timerRef.current)
        timerRef.current = null
      }

      try {
        const value = fieldValue(field, revealData)
        await copyTextToClipboard(value)
        setTooltipState({state: 'copied', field})

        timerRef.current = setTimeout(() => {
          setTooltipState({state: 'revealed'})
          timerRef.current = null
        }, 1500)
      } catch {
        setTooltipState({state: 'error'})
      }
    },
    [revealData],
  )

  // ------------------------------------------------------------------
  // Determine revealed props to pass through
  // ------------------------------------------------------------------

  const isRevealed = revealData && tooltipState.state !== 'idle'

  const revealedNumber = isRevealed ? revealData.fullNumber : undefined

  const revealedExp = isRevealed
    ? {month: revealData.expiryMonth, year: revealData.expiryYear}
    : undefined

  const revealedCvc = isRevealed ? revealData.cvc : undefined

  // ------------------------------------------------------------------
  // Render
  // ------------------------------------------------------------------

  return (
    <DSPaymentCardUI
      variant={variant}
      lastFour={lastFour}
      cardholderName={cardholderName}
      organizationName={organizationName}
      status={status}
      shiny={shiny}
      cardCodeType={cardCodeType}
      className={className}
      revealedNumber={revealedNumber}
      revealedExp={revealedExp}
      revealedCvc={revealedCvc}
      tooltipState={tooltipState}
      onFieldClick={handleFieldClick}
      onClick={handleCardClick}
    />
  )
}

DSPaymentCard.displayName = 'DSPaymentCard'

export default DSPaymentCard
