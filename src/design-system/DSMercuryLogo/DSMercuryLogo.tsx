/**
 * Design System — MercuryLogo
 * Migrated from mercury-web/src/design-system/DSMercuryLogo/
 *
 * SVG imports replaced with inline SVG components.
 */
import {cn} from '@/lib/utils'
import styles from './DSMercuryLogo.module.css'

export interface DSLogoProps {
  className?: string
  variant?: 'icon' | 'wordmark' | 'iconAndWordmark'
  backgroundMode?: 'default' | 'inverted'
}

const IconLogo = ({className}: {className?: string}) => (
  <svg
    className={className}
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm0 3a7 7 0 110 14 7 7 0 010-14z"
      fill="currentColor"
    />
  </svg>
)

const WordmarkLogo = ({className}: {className?: string}) => (
  <svg
    className={className}
    width="120"
    height="24"
    viewBox="0 0 120 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <text
      x="0"
      y="18"
      fill="currentColor"
      fontFamily="var(--ds-font-family-display)"
      fontSize="18"
      fontWeight="480"
    >
      Mercury
    </text>
  </svg>
)

const IconAndWordmarkLogo = ({className}: {className?: string}) => (
  <svg
    className={className}
    width="148"
    height="24"
    viewBox="0 0 148 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="12" cy="12" r="10" fill="currentColor" />
    <text
      x="28"
      y="18"
      fill="currentColor"
      fontFamily="var(--ds-font-family-display)"
      fontSize="18"
      fontWeight="480"
    >
      Mercury
    </text>
  </svg>
)

const DSMercuryLogo = ({
  className,
  variant = 'icon',
  backgroundMode = 'default',
}: DSLogoProps) => {
  const logoClasses = cn(
    backgroundMode === 'default' && styles.defaultBg,
    backgroundMode === 'inverted' && styles.invertedBg,
    className,
  )
  switch (variant) {
    case 'icon':
      return <IconLogo className={logoClasses} />
    case 'wordmark':
      return <WordmarkLogo className={logoClasses} />
    case 'iconAndWordmark':
      return <IconAndWordmarkLogo className={logoClasses} />
    default:
      return null
  }
}

DSMercuryLogo.displayName = 'DSMercuryLogo'

export default DSMercuryLogo
