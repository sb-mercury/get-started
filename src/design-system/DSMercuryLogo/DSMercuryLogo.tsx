/**
 * Design System — MercuryLogo
 * Migrated from mercury-web/src/design-system/DSMercuryLogo/
 *
 * SVG files imported via vite-plugin-svgr as React components.
 */
import classnames from 'classnames'
import IconAndWordmarkLogo from './logos/mercury-logo-icon-and-wordmark.svg'
import IconLogo from './logos/mercury-logo-icon.svg'
import WordmarkLogo from './logos/mercury-logo-wordmark.svg'
import styles from './DSMercuryLogo.module.css'

export interface DSLogoProps {
  className?: string
  variant?: 'icon' | 'wordmark' | 'iconAndWordmark'
  backgroundMode?: 'default' | 'inverted'
}

const DSMercuryLogo = ({
  className,
  variant = 'icon',
  backgroundMode = 'default',
}: DSLogoProps) => {
  const logoClasses = classnames(
    backgroundMode === 'default' && styles.defaultBackground,
    backgroundMode === 'inverted' && styles.invertedBackground,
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
