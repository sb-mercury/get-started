import classnames from 'classnames'
import styles from './DSLoadingIndicator.module.css'

export interface IDSLoadingDotsProps {
  classNames?: {
    wrapper?: string
  }
  onDarkBackground?: boolean
  isFallback?: boolean
}

const DSLoadingDots = ({
  classNames,
  isFallback,
  onDarkBackground = false,
}: IDSLoadingDotsProps) => (
  <div
    className={classnames(
      styles.dotsStyleDefault,
      onDarkBackground && styles.dotsStyleDarkBackground,
      styles.dotsWrapper,
      classNames?.wrapper,
    )}
    data-suspense={isFallback}
  >
    <span className={styles.loadingText}>Loading...</span>
    <svg
      className={styles.loadingDots}
      viewBox="0 0 60 20"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="7" cy="16" r="4" />
      <circle cx="30" cy="16" r="4" />
      <circle cx="53" cy="16" r="4" />
    </svg>
  </div>
)

DSLoadingDots.displayName = 'DSLoadingDots'

export default DSLoadingDots
