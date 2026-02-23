/**
 * Design System — Payment Card UI (Stateless)
 *
 * Renders the visual representation of a Mercury payment card.
 * Card backgrounds (chip, Mastercard logo, patterns) come from
 * PNG assets in /icons/cards/revealable/. This component only
 * overlays status, cardholder name, and card field text.
 */
import DSText from '@/design-system/DSText/DSText'
import DSTooltip from '@/design-system/DSTooltip/DSTooltip'
import {usePrefersReducedMotion} from '@/hooks/useMediaQuery'
import classnames from 'classnames'
import React, {useCallback, useRef} from 'react'
import type {
  TCardCodeType,
  TCardStatus,
  TCopyableField,
  TDSPaymentCardVariant,
  TTooltipState,
} from './types'
import {formatCardNumber, maskCardNumber, statusLabel, tooltipText} from './utils'
import styles from './DSPaymentCard.module.css'

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------

export interface IDSPaymentCardUIProps extends React.HTMLAttributes<HTMLDivElement> {
  variant: TDSPaymentCardVariant
  lastFour: string
  cardholderName?: string
  organizationName?: string
  status?: TCardStatus
  faded?: boolean
  shiny?: boolean
  revealedNumber?: string
  revealedExp?: {month: string; year: string}
  revealedCvc?: string
  cardCodeType?: TCardCodeType
  onFieldClick?: (field: TCopyableField) => void
  tooltipState?: TTooltipState
}

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

const MAX_ROTATE_DEG = 6

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

const DSPaymentCardUI = React.forwardRef<HTMLDivElement, IDSPaymentCardUIProps>(
  (
    {
      variant,
      lastFour,
      cardholderName,
      organizationName,
      status,
      faded = false,
      shiny = false,
      revealedNumber,
      revealedExp,
      revealedCvc,
      cardCodeType = 'cvc',
      onFieldClick,
      tooltipState,
      className,
      ...props
    },
    ref,
  ) => {
    const cardRef = useRef<HTMLDivElement>(null)
    const shineRef = useRef<HTMLDivElement>(null)
    const prefersReducedMotion = usePrefersReducedMotion()

    const isActive = status == null || status === 'active'

    // ----------------------------------------------------------------
    // 3D shine hover handlers
    // ----------------------------------------------------------------

    const handleMouseMove = useCallback(
      (e: React.MouseEvent<HTMLDivElement>) => {
        if (!shiny || prefersReducedMotion) {
          return
        }

        const card = cardRef.current
        const shine = shineRef.current
        if (!card || !shine) {
          return
        }

        const rect = card.getBoundingClientRect()
        const x = (e.clientX - rect.left) / rect.width
        const y = (e.clientY - rect.top) / rect.height

        const rotateX = (0.5 - y) * MAX_ROTATE_DEG
        const rotateY = (x - 0.5) * MAX_ROTATE_DEG

        card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`

        const angle = Math.atan2(y - 0.5, x - 0.5) * (180 / Math.PI)
        shine.style.background =
          `linear-gradient(${Math.floor(angle + 90)}deg, ` +
          'rgba(255,255,255,0.25) 0%, rgba(255,255,255,0) 60%)'
      },
      [shiny, prefersReducedMotion],
    )

    const handleMouseLeave = useCallback(() => {
      if (!shiny) {
        return
      }

      const card = cardRef.current
      const shine = shineRef.current
      if (card) {
        card.style.transform = ''
      }
      if (shine) {
        shine.style.background = ''
      }
    }, [shiny])

    // ----------------------------------------------------------------
    // Derived display values
    // ----------------------------------------------------------------

    const displayNumber = revealedNumber
      ? formatCardNumber(revealedNumber)
      : maskCardNumber(lastFour)

    const displayExp = revealedExp
      ? `${revealedExp.month}/${revealedExp.year}`
      : '\u2022\u2022/\u2022\u2022'

    const displayCvc = revealedCvc ?? '\u2022\u2022\u2022'

    const codeLabel = cardCodeType === 'cvv' ? 'CVV' : 'CVC'

    // Show cardholder name unless card fields have been revealed
    const hasRevealedFields = Boolean(revealedNumber)
    const showInfoOverlay =
      !hasRevealedFields && Boolean(cardholderName || organizationName)

    // Tooltip text for reveal/copy feedback
    const hasTooltip = tooltipState != null && onFieldClick != null
    const tooltipLabel = hasTooltip ? tooltipText(tooltipState) : ''

    // Force tooltip open for transient states; let hover handle idle/revealed
    const tooltipForceOpen =
      hasTooltip &&
      (tooltipState.state === 'copied' || tooltipState.state === 'error')
        ? true
        : undefined

    // ----------------------------------------------------------------
    // Render
    // ----------------------------------------------------------------

    const handleFieldButtonClick = onFieldClick
      ? (e: React.MouseEvent, field: TCopyableField) => {
          e.stopPropagation()
          onFieldClick(field)
        }
      : undefined

    const cardFields = (
      <div
        className={classnames(styles.cardBottom, onFieldClick && styles.interactive)}
      >
        <button
          type="button"
          className={styles.cardNumber}
          onClick={
            handleFieldButtonClick
              ? e => handleFieldButtonClick(e, 'cardNumber')
              : undefined
          }
        >
          {displayNumber}
        </button>
        <div className={styles.cardSmallFields}>
          <button
            type="button"
            className={styles.cardSmallLabel}
            onClick={
              handleFieldButtonClick
                ? e => handleFieldButtonClick(e, 'cardExp')
                : undefined
            }
          >
            Exp {displayExp}
          </button>
          <button
            type="button"
            className={styles.cardSmallLabel}
            onClick={
              handleFieldButtonClick
                ? e => handleFieldButtonClick(e, 'cardCvc')
                : undefined
            }
          >
            {codeLabel} {displayCvc}
          </button>
        </div>
      </div>
    )

    return (
      <div
        ref={ref}
        className={classnames(styles.cardWrapper, className)}
        {...props}
      >
        <div
          ref={cardRef}
          className={classnames(
            styles.mercuryCard,
            styles[variant],
            !isActive && styles.notActive,
          )}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          {/* Shine overlay */}
          {shiny && <div ref={shineRef} className={styles.shine} />}

          {/* Status indicator */}
          {status && (
            <div className={styles.statusContainer}>
              <span className={classnames(styles.indicator, styles[status])} />
              <DSText size="label" color="text-secondary">
                {statusLabel(status)}
              </DSText>
            </div>
          )}

          {/* Cardholder / org name overlay OR card fields */}
          {showInfoOverlay ? (
            <div
              className={classnames(styles.cardInfoContainer, faded && styles.faded)}
            >
              {cardholderName && <DSText size="tiny">{cardholderName}</DSText>}
              {organizationName && (
                <DSText size="tiny" color="text-tertiary">
                  {organizationName}
                </DSText>
              )}
            </div>
          ) : hasTooltip ? (
            <DSTooltip
              tooltipText={tooltipLabel}
              open={tooltipForceOpen}
              disableTooltip={false}
              tooltipPlacement="top"
              isChildFocusable
            >
              {cardFields}
            </DSTooltip>
          ) : (
            cardFields
          )}
        </div>
      </div>
    )
  },
)

DSPaymentCardUI.displayName = 'DSPaymentCardUI'

export default DSPaymentCardUI
