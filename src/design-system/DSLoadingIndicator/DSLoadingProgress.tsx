import classnames from 'classnames'
import styles from './DSLoadingIndicator.module.css'

export interface IDSLoadingProgressProps {
  classNames?: {
    wrapper?: string
    track?: string
    progress?: string
  }
  progress?: number
  onDarkBackground?: boolean
}

const MIN_PROGRESS = 0
const MAX_PROGRESS = 100
const ARIA_VALUE_TEXT = 'Loading:'

const DSLoadingProgress = ({
  classNames,
  progress = MIN_PROGRESS,
  onDarkBackground = false,
}: IDSLoadingProgressProps) => {
  const clampedProgress = Math.min(Math.max(progress, MIN_PROGRESS), MAX_PROGRESS)

  const radius = 5
  const circumference = 2 * Math.PI * radius
  const strokeDashOffset = circumference * (1 - clampedProgress / MAX_PROGRESS)

  return (
    <div
      className={classnames(
        styles.loadingStyleDefault,
        onDarkBackground && styles.loadingStyleDarkBackground,
        styles.loadingWrapper,
        classNames?.wrapper,
      )}
      aria-busy={clampedProgress < MAX_PROGRESS}
      aria-valuetext={`${ARIA_VALUE_TEXT} ${clampedProgress}%`}
      aria-valuenow={clampedProgress}
      aria-valuemin={MIN_PROGRESS}
      aria-valuemax={MAX_PROGRESS}
      role="progressbar"
    >
      <svg
        viewBox="0 0 12 12"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <circle
          className={classnames(
            styles.loadingTrack,
            styles.loadingTrackProgress,
            classNames?.track,
          )}
          cx={6}
          cy={6}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={1}
        />
        <circle
          className={classnames(styles.loadingProgress, classNames?.progress)}
          cx={6}
          cy={6}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={1}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashOffset}
          strokeLinecap="round"
          transform="rotate(-90 6 6)"
        />
      </svg>
    </div>
  )
}

DSLoadingProgress.displayName = 'DSLoadingProgress'

export {MIN_PROGRESS, MAX_PROGRESS, ARIA_VALUE_TEXT}
export default DSLoadingProgress
