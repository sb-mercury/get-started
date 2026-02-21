import classnames from 'classnames'
import styles from './DSLoadingIndicator.module.css'

export interface IDSLoadingSpinnerProps {
  classNames?: {
    wrapper?: string
    track?: string
    spinner?: string
  }
  onDarkBackground?: boolean
}

const DSLoadingSpinner = ({
  classNames,
  onDarkBackground = false,
}: IDSLoadingSpinnerProps) => (
  <div
    className={classnames(
      styles.loadingStyleDefault,
      onDarkBackground && styles.loadingStyleDarkBackground,
      styles.loadingWrapper,
      classNames?.wrapper,
    )}
  >
    <span className={styles.loadingText}>Loading...</span>
    <svg viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        className={classnames(
          styles.loadingTrack,
          styles.loadingTrackSpinner,
          classNames?.track,
        )}
        fillRule="evenodd"
        clipRule="evenodd"
        d="M6 1.5C3.51472 1.5 1.5 3.51472 1.5 6C1.5 8.48528 3.51472 10.5 6 10.5C8.48528 10.5 10.5 8.48528 10.5 6C10.5 3.51472 8.48528 1.5 6 1.5ZM0.5 6C0.5 2.96243 2.96243 0.5 6 0.5C9.03757 0.5 11.5 2.96243 11.5 6C11.5 9.03757 9.03757 11.5 6 11.5C2.96243 11.5 0.5 9.03757 0.5 6Z"
      />
      <path
        className={classnames(styles.loadingSpinner, classNames?.spinner)}
        fillRule="evenodd"
        clipRule="evenodd"
        d="M5.99834 0.5C6.96398 0.499697 7.91269 0.753636 8.74907 1.23628C9.58544 1.71893 10.28 2.41328 10.7629 3.2495C11.2458 4.08573 11.5001 5.03435 11.5001 6C11.5001 6.27614 11.2762 6.5 11.0001 6.5C10.7239 6.5 10.5001 6.27614 10.5001 6C10.5001 5.20993 10.2921 4.43378 9.89694 3.74959C9.50184 3.06541 8.93356 2.49731 8.24925 2.10241C7.56494 1.70752 6.78873 1.49975 5.99865 1.5C5.20858 1.50025 4.43249 1.7085 3.74843 2.10383C3.50935 2.242 3.20352 2.16019 3.06534 1.9211C2.92717 1.68201 3.00898 1.37618 3.24807 1.23801C4.08414 0.754839 5.03269 0.500304 5.99834 0.5Z"
      />
    </svg>
  </div>
)

DSLoadingSpinner.displayName = 'DSLoadingSpinner'

export default DSLoadingSpinner
