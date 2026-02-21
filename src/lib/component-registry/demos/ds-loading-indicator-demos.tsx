import DSLoadingDots from '@/design-system/DSLoadingIndicator/DSLoadingDots'
import DSLoadingProgress from '@/design-system/DSLoadingIndicator/DSLoadingProgress'
import DSLoadingSpinner from '@/design-system/DSLoadingIndicator/DSLoadingSpinner'
import React from 'react'

export function DSLoadingIndicatorDefaultDemo() {
  return (
    <div className="flex flex-col gap-6 p-4">
      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{
            color: 'var(--ds-text-secondary)',
          }}
        >
          Loading Dots
        </span>
        <DSLoadingDots />
      </div>

      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{
            color: 'var(--ds-text-secondary)',
          }}
        >
          Loading Spinner
        </span>
        <DSLoadingSpinner />
      </div>

      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{
            color: 'var(--ds-text-secondary)',
          }}
        >
          Loading Progress (75%)
        </span>
        <DSLoadingProgress progress={75} />
      </div>
    </div>
  )
}

export function DSLoadingIndicatorProgressDemo() {
  const [progress, setProgress] = React.useState(0)

  React.useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => (p >= 100 ? 0 : p + 5))
    }, 300)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="flex flex-col gap-4 p-4">
      <div className="flex items-center gap-4">
        <DSLoadingProgress progress={progress} />
        <span
          className="text-body"
          style={{
            color: 'var(--ds-text-secondary)',
          }}
        >
          {progress}%
        </span>
      </div>
    </div>
  )
}

export function DSLoadingIndicatorDarkDemo() {
  return (
    <div
      className="flex gap-8 p-4"
      style={{
        backgroundColor: 'var(--ds-background-inverted)',
        borderRadius: 'var(--ds-border-radius-medium)',
      }}
    >
      <div className="flex flex-col items-center gap-2">
        <span
          className="text-label-demi"
          style={{
            color: 'var(--ds-text-on-inverted)',
          }}
        >
          Dots
        </span>
        <DSLoadingDots onDarkBackground />
      </div>
      <div className="flex flex-col items-center gap-2">
        <span
          className="text-label-demi"
          style={{
            color: 'var(--ds-text-on-inverted)',
          }}
        >
          Spinner
        </span>
        <DSLoadingSpinner onDarkBackground />
      </div>
      <div className="flex flex-col items-center gap-2">
        <span
          className="text-label-demi"
          style={{
            color: 'var(--ds-text-on-inverted)',
          }}
        >
          Progress
        </span>
        <DSLoadingProgress progress={60} onDarkBackground />
      </div>
    </div>
  )
}

export const dsLoadingIndicatorVariantComponents: Record<
  string,
  React.ComponentType
> = {
  Default: DSLoadingIndicatorDefaultDemo,
  'Animated Progress': DSLoadingIndicatorProgressDemo,
  'Dark Background': DSLoadingIndicatorDarkDemo,
}
